# ShoppyGlobe 🛒

ShoppyGlobe is a simple and responsive e-commerce web application built using **React**, **Redux Toolkit**, and **React Router**.  
It allows users to browse products, search items, add products to the cart, and place an order.

This project is developed  to demonstrate component-based architecture, state management, routing, and API integration.

---

## 🚀 Features

- Browse products fetched from a public API
- Search products by name
- View product details
- Add products to cart
- Remove products from cart
- Increase quantity automatically when same product is added
- Display total cart amount
- Checkout functionality with confirmation message
- Responsive design (Desktop, Tablet, Mobile)
- Sticky navigation bar
- Toast notification when product is added to cart

---

## 🛠️ Technologies Used

- React
- Redux Toolkit
- React Router DOM
- JavaScript (ES6)
- HTML5
- CSS3

---

## 📦 API Used

- Products API:  
  https://dummyjson.com/products

---

## 🧩 Project Structure
src/
├── components/
│ ├── Header.js
│ ├── ProductItem.js
│ └── CartItem.js
├── pages/
│ ├── Home.js
│ ├── Cart.js
│ ├── Checkout.js
│ ├── ProductDetail.js
│ └── NotFound.js
├── hooks/
│ └── useFetchProducts.js
├── redux/
│ ├── cartSlice.js
│ └── store.js
├── App.js
├── App.css
├── index.js


---

## 🔁 State Management

- Redux is used to manage cart state
- Actions include:
  - Add to cart
  - Remove from cart
  - Calculate total amount
- Cart state persists across pages

---

## 🧭 Routing

- `/` → Home page
- `/product/:id` → Product detail page
- `/cart` → Cart page
- `/checkout` → Checkout page
- `*` → 404 Not Found page

---

## ⚙️ How to Run the Project

1. Clone the repository
```bash
git clone https://github.com/SakshiVerma17/shoppyglobe.git
```

2. Navigate to project folder
 ``` bash
cd shoppyglobe
```

4. Install dependencies
   
```bash
npm install
```
5. Start the development server
``` bash
npm start
```
