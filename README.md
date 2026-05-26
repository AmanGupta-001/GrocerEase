# 🛒 GrocerEase — AI-Driven Quick Commerce Platform

GrocerEase is a next-generation, full-stack, AI-driven quick commerce and grocery delivery platform. Built with **React 18, Node.js, Express, MongoDB, Socket.io, Redis, and TensorFlow.js**, it bridges the gap between smart meal planning, AI-powered interactive shopping, and real-time hyper-local delivery. 

Featuring specialized portals for **Users, Admins, and Delivery Drivers**, GrocerEase offers an end-to-end commercial experience complete with real-time location tracking, predictive item recommending, secure Stripe payments, and interactive cart compilation.

---

## 🌟 Core Cutting-Edge Features

### 1. 📍 Real-Time Dispatch & Driver GPS Tracking
*   **Live Geospatial Sync:** Utilizes **Socket.io** bidirectional communication coupled with **Leaflet.js** and OpenStreetMap on the frontend.
*   **Redis-Cached Location Engine:** Live coordinates of active delivery drivers are cached with high performance using **Redis (TTL cache)** to avoid heavy database read/write bottlenecks.
*   **Interactive Maps:** Customers watch their assigned driver move live in real-time down to the exact second during dispatch, transit, and arrival.

### 2. 🤖 Client-Side "FoodGenie" AI Chatbot (TensorFlow.js)
*   **In-Browser Neural Network:** Integrates a client-side **TensorFlow.js Sequential Neural Network model** utilizing `tf.sequential()` trained in real-time inside the client's browser.
*   **Real-time Learning:** Adapts recommendations dynamically based on user interaction inputs (normalized time of day, active cart items status, and category viewing history) via the Adam optimizer.
*   **Neural Analytics Panel:** Users can toggle a live training metrics interface showing real-time **Accuracy, Loss, Precision, and F1 Score** metrics.
*   **Auto-Cart Actions:** Chat with the bot about recipes (e.g., "Oats ideas" or "How to make pasta"), get instant recommended product links, and add ingredients straight to the cart directly inside the chat module.

### 3. 📅 Smart Drag-and-Drop Meal Planner
*   **Visual Calendar:** Plan weekly meals dynamically across a Mon-Sun grid divided into Breakfast, Lunch, and Dinner.
*   **Drag & Drop Recipes:** Easily search, drag, and drop delicious recipes directly into calendar meal blocks.
*   **Nutrition Tracker:** Automatic dynamic calorie and protein aggregate calculator per day with visual progress bar goals compared to recommended daily intake.
*   **Instant Cart Compilation:** Click "Generate List" to automatically compile all necessary ingredients for your entire weekly meal plan, adjust quantities, and add everything directly to your active cart in one click.
*   **AI Auto-Fill:** Let AI generate a full weekly balanced meal plan tailored to your nutritional targets with a single click.

### 4. 💳 Enterprise Payment Gateway (Stripe)
*   **Secure Checkout:** Flawless transaction management with **Stripe API** handling single-item and multi-item orders.
*   **Robust Webhooks:** Secured with dynamic endpoint signatures (`STRIPE_ENPOINT_WEBHOOK_SECRET_KEY`) to update database orders as paid, failed, or processing under production-grade standards.

### 5. 🔐 Advanced Multi-Role Authentication Ecosystem
*   **Role Management:** Granular role enforcement for `USER`, `ADMIN`, and `DRIVER` roles.
*   **Access & Refresh Token Rotation:** Highly secure token lifecycle management utilizing double HTTP-Only secure cookies to defend against XSS and CSRF attacks.
*   **Verification Flows:** Email verification and OTP token retrieval via the **Resend API** for secure registration and password recovery.

### 6. 📊 Specialized Portals
*   **User App:** Smooth category-wise browsing, responsive infinite scroll layout, deep text-search indexing, multi-address manager, and comprehensive order history.
*   **Admin Control Panel:** Interactive dashboard with sales analytics, product management, custom category/subcategory creators, and real-time dispatch assignment.
*   **Driver Interface:** Custom view for active delivery drivers to accept new dispatch coordinates, track navigation paths, and update live location updates to the client.

---

## 📂 Architecture & Directory Structure

