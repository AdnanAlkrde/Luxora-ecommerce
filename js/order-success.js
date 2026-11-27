
/* =========================================
   LUXORA - ORDER SUCCESS JAVASCRIPT
========================================= */

// Get Last Order

function getLastOrder() {

  const orders = JSON.parse(
    localStorage.getItem("luxoraOrders")
  ) || [];

  if (orders.length === 0) {
    return null;
  }

  return orders[orders.length - 1];

}


// Display Order Information

function displayOrderInformation() {

  const order = getLastOrder();

  if (!order) {
    document.querySelector(".success-card").innerHTML = `
      <div class="success-icon">
        <i class="fa-solid fa-circle-exclamation"></i>
      </div>

      <h1>No Order Found</h1>

      <p class="success-description">
        We couldn't find an order to display.
      </p>

      <div class="success-actions">
        <a href="products.html" class="continue-shopping-btn">
          Start Shopping
          <i class="fa-solid fa-arrow-right"></i>
        </a>
      </div>
    `;

    return;
  }


  // Order ID

  document.getElementById("successOrderId").textContent =
    order.orderId;


  // Order Date

  const orderDate = new Date(order.createdAt);

  document.getElementById("successOrderDate").textContent =
    orderDate.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });


  // Payment Method

  document.getElementById("successPaymentMethod").textContent =
    order.paymentMethod;


  // Total

  document.getElementById("successOrderTotal").textContent =
    `$${Number(order.total).toFixed(2)}`;

}


// Initialize

displayOrderInformation();
