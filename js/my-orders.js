/* =========================================
   LUXORA - MY ORDERS JAVASCRIPT
========================================= */

// ===============================
// DOM Elements
// ===============================

const ordersContainer = document.getElementById("ordersContainer");
const emptyOrders = document.getElementById("emptyOrders");
const ordersCount = document.getElementById("ordersCount");

// ===============================
// Escape HTML
// ===============================

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, function (character) {
    const characters = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    };

    return characters[character];
  });
}

// ===============================
// Protect My Orders Page
// ===============================

const currentUser = getCurrentUser();

if (!currentUser) {
  localStorage.setItem("luxoraRedirectAfterLogin", "my-orders.html");
  window.location.href = "login.html";
}

// ===============================
// Get User Orders
// ===============================

function getUserOrders() {
  const allOrders =
    JSON.parse(localStorage.getItem("luxoraOrders")) || [];

  if (!currentUser) return [];

  return allOrders
    .filter(order =>
      order.customer &&
      order.customer.email &&
      order.customer.email.toLowerCase() ===
        currentUser.email.toLowerCase()
    )
    .reverse();
}

// ===============================
// Format Date
// ===============================

function formatOrderDate(date) {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}

// ===============================
// Get Status Class
// ===============================

function getStatusClass(status) {
  const normalizedStatus = (status || "Pending").toLowerCase();

  const allowedStatuses = [
    "pending",
    "processing",
    "delivered",
    "cancelled"
  ];

  return allowedStatuses.includes(normalizedStatus)
    ? normalizedStatus
    : "pending";
}

// ===============================
// Render Order Products
// ===============================

function renderOrderProducts(products) {
  if (!Array.isArray(products)) return "";

  return products.map(product => `
    <div class="order-product">

      <div class="order-product-image">
        <img
          src="${escapeHTML(product.image)}"
          alt="${escapeHTML(product.name)}"
        >
      </div>

      <div class="order-product-info">
        <h3>${escapeHTML(product.name)}</h3>
        <p>Quantity: ${Number(product.quantity) || 0}</p>
      </div>

      <strong class="order-product-price">
        $${(
          (Number(product.price) || 0) *
          (Number(product.quantity) || 0)
        ).toFixed(2)}
      </strong>

    </div>
  `).join("");
}

// ===============================
// Render Single Order
// ===============================

function renderOrder(order) {
  const status = order.status || "Pending";

  return `
    <div class="order-card">

      <!-- Order Header -->

      <div class="order-card-header">

        <div class="order-info">

          <span class="order-id">
            Order ID: ${escapeHTML(order.orderId)}
          </span>

          <span class="order-date">
            ${formatOrderDate(order.createdAt)}
          </span>

        </div>

        <span class="order-status ${getStatusClass(status)}">
          ${escapeHTML(status)}
        </span>

      </div>


      <!-- Products -->

      <div class="order-products">

        ${renderOrderProducts(order.products)}

      </div>


      <!-- Order Footer -->

      <div class="order-card-footer">

        <p class="order-payment">
          Payment:
          <strong>${escapeHTML(order.paymentMethod)}</strong>
        </p>

        <div class="order-total">

          <span>Total Amount</span>

          <strong>
            $${(Number(order.total) || 0).toFixed(2)}
          </strong>

        </div>

        <a
          href="order-details.html?orderId=${encodeURIComponent(order.orderId)}"
          class="view-order-btn"
        >
          View Details
          <i class="fa-solid fa-arrow-right"></i>
        </a>

      </div>

    </div>
  `;
}

// ===============================
// Display Orders
// ===============================

function displayOrders() {
  if (!ordersContainer || !emptyOrders || !ordersCount) return;

  const orders = getUserOrders();

  ordersCount.textContent =
    `${orders.length} ${orders.length === 1 ? "Order" : "Orders"}`;

  if (orders.length === 0) {
    ordersContainer.innerHTML = "";
    emptyOrders.hidden = false;
    return;
  }

  emptyOrders.hidden = true;

  ordersContainer.innerHTML = orders
    .map(order => renderOrder(order))
    .join("");
}

// ===============================
// Initialize
// ===============================

if (currentUser) {
  displayOrders();
}
