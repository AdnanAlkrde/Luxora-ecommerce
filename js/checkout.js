/* =========================================
   LUXORA - CHECKOUT PAGE JAVASCRIPT
========================================= */

// ===============================
// DOM Elements
// ===============================

const checkoutForm = document.getElementById("checkoutForm");

const checkoutItems = document.getElementById("checkoutItems");

const checkoutSubtotal = document.getElementById("checkoutSubtotal");

const checkoutShipping = document.getElementById("checkoutShipping");

const checkoutTotal = document.getElementById("checkoutTotal");

const checkoutMessage = document.getElementById("checkoutMessage");

// ===============================
// Get Cart Products
// ===============================

function getCheckoutProducts() {
  return cart
    .map((cartItem) => {
      const product = products.find((item) => item.id === cartItem.id);

      if (!product) return null;

      return {
        ...product,
        quantity: cartItem.quantity,
      };
    })
    .filter(Boolean);
}

// ===============================
// Calculate Order Prices
// ===============================

function calculateCheckoutPrices() {
  const cartProducts = getCheckoutProducts();

  const subtotal = cartProducts.reduce((total, product) => {
    return total + product.price * product.quantity;
  }, 0);

  const shipping = subtotal === 0 ? 0 : subtotal >= 100 ? 0 : 10;

  const total = subtotal + shipping;

  return {
    subtotal,
    shipping,
    total,
  };
}

// ===============================
// Render Checkout Items
// ===============================

function renderCheckoutItems() {
  if (!checkoutItems) return;

  const cartProducts = getCheckoutProducts();

  if (cartProducts.length === 0) {
    checkoutItems.innerHTML = `
      <p class="checkout-empty">
        Your cart is empty.
        <a href="products.html">Start Shopping</a>
      </p>
    `;

    return;
  }

  checkoutItems.innerHTML = cartProducts
    .map((product) => {
      return `

      <div class="checkout-item">

        <img
          src="${product.image}"
          alt="${product.name}"
        >

        <div class="checkout-item-info">

          <h4>${product.name}</h4>

          <span>Quantity: ${product.quantity}</span>

        </div>

        <strong class="checkout-item-price">
          $${(product.price * product.quantity).toFixed(2)}
        </strong>

      </div>

    `;
    })
    .join("");
}

// ===============================
// Update Checkout Summary
// ===============================

function updateCheckoutSummary() {
  const prices = calculateCheckoutPrices();

  checkoutSubtotal.textContent = `$${prices.subtotal.toFixed(2)}`;

  checkoutShipping.textContent =
    prices.shipping === 0 && prices.subtotal > 0
      ? "FREE"
      : `$${prices.shipping.toFixed(2)}`;

  checkoutTotal.textContent = `$${prices.total.toFixed(2)}`;
}

// ===============================
// Fill User Information
// ===============================

function fillUserInformation() {
  if (typeof getCurrentUser !== "function") return;

  const currentUser = getCurrentUser();

  if (!currentUser) return;

  const nameParts = (currentUser.name || "").trim().split(/\s+/);

  const firstName = document.getElementById("firstName");

  const lastName = document.getElementById("lastName");

  const email = document.getElementById("checkoutEmail");

  if (firstName) {
    firstName.value = nameParts[0] || "";
  }

  if (lastName) {
    lastName.value = nameParts.slice(1).join(" ");
  }

  if (email) {
    email.value = currentUser.email || "";
  }
}

// ===============================
// Show Checkout Message
// ===============================

function showCheckoutMessage(message, type) {
  checkoutMessage.textContent = message;

  checkoutMessage.className = `checkout-message ${type}`;
}

// ===============================
// Place Order
// ===============================

if (checkoutForm) {
  checkoutForm.addEventListener("submit", (event) => {
    event.preventDefault();

    // Prevent Empty Orders

    const cartProducts = getCheckoutProducts();

    if (cartProducts.length === 0) {
      showCheckoutMessage(
        "Your cart is empty. Please add products before checkout.",
        "error",
      );

      return;
    }

    // Get Form Information

    const firstName = document.getElementById("firstName").value.trim();

    const lastName = document.getElementById("lastName").value.trim();

    const email = document.getElementById("checkoutEmail").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const address = document.getElementById("address").value.trim();

    const city = document.getElementById("city").value.trim();

    const postalCode = document.getElementById("postalCode").value.trim();

    const paymentMethod = document.querySelector(
      'input[name="paymentMethod"]:checked',
    ).value;

    // Calculate Prices

    const prices = calculateCheckoutPrices();

    // Create Order

    const order = {
      orderId: `LUX-${Date.now()}`,

      customer: {
        firstName,
        lastName,
        email,
        phone,
        address,
        city,
        postalCode,
      },

      products: cartProducts.map((product) => ({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: product.quantity,
        image: product.image,
      })),

      paymentMethod,

      subtotal: prices.subtotal,

      shipping: prices.shipping,

      total: prices.total,

      status: "Pending",

      createdAt: new Date().toISOString(),
    };

    // Save Order

    const orders = JSON.parse(localStorage.getItem("luxoraOrders")) || [];

    orders.push(order);

    localStorage.setItem("luxoraOrders", JSON.stringify(orders));

    // Clear Cart

    cart.splice(0, cart.length);

    saveCart();

    updateCounters();

    // Update Checkout Page

    renderCheckoutItems();

    updateCheckoutSummary();

    // Redirect To Order Success Page

    window.location.href = "order-success.html";

    // Disable Submit Button

    const submitButton = checkoutForm.querySelector(".place-order-btn");

    submitButton.disabled = true;

    submitButton.innerHTML = `
      <i class="fa-solid fa-check"></i>
      Order Placed
    `;
  });
}

// ===============================
// Initialize Checkout
// ===============================

function initializeCheckout() {
  renderCheckoutItems();

  updateCheckoutSummary();

  fillUserInformation();

  // Disable Checkout If Cart Is Empty

  if (getCheckoutProducts().length === 0) {
    const submitButton = checkoutForm?.querySelector(".place-order-btn");

    if (submitButton) {
      submitButton.disabled = true;
    }
  }
}

initializeCheckout();