```filepath
GrocerEase/
├── client/                     # Frontend Application (React 18 + Vite)
│   ├── src/
│   │   ├── components/         # Reusable modules (Chatbot, Map trackers, Cart elements)
│   │   ├── pages/              # Main routing views (MealPlanner, Admin dashboards, Profiles)
│   │   ├── store/              # State Management via Redux Toolkit
│   │   ├── utils/              # Client-side AI engines (RecommendationEngine, Axios settings)
│   │   └── common/             # Global API endpoints registry
│   ├── index.html
│   ├── tailwind.config.js      # Styling framework config
│   └── vite.config.js
│
├── server/                     # Backend API & WebSocket Engine (Node + Express)
│   ├── config/                 # Services integration (MongoDB, Redis, Stripe, Resend)
│   ├── controllers/            # Controller layers handling business actions
│   ├── middleware/             # Role guards and JWT validation pipelines
│   ├── models/                 # Database Mongoose Schemas (User, Order, MealPlan, Products)
│   ├── route/                  # Router layers
│   ├── seeds/                  # Automated seeding engines & mock mockups
│   ├── utils/                  # Cloudinary uploads & templates engines
│   └── index.js                # Core Socket.io server & HTTP router
│
├── images/                     # Local sample assets (200+ high-quality products assets)
└── README.md
```

---

## ⚙️ Quick Start & Setup

### Prerequisites
Make sure you have the following installed on your machine:
*   [Node.js](https://nodejs.org/) (v16+ recommended)
*   [MongoDB](https://www.mongodb.com/) (running locally or a cloud URI)
*   [Redis](https://redis.io/) (for live geospatial tracking caching)

### 1. Environment Configurations

Create a `.env` file inside the `server/` directory:
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_uri

# Authentication Secrets
JWT_ACCESS_SECRET=your_jwt_access_secret_key
JWT_REFRESH_SECRET=your_jwt_refresh_secret_key
SECRET_KEY_ACCESS_TOKEN=another_secure_access_token_secret
SECRET_KEY_REFRESH_TOKEN=another_secure_refresh_token_secret

# External Services
RESEND_API=your_resend_api_token
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_ENPOINT_WEBHOOK_SECRET_KEY=your_stripe_webhook_signing_secret

# Cloudinary Storage
CLODINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLODINARY_API_KEY=your_cloudinary_api_key
CLODINARY_API_SECRET_KEY=your_cloudinary_secret_key

# Frontend URL mapping
FRONTEND_URL=http://localhost:5173
```

Create a `.env` file inside the `client/` directory:
```env
VITE_API_URL=http://localhost:5000
VITE_STRIPE_PUBLIC_KEY=your_stripe_publishable_key
```

### 2. Dependency Installations

Install packages for both the client and server:
```bash
# Install Server packages
cd server
npm install

# Install Client packages
cd ../client
npm install
```

### 3. Start Development Servers

Run the backend and frontend simultaneously:
```bash
# In server/ directory
npm run dev

# In client/ directory
npm run dev
```
Open **http://localhost:5173** to view and interact with the application.

---

## 🗄️ Database Seeding Automation

To test the application immediately with rich, real-world data and fully visible images, run our automated database seeding engine.

Unlike simple seeders that reference dry placeholder URLs, this custom utility **automatically scans the local `images/` directory, uploads assets to Cloudinary**, and registers populated products in MongoDB!

```bash
cd server
npm run seed
```

This registers and generates:
*   **10 main departments / categories** with high-resolution imagery.
*   **16 structured subcategories**.
*   **64 complete consumer products** detailed with custom brands, units, stock quantities, and promotional discounts (e.g., Lay's chips, dairy milk, fresh vegetables, groceries).

---

## 📈 Future Roadmap

*   **Offline Support:** Implement service workers to browse items and queue cart modifications under unstable networks.
*   **Advanced AI Recipes Generation:** Connect backend meal planner suggestions with dynamic LLM recipe generation.
*   **Interactive Drone Deliveries Simulation:** Implement advanced coordinate routing models using custom geospatial paths for next-generation simulated deliveries.

---

## 📄 License
This project is licensed under the ISC License. Made with ❤️ by Lakshya Agrawal & Aman Gupta.
