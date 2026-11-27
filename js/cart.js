/* =========================================
   LUXORA - CART PAGE JAVASCRIPT
========================================= */

// ===============================
// DOM Elements
// ===============================

const cartItemsContainer = document.getElementById("cartItems");

const emptyCart = document.getElementById("emptyCart");

const cartItemsCount = document.getElementById("cartItemsCount");

const cartSubtotal = document.getElementById("cartSubtotal");

const cartShipping = document.getElementById("cartShipping");

const cartTotal = document.getElementById("cartTotal");

const shippingNote = document.getElementById("shippingNote");

const checkoutBtn = document.getElementById("checkoutBtn");

// Protect Checkout From Guests
if (checkoutBtn) {
  checkoutBtn.addEventListener("click", function (event) {
    const currentUser =
      localStorage.getItem("luxoraCurrentUser") ||
      sessionStorage.getItem("luxoraCurrentUser");

    if (!currentUser) {
      event.preventDefault();

      localStorage.setItem("luxoraRedirectAfterLogin", "checkout.html");

      window.location.href = "login.html";
    }
  });
}

// ===============================
// Render Cart
// ===============================

function renderCart() {
  if (!cartItemsContainer) return;

  // Get Cart Products

  const cartProducts = cart
    .map((cartItem) => {
      const product = products.find((item) => item.id === cartItem.id);

      if (!product) return null;

      return {
        ...product,
        quantity: cartItem.quantity,
      };
    })
    .filter(Boolean);

  // Empty Cart

  if (cartProducts.length === 0) {
    cartItemsContainer.innerHTML = "";

    emptyCart.hidden = false;

    cartItemsCount.textContent = "0 Items";

    updateCartSummary(0);

    checkoutBtn.classList.add("disabled");

    return;
  }

  emptyCart.hidden = true;

  checkoutBtn.classList.remove("disabled");

  // Display Items

  cartItemsContainer.innerHTML = cartProducts
    .map((product) => {
      return `

      <div class="cart-item">

        <div class="cart-item-image">

          <img
            src="${product.image}"
            alt="${product.name}"
          >

        </div>


        <div class="cart-item-info">

          <div class="cart-item-top">

            <div>

              <p class="cart-item-category">
                ${product.category}
              </p>

              <h3 class="cart-item-name">
                ${product.name}
              </h3>

              <p class="cart-item-price">
                $${product.price.toFixed(2)}
              </p>

            </div>

            <button
              class="remove-item-btn"
              onclick="removeFromCart(${product.id})"
              aria-label="Remove product"
            >
              <i class="fa-solid fa-trash"></i>
            </button>

          </div>


          <div class="cart-item-bottom">

            <div class="quantity-control">

              <button
                onclick="changeQuantity(${product.id}, -1)"
                aria-label="Decrease quantity"
              >
                −
              </button>

              <span>${product.quantity}</span>

              <button
                onclick="changeQuantity(${product.id}, 1)"
                aria-label="Increase quantity"
              >
                +
              </button>

            </div>

            <strong class="cart-item-total">
              $${(product.price * product.quantity).toFixed(2)}
            </strong>

          </div>

        </div>

      </div>

    `;
    })
    .join("");

  // Update Items Count

  const totalItems = cartProducts.reduce(
    (total, product) => total + product.quantity,
    0,
  );

  cartItemsCount.textContent = `${totalItems} ${totalItems === 1 ? "Item" : "Items"}`;

  // Calculate Subtotal

  const subtotal = cartProducts.reduce(
    (total, product) => total + product.price * product.quantity,
    0,
  );

  updateCartSummary(subtotal);
}

// ===============================
// Update Cart Summary
// ===============================

function updateCartSummary(subtotal) {
  const shipping = subtotal === 0 ? 0 : subtotal >= 100 ? 0 : 10;

  const total = subtotal + shipping;

  cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;

  cartShipping.textContent =
    shipping === 0 && subtotal > 0 ? "FREE" : `$${shipping.toFixed(2)}`;

  cartTotal.textContent = `$${total.toFixed(2)}`;

  // Shipping Message

  if (subtotal === 0) {
    shippingNote.textContent =
      "Add products to your cart to see shipping details.";
  } else if (subtotal >= 100) {
    shippingNote.textContent = "Congratulations! You have free shipping.";
  } else {
    const remaining = 100 - subtotal;

    shippingNote.textContent = `Add $${remaining.toFixed(2)} more to get free shipping.`;
  }
}

// ===============================
// Change Quantity
// ===============================

function changeQuantity(productId, amount) {
  const product = cart.find((item) => item.id === productId);

  if (!product) return;

  product.quantity += amount;

  if (product.quantity <= 0) {
    removeFromCart(productId);

    return;
  }

  saveCart();

  updateCounters();

  renderCart();
}

// ===============================
// Remove From Cart
// ===============================

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);

  saveCart();

  updateCounters();

  renderCart();

  showToast("Product removed from cart");
}

// ===============================
// Initialize Cart
// ===============================

renderCart();
