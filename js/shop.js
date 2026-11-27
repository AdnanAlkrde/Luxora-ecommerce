
/* =========================================
   LUXORA - SHOP PAGE JAVASCRIPT
========================================= */

// ===============================
// DOM Elements
// ===============================

const shopProducts = document.getElementById("shopProducts");

const searchInput = document.getElementById("searchInput");

const categoryFilter = document.getElementById("categoryFilter");

const priceFilter = document.getElementById("priceFilter");

const sortFilter = document.getElementById("sortFilter");

const productsCount = document.getElementById("productsCount");

const emptyProducts = document.getElementById("emptyProducts");

const resetFilters = document.getElementById("resetFilters");


// ===============================
// Display Shop Products
// ===============================

function displayShopProducts() {

  if (!shopProducts) return;

  let filteredProducts = [...products];

  // Search Filter

  const searchValue = searchInput.value
    .trim()
    .toLowerCase();

  if (searchValue) {

    filteredProducts = filteredProducts.filter(product =>
      product.name.toLowerCase().includes(searchValue) ||
      product.category.toLowerCase().includes(searchValue)
    );

  }


  // Category Filter

  const selectedCategory = categoryFilter.value;

  if (selectedCategory !== "all") {

    filteredProducts = filteredProducts.filter(product =>
      product.category === selectedCategory
    );

  }


  // Price Filter

  const selectedPrice = priceFilter.value;

  if (selectedPrice !== "all") {

    const [minPrice, maxPrice] = selectedPrice
      .split("-")
      .map(Number);

    filteredProducts = filteredProducts.filter(product =>
      product.price >= minPrice &&
      product.price <= maxPrice
    );

  }


  // Sorting

  const selectedSort = sortFilter.value;

  switch (selectedSort) {

    case "low-high":

      filteredProducts.sort((a, b) =>
        a.price - b.price
      );

      break;


    case "high-low":

      filteredProducts.sort((a, b) =>
        b.price - a.price
      );

      break;


    case "rating":

      filteredProducts.sort((a, b) =>
        b.rating - a.rating
      );

      break;


    case "name":

      filteredProducts.sort((a, b) =>
        a.name.localeCompare(b.name)
      );

      break;

  }


  // Update Products Count

  productsCount.textContent =
    `${filteredProducts.length} Products`;


  // Empty State

  if (filteredProducts.length === 0) {

    shopProducts.innerHTML = "";

    emptyProducts.hidden = false;

    return;

  }

  emptyProducts.hidden = true;


  // Render Products

  shopProducts.innerHTML = filteredProducts.map(product => {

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
            <span>
              ${product.rating} (${product.reviews})
            </span>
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
// Search Event
// ===============================

if (searchInput) {

  searchInput.addEventListener("input", displayShopProducts);

}


// ===============================
// Category Event
// ===============================

if (categoryFilter) {

  categoryFilter.addEventListener("change", displayShopProducts);

}


// ===============================
// Price Event
// ===============================

if (priceFilter) {

  priceFilter.addEventListener("change", displayShopProducts);

}


// ===============================
// Sorting Event
// ===============================

if (sortFilter) {

  sortFilter.addEventListener("change", displayShopProducts);

}


// ===============================
// Reset Filters
// ===============================

if (resetFilters) {

  resetFilters.addEventListener("click", () => {

    searchInput.value = "";

    categoryFilter.value = "all";

    priceFilter.value = "all";

    sortFilter.value = "default";

    displayShopProducts();

  });

}


// ===============================
// Initialize Shop
// ===============================

displayShopProducts();
