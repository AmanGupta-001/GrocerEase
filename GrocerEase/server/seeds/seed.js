import dotenv from "dotenv";
import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import connectDB from "../config/connectDB.js";
import CategoryModel from "../models/category.model.js";
import SubCategoryModel from "../models/subCategory.model.js";
import ProductModel from "../models/product.model.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const IMAGES_DIR = path.join(__dirname, "../../images");

cloudinary.config({
  cloud_name: process.env.CLODINARY_CLOUD_NAME,
  api_key: process.env.CLODINARY_API_KEY,
  api_secret: process.env.CLODINARY_API_SECRET_KEY,
});

async function uploadImage(filename) {
  const filePath = path.join(IMAGES_DIR, filename);
  if (!fs.existsSync(filePath)) {
    console.warn(`⚠️  Image not found: ${filename}`);
    return "";
  }
  try {
    const result = await cloudinary.uploader.upload(filePath, {
      folder: "GrocerEase",
    });
    console.log(`  ✅ Uploaded: ${filename}`);
    return result.secure_url;
  } catch (err) {
    console.error(`  ❌ Failed to upload ${filename}:`, err.message);
    return "";
  }
}

async function runSeed() {
  await connectDB();

  try {
    // Clear existing data
    await CategoryModel.deleteMany({});
    await SubCategoryModel.deleteMany({});
    await ProductModel.deleteMany({});
    console.log("🗑️  Cleared existing data\n");

    // ── CATEGORIES ──
    console.log("📁 Uploading category images...");
    const catImages = {};
    const catFiles = {
      Snacks: "chhip.jpg",
      Beverages: "drinks.jpg",
      "Dairy & Milk": "dairy.jpg",
      "Fruits": "fruits.jpg",
      "Vegetables": "veg.jpg",
      "Bakery & Bread": "bread.jpeg",
      "Rice & Grains": "aata.jpg",
      "Eggs & Meat": "chicken.jpg",
      "Kitchen Essentials": "kitchen.jpg",
      "Cleaning & Household": "clean.jpg",
    };
    for (const [name, file] of Object.entries(catFiles)) {
      catImages[name] = await uploadImage(file);
    }

    const categories = await CategoryModel.insertMany(
      Object.entries(catImages).map(([name, image]) => ({ name, image }))
    );
    const catMap = {};
    categories.forEach((c) => (catMap[c.name] = c._id));
    console.log(`\n✅ Created ${categories.length} categories\n`);

    // ── SUBCATEGORIES ──
    console.log("📁 Uploading subcategory images...");
    const subCatDefs = [
      { name: "Chips & Crisps", cat: "Snacks", img: "lays.avif" },
      { name: "Namkeen & Mixtures", cat: "Snacks", img: "mix.avif" },
      { name: "Cold Drinks", cat: "Beverages", img: "coca cola.avif" },
      { name: "Juices & Mocktails", cat: "Beverages", img: "coolberg.avif" },
      { name: "Milk", cat: "Dairy & Milk", img: "milk.avif" },
      { name: "Curd & Yogurt", cat: "Dairy & Milk", img: "curd.jpeg" },
      { name: "Fresh Fruits", cat: "Fruits", img: "f1.jpeg" },
      { name: "Fresh Vegetables", cat: "Vegetables", img: "v1.jpeg" },
      { name: "Bread & Buns", cat: "Bakery & Bread", img: "bread1.jpeg" },
      { name: "Atta & Flour", cat: "Rice & Grains", img: "aata1.jpeg" },
      { name: "Rice", cat: "Rice & Grains", img: "rice.jpeg" },
      { name: "Dal & Pulses", cat: "Rice & Grains", img: "dal.jpeg" },
      { name: "Eggs", cat: "Eggs & Meat", img: "egg.jpeg" },
      { name: "Spices & Masala", cat: "Kitchen Essentials", img: "masale.jpeg" },
      { name: "Salt & Sugar", cat: "Kitchen Essentials", img: "salt.jpeg" },
      { name: "Cleaning Supplies", cat: "Cleaning & Household", img: "cl1.avif" },
    ];

    const subCats = [];
    for (const sc of subCatDefs) {
      const image = await uploadImage(sc.img);
      subCats.push({ name: sc.name, image, category: [catMap[sc.cat]] });
    }
    const subCategories = await SubCategoryModel.insertMany(subCats);
    const subMap = {};
    subCategories.forEach((s) => (subMap[s.name] = s._id));
    console.log(`\n✅ Created ${subCategories.length} subcategories\n`);

    // ── PRODUCTS ──
    console.log("📁 Uploading product images...");
    const productDefs = [
      // Chips & Crisps
      { name: "Lay's Classic Salted", imgs: ["lays.avif"], cat: "Snacks", sub: "Chips & Crisps", unit: "52g", stock: 80, price: 20, discount: 0, desc: "Classic salted potato chips", brand: "Lay's" },
      { name: "Lay's Magic Masala", imgs: ["lays1.webp"], cat: "Snacks", sub: "Chips & Crisps", unit: "52g", stock: 60, price: 20, discount: 0, desc: "India's Magic Masala flavour", brand: "Lay's" },
      { name: "Lay's American Style Cream & Onion", imgs: ["lays2.webp"], cat: "Snacks", sub: "Chips & Crisps", unit: "52g", stock: 55, price: 20, discount: 5, desc: "Cream and onion flavoured chips", brand: "Lay's" },
      { name: "Lay's Chilean Tangy Tomato", imgs: ["lays3.webp"], cat: "Snacks", sub: "Chips & Crisps", unit: "52g", stock: 45, price: 20, discount: 0, desc: "Tangy tomato flavoured chips", brand: "Lay's" },
      { name: "Bingo Mad Angles", imgs: ["madangle.webp"], cat: "Snacks", sub: "Chips & Crisps", unit: "72.5g", stock: 70, price: 20, discount: 0, desc: "Achaari Masti triangle chips", brand: "Bingo" },
      { name: "Kurkure Masala Munch", imgs: ["kurkure.avif"], cat: "Snacks", sub: "Chips & Crisps", unit: "90g", stock: 90, price: 20, discount: 0, desc: "Crunchy masala puffed snack", brand: "Kurkure" },
      { name: "Cheetos Flamin' Hot", imgs: ["cheeto.avif"], cat: "Snacks", sub: "Chips & Crisps", unit: "28g", stock: 40, price: 20, discount: 0, desc: "Flamin hot cheese puffs", brand: "Cheetos" },
      { name: "Too Yumm Veggie Stix", imgs: ["tooyum.avif"], cat: "Snacks", sub: "Chips & Crisps", unit: "60g", stock: 50, price: 30, discount: 5, desc: "Baked veggie sticks", brand: "Too Yumm" },
      { name: "Uncle Chipps Spicy Treat", imgs: ["uncle.avif"], cat: "Snacks", sub: "Chips & Crisps", unit: "55g", stock: 60, price: 20, discount: 0, desc: "Spicy potato chips", brand: "Uncle Chipps" },
      { name: "Nachos with Cheese Dip", imgs: ["nachos.webp"], cat: "Snacks", sub: "Chips & Crisps", unit: "60g", stock: 35, price: 40, discount: 10, desc: "Nacho chips with cheese dip", brand: "Doritos" },
      // Namkeen & Mixtures
      { name: "Bhel Puri Mix", imgs: ["bhelpuri.jpeg"], cat: "Snacks", sub: "Namkeen & Mixtures", unit: "200g", stock: 50, price: 45, discount: 0, desc: "Ready to eat bhel puri", brand: "Haldiram's" },
      { name: "Boondi Raita Pack", imgs: ["boondi.avif"], cat: "Snacks", sub: "Namkeen & Mixtures", unit: "200g", stock: 60, price: 40, discount: 5, desc: "Boondi for raita and snacking", brand: "Bikaji" },
      { name: "Gujarati Mixture", imgs: ["gujmix.webp"], cat: "Snacks", sub: "Namkeen & Mixtures", unit: "350g", stock: 40, price: 80, discount: 10, desc: "Authentic Gujarati snack mixture", brand: "Haldiram's" },
      { name: "Roasted Peanuts", imgs: ["peanuts.avif"], cat: "Snacks", sub: "Namkeen & Mixtures", unit: "200g", stock: 70, price: 35, discount: 0, desc: "Salted roasted peanuts", brand: "Jabsons" },
      { name: "Banana Chips", imgs: ["bananachip.webp"], cat: "Snacks", sub: "Namkeen & Mixtures", unit: "200g", stock: 45, price: 50, discount: 0, desc: "Crispy banana wafers", brand: "Kerala" },
      // Cold Drinks
      { name: "Coca-Cola 750ml", imgs: ["coca cola.avif"], cat: "Beverages", sub: "Cold Drinks", unit: "750ml", stock: 100, price: 40, discount: 0, desc: "Classic Coca-Cola", brand: "Coca-Cola" },
      { name: "Pepsi 750ml", imgs: ["pepsi.avif"], cat: "Beverages", sub: "Cold Drinks", unit: "750ml", stock: 90, price: 40, discount: 0, desc: "Pepsi cola drink", brand: "Pepsi" },
      { name: "Sprite 750ml", imgs: ["sprite.avif"], cat: "Beverages", sub: "Cold Drinks", unit: "750ml", stock: 85, price: 40, discount: 0, desc: "Clear lemon lime soda", brand: "Sprite" },
      { name: "Fanta Orange 750ml", imgs: ["fanta.avif"], cat: "Beverages", sub: "Cold Drinks", unit: "750ml", stock: 75, price: 40, discount: 5, desc: "Orange flavoured drink", brand: "Fanta" },
      { name: "Thums Up 750ml", imgs: ["thumbsUp.avif"], cat: "Beverages", sub: "Cold Drinks", unit: "750ml", stock: 80, price: 40, discount: 0, desc: "Strong cola taste", brand: "Thums Up" },
      { name: "Coca-Cola Zero 300ml", imgs: ["zero.avif"], cat: "Beverages", sub: "Cold Drinks", unit: "300ml", stock: 50, price: 25, discount: 0, desc: "Zero sugar cola", brand: "Coca-Cola" },
      // Juices & Mocktails
      { name: "Coolberg Ginger Beer", imgs: ["coolberg.avif"], cat: "Beverages", sub: "Juices & Mocktails", unit: "330ml", stock: 40, price: 50, discount: 0, desc: "Non-alcoholic ginger beer", brand: "Coolberg" },
      { name: "Nimbooz Masala Soda", imgs: ["nimbooz.avif"], cat: "Beverages", sub: "Juices & Mocktails", unit: "250ml", stock: 60, price: 20, discount: 0, desc: "Masala lemon soda", brand: "7UP" },
      { name: "Mango Juice", imgs: ["mango.avif"], cat: "Beverages", sub: "Juices & Mocktails", unit: "1L", stock: 30, price: 90, discount: 10, desc: "Real mango juice", brand: "Real" },
      { name: "Grape Juice", imgs: ["grape.avif"], cat: "Beverages", sub: "Juices & Mocktails", unit: "1L", stock: 25, price: 90, discount: 10, desc: "Pure grape juice", brand: "Real" },
      // Milk
      { name: "Amul Toned Milk 500ml", imgs: ["milk.avif"], cat: "Dairy & Milk", sub: "Milk", unit: "500ml", stock: 100, price: 28, discount: 0, desc: "Pasteurized toned milk", brand: "Amul" },
      { name: "Amul Full Cream Milk 1L", imgs: ["milk1.avif"], cat: "Dairy & Milk", sub: "Milk", unit: "1L", stock: 80, price: 68, discount: 0, desc: "Full cream milk", brand: "Amul" },
      { name: "Mother Dairy Toned Milk", imgs: ["milk2.avif"], cat: "Dairy & Milk", sub: "Milk", unit: "500ml", stock: 60, price: 26, discount: 0, desc: "Toned milk pouch", brand: "Mother Dairy" },
      { name: "Amul Gold Milk 500ml", imgs: ["milk3.avif"], cat: "Dairy & Milk", sub: "Milk", unit: "500ml", stock: 70, price: 34, discount: 0, desc: "Standardized milk", brand: "Amul" },
      // Curd
      { name: "Amul Masti Dahi 400g", imgs: ["curd.jpeg"], cat: "Dairy & Milk", sub: "Curd & Yogurt", unit: "400g", stock: 50, price: 35, discount: 0, desc: "Fresh curd", brand: "Amul" },
      { name: "Mother Dairy Dahi 400g", imgs: ["curd1.jpeg"], cat: "Dairy & Milk", sub: "Curd & Yogurt", unit: "400g", stock: 45, price: 32, discount: 0, desc: "Probiotic curd", brand: "Mother Dairy" },
      // Fruits
      { name: "Fresh Apples 1kg", imgs: ["f1.jpeg"], cat: "Fruits", sub: "Fresh Fruits", unit: "1kg", stock: 40, price: 180, discount: 10, desc: "Shimla red apples", brand: "Farm Fresh" },
      { name: "Fresh Bananas 1 dozen", imgs: ["f2.jpeg"], cat: "Fruits", sub: "Fresh Fruits", unit: "12pcs", stock: 60, price: 50, discount: 0, desc: "Yellow ripe bananas", brand: "Farm Fresh" },
      { name: "Fresh Oranges 1kg", imgs: ["f3.jpeg"], cat: "Fruits", sub: "Fresh Fruits", unit: "1kg", stock: 35, price: 80, discount: 5, desc: "Nagpur oranges", brand: "Farm Fresh" },
      { name: "Fresh Grapes 500g", imgs: ["f4.jpeg"], cat: "Fruits", sub: "Fresh Fruits", unit: "500g", stock: 25, price: 60, discount: 0, desc: "Green seedless grapes", brand: "Farm Fresh" },
      { name: "Pomegranate 500g", imgs: ["f5.jpeg"], cat: "Fruits", sub: "Fresh Fruits", unit: "500g", stock: 30, price: 120, discount: 10, desc: "Fresh pomegranate", brand: "Farm Fresh" },
      // Vegetables
      { name: "Fresh Tomatoes 1kg", imgs: ["v1.jpeg"], cat: "Vegetables", sub: "Fresh Vegetables", unit: "1kg", stock: 80, price: 30, discount: 0, desc: "Red ripe tomatoes", brand: "Farm Fresh" },
      { name: "Onions 1kg", imgs: ["v2.jpeg"], cat: "Vegetables", sub: "Fresh Vegetables", unit: "1kg", stock: 100, price: 35, discount: 0, desc: "Fresh onions", brand: "Farm Fresh" },
      { name: "Potatoes 1kg", imgs: ["v3.jpeg"], cat: "Vegetables", sub: "Fresh Vegetables", unit: "1kg", stock: 90, price: 25, discount: 0, desc: "Fresh potatoes", brand: "Farm Fresh" },
      { name: "Green Capsicum 250g", imgs: ["v4.jpeg"], cat: "Vegetables", sub: "Fresh Vegetables", unit: "250g", stock: 40, price: 20, discount: 0, desc: "Fresh green capsicum", brand: "Farm Fresh" },
      { name: "Cauliflower 1pc", imgs: ["v5.jpeg"], cat: "Vegetables", sub: "Fresh Vegetables", unit: "1pc", stock: 35, price: 30, discount: 0, desc: "Fresh cauliflower", brand: "Farm Fresh" },
      // Bread
      { name: "White Bread 400g", imgs: ["bread1.jpeg"], cat: "Bakery & Bread", sub: "Bread & Buns", unit: "400g", stock: 50, price: 40, discount: 0, desc: "Soft white sandwich bread", brand: "Britannia" },
      { name: "Brown Bread 400g", imgs: ["bread2.jpeg"], cat: "Bakery & Bread", sub: "Bread & Buns", unit: "400g", stock: 40, price: 45, discount: 0, desc: "Whole wheat brown bread", brand: "Britannia" },
      { name: "Multigrain Bread 350g", imgs: ["bread3.jpeg"], cat: "Bakery & Bread", sub: "Bread & Buns", unit: "350g", stock: 30, price: 55, discount: 5, desc: "Multigrain health bread", brand: "Harvest Gold" },
      { name: "Pav Buns 6pcs", imgs: ["bread4.jpeg"], cat: "Bakery & Bread", sub: "Bread & Buns", unit: "6pcs", stock: 45, price: 30, discount: 0, desc: "Soft pav buns", brand: "Modern" },
      // Rice
      { name: "Basmati Rice 5kg", imgs: ["rice.jpeg"], cat: "Rice & Grains", sub: "Rice", unit: "5kg", stock: 30, price: 450, discount: 20, desc: "Premium aged basmati rice", brand: "India Gate" },
      { name: "Sona Masoori Rice 5kg", imgs: ["rice1.jpeg"], cat: "Rice & Grains", sub: "Rice", unit: "5kg", stock: 25, price: 350, discount: 15, desc: "Medium grain rice", brand: "24 Mantra" },
      // Atta & Flour
      { name: "Aashirvaad Whole Wheat Atta 5kg", imgs: ["ashirwaad.jpeg"], cat: "Rice & Grains", sub: "Atta & Flour", unit: "5kg", stock: 40, price: 280, discount: 10, desc: "Whole wheat atta for soft rotis", brand: "Aashirvaad" },
      { name: "Chakki Fresh Atta 10kg", imgs: ["aata1.jpeg"], cat: "Rice & Grains", sub: "Atta & Flour", unit: "10kg", stock: 20, price: 450, discount: 15, desc: "Chakki ground fresh atta", brand: "Pillsbury" },
      // Dal
      { name: "Toor Dal 1kg", imgs: ["dal.jpeg"], cat: "Rice & Grains", sub: "Dal & Pulses", unit: "1kg", stock: 50, price: 140, discount: 5, desc: "Premium toor dal", brand: "Tata Sampann" },
      { name: "Moong Dal 1kg", imgs: ["mdal.jpeg"], cat: "Rice & Grains", sub: "Dal & Pulses", unit: "1kg", stock: 45, price: 130, discount: 0, desc: "Split moong dal", brand: "Tata Sampann" },
      { name: "Urad Dal 1kg", imgs: ["udal.jpeg"], cat: "Rice & Grains", sub: "Dal & Pulses", unit: "1kg", stock: 40, price: 120, discount: 0, desc: "Black urad dal", brand: "Tata Sampann" },
      { name: "Rajma 500g", imgs: ["rajma.jpeg"], cat: "Rice & Grains", sub: "Dal & Pulses", unit: "500g", stock: 35, price: 85, discount: 5, desc: "Premium kidney beans", brand: "Rajdhani" },
      { name: "Chole 500g", imgs: ["chole.jpeg"], cat: "Rice & Grains", sub: "Dal & Pulses", unit: "500g", stock: 35, price: 70, discount: 0, desc: "Kabuli chana", brand: "Rajdhani" },
      // Eggs
      { name: "Farm Eggs 12pcs", imgs: ["egg.jpeg"], cat: "Eggs & Meat", sub: "Eggs", unit: "12pcs", stock: 60, price: 80, discount: 0, desc: "Fresh farm eggs", brand: "Eggoz" },
      { name: "Organic Free-Range Eggs 6pcs", imgs: ["egg1.jpeg"], cat: "Eggs & Meat", sub: "Eggs", unit: "6pcs", stock: 30, price: 90, discount: 5, desc: "Organic free-range eggs", brand: "Happy Hens" },
      // Spices
      { name: "Garam Masala 100g", imgs: ["masale.jpeg"], cat: "Kitchen Essentials", sub: "Spices & Masala", unit: "100g", stock: 60, price: 65, discount: 5, desc: "Blended garam masala", brand: "MDH" },
      { name: "Turmeric Powder 100g", imgs: ["haldi.jpeg"], cat: "Kitchen Essentials", sub: "Spices & Masala", unit: "100g", stock: 70, price: 30, discount: 0, desc: "Pure haldi powder", brand: "Everest" },
      { name: "Red Chilli Powder 100g", imgs: ["chilli.jpeg"], cat: "Kitchen Essentials", sub: "Spices & Masala", unit: "100g", stock: 65, price: 35, discount: 0, desc: "Kashmiri red chilli powder", brand: "MDH" },
      // Salt & Sugar
      { name: "Tata Salt 1kg", imgs: ["salt.jpeg"], cat: "Kitchen Essentials", sub: "Salt & Sugar", unit: "1kg", stock: 100, price: 28, discount: 0, desc: "Iodized table salt", brand: "Tata" },
      { name: "Sugar 1kg", imgs: ["sugar.jpeg"], cat: "Kitchen Essentials", sub: "Salt & Sugar", unit: "1kg", stock: 80, price: 45, discount: 0, desc: "Refined white sugar", brand: "Uttam" },
      // Cleaning
      { name: "Floor Cleaner 1L", imgs: ["cl1.avif"], cat: "Cleaning & Household", sub: "Cleaning Supplies", unit: "1L", stock: 40, price: 120, discount: 10, desc: "Disinfectant floor cleaner", brand: "Lizol" },
      { name: "Dish Wash Liquid 500ml", imgs: ["cl2.png"], cat: "Cleaning & Household", sub: "Cleaning Supplies", unit: "500ml", stock: 50, price: 90, discount: 5, desc: "Dish washing gel", brand: "Vim" },
      { name: "Toilet Cleaner 500ml", imgs: ["cl3.jpeg"], cat: "Cleaning & Household", sub: "Cleaning Supplies", unit: "500ml", stock: 45, price: 75, discount: 0, desc: "Toilet cleaning liquid", brand: "Harpic" },
    ];

    const products = [];
    for (const p of productDefs) {
      const imageUrls = [];
      for (const img of p.imgs) {
        const url = await uploadImage(img);
        if (url) imageUrls.push(url);
      }
      products.push({
        name: p.name,
        image: imageUrls,
        category: [catMap[p.cat]],
        subCategory: [subMap[p.sub]],
        unit: p.unit,
        stock: p.stock,
        price: p.price,
        discount: p.discount,
        description: p.desc,
        more_details: { brand: p.brand },
        publish: true,
      });
    }

    const created = await ProductModel.insertMany(products);
    console.log(`\n✅ Created ${created.length} products`);

    console.log("\n🎉 Seed completed successfully!");
    console.log(`   Categories: ${categories.length}`);
    console.log(`   SubCategories: ${subCategories.length}`);
    console.log(`   Products: ${created.length}`);
    process.exit(0);
  } catch (err) {
    console.error("❌ Seeding error:", err);
    process.exit(1);
  }
}

runSeed();
