/* =========================================
   LUXORA - ADMIN DASHBOARD JAVASCRIPT
========================================= */


// ===============================
// DOM Elements
// ===============================

const totalOrdersElement = document.getElementById("totalOrders");

const totalRevenueElement = document.getElementById("totalRevenue");

const pendingOrdersElement = document.getElementById("pendingOrders");

const deliveredOrdersElement = document.getElementById("deliveredOrders");

const adminOrdersTable = document.getElementById("adminOrdersTable");

const adminOrdersCount = document.getElementById("adminOrdersCount");

const adminEmptyState = document.getElementById("adminEmptyState");

const adminSearch = document.getElementById("adminSearch");

const adminStatusFilter = document.getElementById("adminStatusFilter");


// ===============================
// Get Orders From Local Storage
// ===============================

function getAllOrders() {

  return JSON.parse(localStorage.getItem("luxoraOrders")) || [];

}


// ===============================
// Save Orders
// ===============================

function saveAllOrders(orders) {

  localStorage.setItem("luxoraOrders", JSON.stringify(orders));

}


// ===============================
// Escape HTML
// ===============================

function escapeHTML(value) {

  return String(value ?? "").replace(/[&<>"']/g, function (character) {

    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    };

    return entities[character];

  });

}


// ===============================
// Format Price
// ===============================

function formatPrice(price) {

  return `$${Number(price || 0).toFixed(2)}`;

}


// ===============================
// Format Date
// ===============================

function formatOrderDate(date) {

  if (!date) return "N/A";

  const formattedDate = new Date(date);

  if (Number.isNaN(formattedDate.getTime())) {
    return "N/A";
  }

  return formattedDate.toLocaleDateString("en-US", {

    year: "numeric",

    month: "short",

    day: "numeric"

  });

}


// ===============================
// Get Status Class
// ===============================

