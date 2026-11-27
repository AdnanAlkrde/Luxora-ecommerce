
// ==============================
// WISHLIST PAGE
// ==============================


// ==============================
// GET WISHLIST PRODUCTS
// ==============================

function getWishlistProducts() {
  return wishlist
    .map((productId) => {
      return products.find((product) => product.id === productId);
    })
    .filter(Boolean);
}


// ==============================
// RENDER WISHLIST
// ==============================

function renderWishlist() {
  const wishlistContainer = document.getElementById("wishlistProducts");
  const emptyWishlist = document.getElementById("emptyWishlist");
  const wishlistItemsCount = document.getElementById("wishlistItemsCount");

  if (!wishlistContainer) return;

  const wishlistProducts = getWishlistProducts();

  wishlistItemsCount.textContent =
    `${wishlistProducts.length} ${wishlistProducts.length === 1 ? "item" : "items"}`;

  // Empty Wishlist
  if (wishlistProducts.length === 0) {
    wishlistContainer.innerHTML = "";
    emptyWishlist.classList.add("show");
    return;
  }

  emptyWishlist.classList.remove("show");

  // Display Products
  wishlistContainer.innerHTML = wishlistProducts.map((product) => {
    return `
      <div class="wishlist-card">

        <div class="wishlist-card-image">

          <img
            src="${product.image}"
            alt="${product.name}"
          >

          <button
            class="wishlist-remove-btn"
            onclick="removeFromWishlist(${product.id})"
            aria-label="Remove ${product.name} from wishlist"
          >
            <i class="fa-solid fa-xmark"></i>
          </button>

        </div>

        <div class="wishlist-card-info">

          <p class="wishlist-card-category">
            ${product.category}
          </p>

          <h3>${product.name}</h3>

          <div class="wishlist-card-rating">
            <i class="fa-solid fa-star"></i>
            <span>${product.rating}</span>
            <span>(${product.reviews} reviews)</span>
          </div>

          <div class="wishlist-card-price">

            <span class="wishlist-current-price">
              $${product.price.toFixed(2)}
            </span>

            ${
              product.oldPrice
                ? `<span class="wishlist-old-price">$${product.oldPrice.toFixed(2)}</span>`
                : ""
            }

          </div>

          <button
            class="wishlist-add-btn"
            onclick="moveToCart(${product.id})"
          >
            <i class="fa-solid fa-bag-shopping"></i>
            Add to Cart
          </button>

        </div>

      </div>
    `;
  }).join("");
}


// ==============================
// REMOVE FROM WISHLIST
// ==============================

function removeFromWishlist(productId) {
  wishlist = wishlist.filter((id) => id !== productId);

  saveWishlist();
  updateCounters();
  renderWishlist();

  showToast("Product removed from wishlist");
}


// ==============================
// MOVE PRODUCT TO CART
// ==============================

function moveToCart(productId) {
  addToCart(productId);

  wishlist = wishlist.filter((id) => id !== productId);

  saveWishlist();
  updateCounters();
  renderWishlist();
}


// ==============================
// INITIALIZE WISHLIST PAGE
// ==============================

renderWishlist();
