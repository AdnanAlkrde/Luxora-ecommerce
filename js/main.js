
// ===============================
// Local Storage
// ===============================

let cart = JSON.parse(localStorage.getItem("luxoraCart")) || [];
let wishlist = JSON.parse(localStorage.getItem("luxoraWishlist")) || [];


// ===============================
// Save Data
// ===============================

function saveCart() {
  localStorage.setItem("luxoraCart", JSON.stringify(cart));
}

function saveWishlist() {
  localStorage.setItem("luxoraWishlist", JSON.stringify(wishlist));
}


// ===============================
// Display Featured Products
// ===============================

const featuredProducts = document.getElementById("featuredProducts");

function displayFeaturedProducts() {
  if (!featuredProducts) return;

  featuredProducts.innerHTML = products.slice(0, 8).map(product => {
    const isFavorite = wishlist.includes(product.id);

    return `
      <div class="product-card">

        <div class="product-image">

          <span class="product-badge">
            ${product.badge}
          </span>

          <img
            src="${product.image}"
            alt="${product.name}"
            loading="lazy"
          >

          <button
            class="wishlist-btn ${isFavorite ? "active" : ""}"
            onclick="toggleWishlist(${product.id})"
            aria-label="Add to wishlist"
          >
            ${isFavorite ? "♥" : "♡"}
          </button>

        </div>

        <div class="product-info">

          <p class="product-category">
            ${product.category}
          </p>

          <h3>${product.name}</h3>

          <div class="product-rating">
            ★★★★★
            <span>${product.rating} (${product.reviews})</span>
          </div>

          <div class="product-price-row">

            <span class="product-price">
              $${product.price}
            </span>

            <span class="old-price">
              $${product.oldPrice}
            </span>

          </div>

          <button
            class="add-cart-btn"
            onclick="addToCart(${product.id})"
          >
            <span>＋</span> Add To Cart
          </button>

        </div>

      </div>
    `;
  }).join("");
}


// ===============================
// Add To Cart
// ===============================

function addToCart(productId) {
  const existingProduct = cart.find(
    item => item.id === productId
  );

  if (existingProduct) {
    existingProduct.quantity++;
  } else {
    cart.push({
      id: productId,
      quantity: 1
    });
  }

  saveCart();
  updateCounters();

  showToast("Product added to cart successfully!");
}


// ===============================
// Toggle Wishlist
// ===============================

function toggleWishlist(productId) {
  if (wishlist.includes(productId)) {
    wishlist = wishlist.filter(id => id !== productId);
    showToast("Product removed from wishlist");
  } else {
    wishlist.push(productId);
    showToast("Product added to wishlist!");
  }

  saveWishlist();
  updateCounters();
  displayFeaturedProducts();
}


// ===============================
// Update Counters
// ===============================

function updateCounters() {
  const cartCount = document.querySelector(".cart-count");

  const wishlistCount = document.querySelector(
    ".nav-actions .counter:not(.cart-count)"
  );

  const totalCartItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  if (cartCount) {
    cartCount.textContent = totalCartItems;
  }

  if (wishlistCount) {
    wishlistCount.textContent = wishlist.length;
  }
}


// ===============================
// Toast Notification
// ===============================

let toastTimer;

function showToast(message) {
  let toast = document.querySelector(".toast");

  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}


// ===============================
// Mobile Menu
// ===============================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");

    const icon = menuToggle.querySelector("i");

    if (icon) {
      icon.classList.toggle("fa-bars");
      icon.classList.toggle("fa-xmark");
    }
  });
}


// ===============================
// Newsletter
// ===============================

const newsletterForm = document.getElementById("newsletterForm");

if (newsletterForm) {
  newsletterForm.addEventListener("submit", function(event) {
    event.preventDefault();

    showToast("Thank you for subscribing!");

    newsletterForm.reset();
  });
}


// ===============================
// Initialize App
// ===============================

displayFeaturedProducts();
updateCounters();
