# NEXUS Store

A responsive e-commerce frontend built with React and Vite. NEXUS Store lets users browse a full product catalog, search and filter products, view detailed product information and related items, and manage a persistent shopping cart.

Product data is provided by the [DummyJSON API](https://dummyjson.com/). This project focuses on the frontend experience; it does not include a backend, authentication, real checkout, or payment processing.

<!--
After deployment, replace this comment with the live demo link:

## Live Demo

[View the live demo](https://your-demo-url.example)

After adding screenshots to docs/screenshots/, uncomment this section:

## Screenshots

### Home
![NEXUS Store home page](docs/screenshots/home.png)

### Products
![NEXUS Store products page](docs/screenshots/products.png)

### Product Details
![NEXUS Store product details page](docs/screenshots/product-details.png)

### Cart
![NEXUS Store cart page](docs/screenshots/cart.png)
-->

## Features

- Browse the full product catalog returned by the DummyJSON API
- Incremental product loading with a **Load More** button, showing 24 products at a time
- Search by product title, brand, or category
- Filter products by category
- Product details page with:
  - Rating and customer reviews
  - Brand, SKU, dimensions, and stock status
  - Shipping, warranty, and return information
  - Related products from the same category
- Discounted pricing, original prices, and savings calculated through shared utility functions
- Shopping cart with:
  - Add and remove products
  - Increase and decrease quantities
  - Stock limits that prevent ordering more than the available quantity
  - Out-of-stock protection
  - Item totals and order summary
  - Persistence through `localStorage`
  - Validation of saved cart data before it is loaded
- Loading, error, retry, empty-result, empty-cart, and not-found states
- Cancellation of stale product requests when navigating quickly between products
- Responsive layout for desktop and mobile screens
- Accessible labels for search, category filtering, and quantity controls

## Tech Stack

- **React** — component-based user interface
- **Vite** — development server and production build tool
- **React Router** — client-side routing
- **Axios** — API requests
- **CSS** — custom responsive styling without a UI framework
- **DummyJSON API** — product catalog and product details data
- **localStorage** — shopping cart persistence

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) LTS
- npm, which is included with Node.js

### Installation

Clone the repository:

```bash
git clone https://github.com/No2339/nexus-store.git
cd nexus-store
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL printed in the terminal, usually:

```text
http://localhost:5173/
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create an optimized production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Project Structure

```text
nexus-store/
├── public/
├── src/
│   ├── utils/
│   │   └── price.js
│   ├── App.jsx
│   ├── Cart.jsx
│   ├── ProductCard.jsx
│   ├── ProductDetails.jsx
│   ├── Products.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

### Main Files

- `src/App.jsx` — application routes, navigation, and cart state management
- `src/Products.jsx` — product fetching, searching, category filtering, and incremental loading
- `src/ProductCard.jsx` — reusable product card used in the catalog grid
- `src/ProductDetails.jsx` — product information, reviews, policies, stock status, and related products
- `src/Cart.jsx` — cart items, quantity controls, stock-limit feedback, and order summary
- `src/utils/price.js` — shared discounted-price, savings, and currency-formatting helpers
- `src/index.css` — global and page-specific responsive styles

## How the Cart Works

Cart state is managed in `App.jsx` and saved to `localStorage` under the `cartItems` key. Only the information required by the cart is stored: product ID, title, thumbnail, price, discount percentage, stock, and quantity.

When the application loads, saved cart data is parsed and validated. Invalid entries are ignored, quantities are limited to the available stock, and corrupted saved data falls back to an empty cart instead of breaking the application.

## Roadmap

- Deploy a public live demo
- Add desktop and mobile screenshots
- Add sorting by price, rating, and discount
- Add a demo checkout flow
- Connect the frontend to a Laravel REST API
- Add authentication and user accounts
- Add order creation and order history
- Add automated tests for cart and pricing logic
- Improve accessibility and keyboard navigation further

## Author

**Nour Mostafa**

- GitHub: [@No2339](https://github.com/No2339)
- LinkedIn: [Nour Mostafa](https://www.linkedin.com/in/nour-mostafa-193560323)

## Notes

This project was built for learning and portfolio purposes. Product information, prices, reviews, and images come from DummyJSON and do not represent a real store or real inventory.
