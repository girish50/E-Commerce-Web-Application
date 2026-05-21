# AURA — Premium Minimalist E-Commerce Platform

A modern, responsive, and visually stunning full-stack E-Commerce Web Application built using React.js, Tailwind CSS, and Node.js. 

This project simulates a high-end designer technology and workspace accessories storefront named **AURA**. It incorporates premium UI/UX aesthetics (glassmorphism, subtle micro-animations, theme toggling, skeleton loaders) and complete end-to-end purchasing flows without complex setup, thanks to a self-contained local JSON-based database.

---

## 🌟 Key Features

### 🛍️ Customer Experience
- **Elegant Home Landing**: High-contrast modern promotional banner with call-to-actions, testimonials, and carousel categories.
- **Dynamic Catalog**: Live searching, filtering by categories, and sorting by prices or high ratings.
- **Detailed Product Page**: Immersive product description sheet, quantity selectors, stock availability tags, and an active reviews board.
- **Review Submission**: Rate items with a 1-5 star selector, type custom comments, and watch product ratings update dynamically in the catalog.
- **Slide-out Cart Drawer**: Smooth sliding panel tracking item subtotals, adjustment controls, and direct checkout routes.
- **Multi-step Checkout**: Address validation inputs and dummy credit card forms with code discount features (Type `AURA10` for 10% off!).
- **Visual Order Tracking**: Step-by-step graphic tracking stepper tracking dispatch states (`Processing` ➔ `Shipped` ➔ `Out for Delivery` ➔ `Delivered`).

### 🛡️ Admin Dashboard (No Login Needed)
- **Role Switcher**: Swap instantly between customer and admin roles in the top navbar with a smooth sliding selector pill.
- **Overview Analytics**: Visual stat widgets for revenue, units sold, and stock alerts, backed by custom CSS/SVG performance charts.
- **Inventory CRUD Manager**: A detailed tabular interface to add new products, edit descriptions, adjust prices/stock, and delete listings.
- **Order Status Controller**: Toggle shipping status states using dropdown controls, immediately syncing with the customer tracking dashboard.

---

## 💻 Tech Stack

- **Frontend**: React (Vite template), Tailwind CSS v3 (Custom transitions & colors), Lucide Icons.
- **Backend**: Node.js, Express.js, CORS (Cross-origin routing).
- **Database**: Local JSON File-locking DB (`backend/data/` for atomic read/write storage of products, orders, and reviews).

---

## 🚀 Running the Project Locally

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed.

### Step 1: Run the Backend
Open a terminal in the project root:
```bash
cd backend
npm install   # If not already installed
npm run dev   # Runs backend server on http://localhost:5000
```
*Note: The backend automatically boots up the data folder and seeds 8 default high-end products with Unsplash hotlinks.*

### Step 2: Run the Frontend
Open a new terminal window in the project root:
```bash
cd frontend
npm install   # If not already installed
npm run dev   # Runs Vite server on http://localhost:5173
```
*Open [http://localhost:5173](http://localhost:5173) in your browser to experience AURA.*
