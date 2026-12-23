```markdown
# LUXORA - Premium E-Commerce Website

LUXORA is a modern and responsive e-commerce website built using HTML, CSS, and JavaScript.

The project provides a complete front-end shopping experience, including product browsing, shopping cart management, wishlist functionality, user authentication, checkout, order tracking, and an admin dashboard.

---

## Features

### Customer Features

- Modern and responsive homepage.
- Browse and explore products.
- Search, filter, and sort products.
- Add products to the shopping cart.
- Update product quantities and remove items.
- Add and remove products from the wishlist.
- Move wishlist products directly to the cart.
- User registration and login.
- Password visibility toggle.
- Checkout with customer and delivery information.
- Order confirmation page.
- View previous orders.
- View order details and track order status.

### Admin Dashboard

- View all locally stored orders.
- Dashboard statistics:
  - Total orders.
  - Total revenue.
  - Pending orders.
  - Delivered orders.
- Search orders by order ID or customer name.
- Filter orders by status.
- View customer and product details.
- Update order status:
  - Pending.
  - Processing.
  - Delivered.
  - Cancelled.

---

## Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla JS)
- LocalStorage
- SessionStorage
- Font Awesome
- Google Fonts

---

## Project Structure

```text
LUXORA/
│
├── index.html
│
├── css/
│   ├── style.css
│   ├── responsive.css
│   ├── products.css
│   ├── cart.css
│   ├── wishlist.css
│   ├── auth.css
│   ├── checkout.css
│   ├── order-success.css
│   ├── my-orders.css
│   ├── order-details.css
│   └── admin.css
│
├── js/
│   ├── products.js
│   ├── main.js
│   ├── shop.js
│   ├── cart.js
│   ├── wishlist.js
│   ├── auth.js
│   ├── checkout.js
│   ├── order-success.js
│   ├── my-orders.js
│   ├── order-details.js
│   └── admin.js
│
└── html/
    ├── products.html
    ├── cart.html
    ├── wishlist.html
    ├── login.html
    ├── signup.html
    ├── checkout.html
    ├── order-success.html
    ├── my-orders.html
    ├── order-details.html
    └── admin.html
```

---

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/AdnanAlkrde/Luxora-ecommerce.git
```

### 2. Open the Project

```bash
cd Luxora-ecommerce
```

### 3. Run the Website

Open the project using Visual Studio Code and launch `index.html` with the Live Server extension.

---

## Admin Dashboard

The admin dashboard is available at:

```text
html/admin.html
```

It provides order management and store statistics based on locally stored browser data.

---

## Important Notes

- This project is a front-end demonstration.
- User accounts, cart data, wishlist data, and orders are stored locally in the browser.
- Authentication is not production-secure.
- The credit card payment option is a demonstration and is not connected to a real payment gateway.
- The admin dashboard does not currently have server-side authentication or authorization.
- A backend and database integration are required for a production-ready e-commerce system.

---

## Author

**Adnan Alkrde**

Information Engineering Student | Front-End Developer

- GitHub: https://github.com/AdnanAlkrde
- LinkedIn: https://linkedin.com/in/adnanalkrde

---

## License

This project was created for educational and portfolio purposes.
```