function getStatusClass(status) {

  const normalizedStatus = String(status || "Pending").toLowerCase();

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
// Update Statistics
// ===============================

function updateStatistics() {

  const orders = getAllOrders();

  const totalOrders = orders.length;

  const pendingOrders = orders.filter((order) => {

    return getStatusClass(order.status) === "pending";

  }).length;


  const deliveredOrders = orders.filter((order) => {

    return getStatusClass(order.status) === "delivered";

  }).length;


  // Cancelled orders are excluded from revenue.

  const totalRevenue = orders

    .filter((order) => {

      return getStatusClass(order.status) !== "cancelled";

    })

    .reduce((total, order) => {

      return total + Number(order.total || 0);

    }, 0);


  totalOrdersElement.textContent = totalOrders;

  totalRevenueElement.textContent = formatPrice(totalRevenue);

  pendingOrdersElement.textContent = pendingOrders;

  deliveredOrdersElement.textContent = deliveredOrders;

}


// ===============================
// Render Order Details
// ===============================

function renderOrderDetails(order) {

  const customer = order.customer || {};

  const products = Array.isArray(order.products)
    ? order.products
    : [];


  const productsHTML = products.length

    ? products.map((product) => {

        const quantity = Number(product.quantity || 0);

        const price = Number(product.price || 0);

        return `

          <div class="admin-detail-product">

            <div>

              <strong>
                ${escapeHTML(product.name)}
              </strong>

              <p>
                Quantity: ${quantity}
              </p>

            </div>

            <strong>
              ${formatPrice(price * quantity)}
            </strong>

          </div>

        `;

      }).join("")

    : "<p>No products found.</p>";


  return `

    <div class="admin-order-details">

      <div class="admin-detail-grid">

        <div>

          <span>Customer</span>

          <strong>
            ${escapeHTML(customer.firstName)}
            ${escapeHTML(customer.lastName)}
          </strong>

        </div>


        <div>

          <span>Email</span>

          <strong>
            ${escapeHTML(customer.email || "N/A")}
          </strong>

        </div>


        <div>

          <span>Phone</span>

          <strong>
            ${escapeHTML(customer.phone || "N/A")}
          </strong>

        </div>


        <div>

          <span>Address</span>

          <strong>
            ${escapeHTML(customer.address || "N/A")},
            ${escapeHTML(customer.city || "")}
            ${escapeHTML(customer.postalCode || "")}
          </strong>

        </div>

      </div>


      <h4>Ordered Products</h4>


      <div class="admin-detail-products">

        ${productsHTML}

      </div>

    </div>

  `;

}


// ===============================
// Render Orders Table
// ===============================

function renderOrders() {

  const orders = getAllOrders();

  if (!adminOrdersTable) return;


  const tableBody = adminOrdersTable.querySelector("tbody");

  if (!tableBody) return;


  // Search Value

  const searchValue = adminSearch

    ? adminSearch.value.trim().toLowerCase()

    : "";


  // Selected Status

  const selectedStatus = adminStatusFilter

    ? adminStatusFilter.value

    : "all";


  // Filter Orders

  const filteredOrders = orders.filter((order) => {

    const customer = order.customer || {};

    const customerName = `

      ${customer.firstName || ""}

      ${customer.lastName || ""}

    `.trim().toLowerCase();


    const orderId = String(order.orderId || "").toLowerCase();


    const matchesSearch =

      orderId.includes(searchValue) ||

      customerName.includes(searchValue);


    const matchesStatus =

      selectedStatus === "all" ||

      getStatusClass(order.status) === selectedStatus;


    return matchesSearch && matchesStatus;

  });


  // Update Orders Count

  adminOrdersCount.textContent =

    `${filteredOrders.length} ${filteredOrders.length === 1 ? "Order" : "Orders"}`;


  // Empty State

  if (filteredOrders.length === 0) {

    tableBody.innerHTML = "";

    adminOrdersTable.style.display = "none";

    adminEmptyState.style.display = "block";

    return;

  }


  adminOrdersTable.style.display = "table";

  adminEmptyState.style.display = "none";


  // Render Table Rows

  tableBody.innerHTML = [...filteredOrders].reverse().map((order) => {

    const customer = order.customer || {};

    const status = getStatusClass(order.status);


    const customerName =

      `${customer.firstName || ""} ${customer.lastName || ""}`.trim();


    return `

      <tr>

        <td>

          <strong>
            ${escapeHTML(order.orderId || "N/A")}
          </strong>

        </td>


        <td>
          ${escapeHTML(customerName || "Unknown Customer")}
        </td>


        <td>
          ${formatOrderDate(order.createdAt)}
        </td>


        <td>
          ${escapeHTML(order.paymentMethod || "N/A")}
        </td>


        <td>

          <strong>
            ${formatPrice(order.total)}
          </strong>

        </td>


        <td>

          <select

            class="admin-status-select"

            data-order-id="${escapeHTML(order.orderId)}"

            aria-label="Change order status"

          >

            <option
              value="Pending"
              ${status === "pending" ? "selected" : ""}
            >
              Pending
            </option>


            <option
              value="Processing"
              ${status === "processing" ? "selected" : ""}
            >
              Processing
            </option>


            <option
              value="Delivered"
              ${status === "delivered" ? "selected" : ""}
            >
              Delivered
            </option>


            <option
              value="Cancelled"
              ${status === "cancelled" ? "selected" : ""}
            >
              Cancelled
            </option>

          </select>

        </td>


        <td>

          <button

            type="button"

            class="admin-details-btn"

            data-order-id="${escapeHTML(order.orderId)}"

          >

            <i class="fa-solid fa-eye"></i>

            Details

          </button>

        </td>

      </tr>

    `;

  }).join("");

}


// ===============================
// Change Order Status
// ===============================

if (adminOrdersTable) {

  adminOrdersTable.addEventListener("change", function (event) {

    if (!event.target.classList.contains("admin-status-select")) {
      return;
    }


    const orderId = event.target.dataset.orderId;

    const newStatus = event.target.value;


    const orders = getAllOrders();


    const orderIndex = orders.findIndex((order) => {

      return order.orderId === orderId;

    });


    if (orderIndex === -1) return;


    // Update Order Status

    orders[orderIndex].status = newStatus;


    // Save Updated Orders

    saveAllOrders(orders);


    // Refresh Dashboard

    updateStatistics();

    renderOrders();

  });


  // ===============================
  // Show / Hide Order Details
  // ===============================

  adminOrdersTable.addEventListener("click", function (event) {

    const detailsButton = event.target.closest(".admin-details-btn");

    if (!detailsButton) return;


    const orderId = detailsButton.dataset.orderId;

    const currentRow = detailsButton.closest("tr");


    // Check If Details Are Already Open

    const nextRow = currentRow.nextElementSibling;


    if (

      nextRow &&

      nextRow.classList.contains("admin-details-row")

    ) {

      nextRow.remove();

      return;

    }


    // Close Other Open Details

    adminOrdersTable

      .querySelectorAll(".admin-details-row")

      .forEach((row) => {

        row.remove();

      });


    // Find Selected Order

    const order = getAllOrders().find((item) => {

      return item.orderId === orderId;

    });


    if (!order) return;


    // Create Details Row

    const detailsRow = document.createElement("tr");

    detailsRow.className = "admin-details-row";


    detailsRow.innerHTML = `

      <td colspan="7">

        ${renderOrderDetails(order)}

      </td>

    `;


    currentRow.insertAdjacentElement("afterend", detailsRow);

  });

}


// ===============================
// Search Orders
// ===============================

if (adminSearch) {

  adminSearch.addEventListener("input", function () {

    renderOrders();

  });

}


// ===============================
// Filter Orders By Status
// ===============================

if (adminStatusFilter) {

  adminStatusFilter.addEventListener("change", function () {

    renderOrders();

  });

}


// ===============================
// Initialize Dashboard
// ===============================

function initializeAdminDashboard() {

  updateStatistics();

  renderOrders();

}


initializeAdminDashboard();
