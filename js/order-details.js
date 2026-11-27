/* =========================================
   LUXORA - ORDER DETAILS & TRACKING
========================================= */

// ===============================
// DOM Elements
// ===============================

const orderDetailsContainer = document.getElementById(
  "orderDetailsContainer"
);

const orderNotFound = document.getElementById("orderNotFound");

// ===============================
// Current User
// ===============================

const currentUser = getCurrentUser();

// ===============================
// Get Order ID From URL
// ===============================

const urlParams = new URLSearchParams(window.location.search);

const orderId = urlParams.get("orderId");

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
// Get Order
// ===============================

function getOrder() {
  const orders = JSON.parse(localStorage.getItem("luxoraOrders")) || [];

  if (!currentUser || !orderId) {
    return null;
  }

  return orders.find(function (order) {
    return (
      order.orderId === orderId &&
      order.customer.email.toLowerCase() ===
        currentUser.email.toLowerCase()
    );
  });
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
// Status Information
// ===============================

function getStatusClass(status) {
  const allowedStatuses = [
    "pending",
    "processing",
    "delivered",
    "cancelled"
  ];

  const normalizedStatus = String(status || "pending").toLowerCase();

  return allowedStatuses.includes(normalizedStatus)
    ? normalizedStatus
    : "pending";
}

// ===============================
// Tracking Steps
// ===============================

function getTrackingSteps(status) {
  const steps = [
    {
      title: "Order Placed",
      description: "Your order has been received."
    },
    {
      title: "Processing",
      description: "Your order is being prepared."
    },
    {
      title: "Delivered",
      description: "Your order has been delivered."
    }
  ];

  const normalizedStatus = getStatusClass(status);

  let activeStep = 0;

  if (normalizedStatus === "processing") {
    activeStep = 1;
  }

  if (normalizedStatus === "delivered") {
    activeStep = 2;
  }

  if (normalizedStatus === "cancelled") {
    return `
      <div class="tracking-cancelled">
        <i class="fa-solid fa-circle-xmark"></i>
        <p>This order has been cancelled.</p>
      </div>
    `;
  }

  return steps
    .map(function (step, index) {
      let stepClass = "";

      if (index < activeStep) {
        stepClass = "completed";
      } else if (index === activeStep) {
        stepClass = "active";
      }

      return `
        <div class="tracking-step ${stepClass}">
          <div class="tracking-icon">
            ${
              index < activeStep
                ? '<i class="fa-solid fa-check"></i>'
                : index === 0
                  ? '<i class="fa-solid fa-box"></i>'
                  : index === 1
                    ? '<i class="fa-solid fa-box-open"></i>'
                    : '<i class="fa-solid fa-house"></i>'
            }
          </div>

          <div class="tracking-step-info">
            <h4>${step.title}</h4>
            <p>${step.description}</p>
          </div>
        </div>
      `;
    })
    .join("");
}

// ===============================
// Render Order Products
// ===============================

function renderOrderProducts(order) {
  return order.products
    .map(function (product) {
      const quantity = Number(product.quantity) || 0;
      const price = Number(product.price) || 0;

      return `
        <div class="details-product">

          <img
            src="${escapeHTML(product.image)}"
            alt="${escapeHTML(product.name)}"
          >

          <div class="details-product-info">
            <h4>${escapeHTML(product.name)}</h4>
            <p>Quantity: ${quantity}</p>
          </div>

          <strong>
            $${(price * quantity).toFixed(2)}
          </strong>

        </div>
      `;
    })
    .join("");
}

// ===============================
// Render Order Details
// ===============================

function renderOrderDetails(order) {
  const customer = order.customer;

  const status = getStatusClass(order.status);

  const fullName = [
    customer.firstName,
    customer.lastName
  ].filter(Boolean).join(" ");

  const subtotal = Number(order.subtotal) || 0;
  const shipping = Number(order.shipping) || 0;
  const total = Number(order.total) || 0;

  orderNotFound.style.display = "none";
  orderDetailsContainer.style.display = "block";

  orderDetailsContainer.innerHTML = `
    <!-- Order Header -->

    <div class="details-order-header">

      <div class="details-order-info">
        <span>Order Number</span>
        <h2>${escapeHTML(order.orderId)}</h2>
        <p>
          Placed on ${formatOrderDate(order.createdAt)}
        </p>
      </div>

      <span class="details-status ${status}">
        ${escapeHTML(order.status)}
      </span>

    </div>


    <!-- Tracking -->

    <div class="tracking-card">

      <div class="details-section-title">
        <h3>Order Tracking</h3>
        <p>Follow your order progress.</p>
      </div>

      <div class="tracking-steps">
        ${getTrackingSteps(order.status)}
      </div>

    </div>


    <!-- Order Information -->

    <div class="order-details-grid">

      <!-- Products -->

      <div class="details-products-card">

        <div class="details-section-title">
          <h3>Ordered Products</h3>
          <p>${order.products.length} product(s)</p>
        </div>

        <div class="details-products-list">
          ${renderOrderProducts(order)}
        </div>

      </div>


      <!-- Customer Information -->

      <div class="details-information-card">

        <div class="details-section-title">
          <h3>Delivery Information</h3>
        </div>

        <div class="information-group">
          <span>Full Name</span>
          <strong>${escapeHTML(fullName)}</strong>
        </div>

        <div class="information-group">
          <span>Email Address</span>
          <strong>${escapeHTML(customer.email)}</strong>
        </div>

        <div class="information-group">
          <span>Phone Number</span>
          <strong>${escapeHTML(customer.phone)}</strong>
        </div>

        <div class="information-group">
          <span>Address</span>
          <strong>${escapeHTML(customer.address)}</strong>
        </div>

        <div class="information-group">
          <span>City</span>
          <strong>${escapeHTML(customer.city)}</strong>
        </div>

        <div class="information-group">
          <span>Postal Code</span>
          <strong>${escapeHTML(customer.postalCode)}</strong>
        </div>

        <div class="information-group">
          <span>Payment Method</span>
          <strong>${escapeHTML(order.paymentMethod)}</strong>
        </div>

      </div>

    </div>


    <!-- Order Summary -->

    <div class="details-summary-card">

      <div class="details-section-title">
        <h3>Order Summary</h3>
      </div>

      <div class="summary-row">
        <span>Subtotal</span>
        <strong>$${subtotal.toFixed(2)}</strong>
      </div>

      <div class="summary-row">
        <span>Shipping</span>
        <strong>
          ${shipping === 0 ? "Free" : "$" + shipping.toFixed(2)}
        </strong>
      </div>

      <div class="summary-divider"></div>

      <div class="summary-row summary-total">
        <span>Total</span>
        <strong>$${total.toFixed(2)}</strong>
      </div>

    </div>


    <!-- Back Button -->

    <a href="my-orders.html" class="back-orders-btn">
      <i class="fa-solid fa-arrow-left"></i>
      Back To My Orders
    </a>
  `;
}

// ===============================
// Show Order Not Found
// ===============================

function showOrderNotFound() {
  orderDetailsContainer.style.display = "none";
  orderNotFound.style.display = "block";
}

// ===============================
// Initialize Page
// ===============================

function initializeOrderDetails() {
  if (!currentUser) {
    localStorage.setItem(
      "luxoraRedirectAfterLogin",
      window.location.pathname.split("/").pop() +
        window.location.search
    );

    window.location.href = "login.html";
    return;
  }

  const order = getOrder();

  if (!order) {
    showOrderNotFound();
    return;
  }

  renderOrderDetails(order);
}

initializeOrderDetails();