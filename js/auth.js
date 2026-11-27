/* =========================================
   LUXORA - AUTHENTICATION JAVASCRIPT
========================================= */

// ===============================
// Users Functions
// ===============================

function getUsers() {
  return JSON.parse(localStorage.getItem("luxoraUsers")) || [];
}

function saveUsers(users) {
  localStorage.setItem("luxoraUsers", JSON.stringify(users));
}

// ===============================
// Password Hashing
// ===============================

async function hashPassword(password) {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);

  const hashBuffer = await crypto.subtle.digest("SHA-256", data);

  const hashArray = Array.from(new Uint8Array(hashBuffer));

  return hashArray
    .map(byte => byte.toString(16).padStart(2, "0"))
    .join("");
}

// ===============================
// Auth Message
// ===============================

function showAuthMessage(element, message, type) {
  if (!element) return;

  element.textContent = message;
  element.className = `auth-message ${type}`;
  element.style.display = "block";
}

// ===============================
// Toggle Password Visibility
// ===============================

document.querySelectorAll(".toggle-password").forEach(button => {
  button.addEventListener("click", function () {
    const targetId = this.dataset.target;
    const passwordInput = document.getElementById(targetId);

    if (!passwordInput) return;

    if (passwordInput.type === "password") {
      passwordInput.type = "text";
      this.innerHTML = '<i class="fa-solid fa-eye-slash"></i>';
    } else {
      passwordInput.type = "password";
      this.innerHTML = '<i class="fa-solid fa-eye"></i>';
    }
  });
});

// ===============================
// Signup
// ===============================

const signupForm = document.getElementById("signupForm");

if (signupForm) {
  signupForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim().toLowerCase();
    const password = document.getElementById("signupPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const acceptTerms = document.getElementById("acceptTerms").checked;
    const message = document.getElementById("signupMessage");

    if (password.length < 8) {
      showAuthMessage(
        message,
        "Password must be at least 8 characters.",
        "error"
      );
      return;
    }

    if (password !== confirmPassword) {
      showAuthMessage(
        message,
        "Passwords do not match.",
        "error"
      );
      return;
    }

    if (!acceptTerms) {
      showAuthMessage(
        message,
        "Please accept the Terms and Conditions.",
        "error"
      );
      return;
    }

    const users = getUsers();

    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
      showAuthMessage(
        message,
        "This email is already registered.",
        "error"
      );
      return;
    }

    try {
      const hashedPassword = await hashPassword(password);

      const newUser = {
        id: Date.now(),
        name,
        email,
        password: hashedPassword
      };

      users.push(newUser);

      saveUsers(users);

      showAuthMessage(
        message,
        "Account created successfully! Redirecting to login...",
        "success"
      );

      setTimeout(() => {
        window.location.href = "login.html";
      }, 1500);

    } catch (error) {
      showAuthMessage(
        message,
        "Something went wrong. Please try again.",
        "error"
      );
    }
  });
}

// ===============================
// Login
// ===============================

const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;
    const rememberMe = document.getElementById("rememberMe");
    const message = document.getElementById("loginMessage");

    const users = getUsers();

    const user = users.find(user => user.email === email);

    if (!user) {
      showAuthMessage(
        message,
        "Email or password is incorrect.",
        "error"
      );
      return;
    }

    try {
      const hashedPassword = await hashPassword(password);

      if (hashedPassword !== user.password) {
        showAuthMessage(
          message,
          "Email or password is incorrect.",
          "error"
        );
        return;
      }

      // Save Current User
      const currentUser = {
        id: user.id,
        name: user.name,
        email: user.email
      };

      if (rememberMe && rememberMe.checked) {
        localStorage.setItem(
          "luxoraCurrentUser",
          JSON.stringify(currentUser)
        );
      } else {
        sessionStorage.setItem(
          "luxoraCurrentUser",
          JSON.stringify(currentUser)
        );
      }

      // Redirect User After Login
      const redirectPage = localStorage.getItem(
        "luxoraRedirectAfterLogin"
      );

      if (redirectPage) {
        localStorage.removeItem("luxoraRedirectAfterLogin");
        window.location.href = redirectPage;
      } else {
        window.location.href = "../index.html";
      }

    } catch (error) {
      showAuthMessage(
        message,
        "Something went wrong. Please try again.",
        "error"
      );
    }
  });
}

// ===============================
// Get Current User
// ===============================

function getCurrentUser() {
  const savedUser =
    localStorage.getItem("luxoraCurrentUser") ||
    sessionStorage.getItem("luxoraCurrentUser");

  if (!savedUser) return null;

  try {
    return JSON.parse(savedUser);
  } catch (error) {
    return null;
  }
}

// ===============================
// Update Navbar
// ===============================

function updateAuthNavbar() {
  const navActions = document.querySelector(".nav-actions");

  if (!navActions) return;

  const currentUser = getCurrentUser();

  const loginLink = navActions.querySelector(
    ".login-btn:not(.logout-btn)"
  );

  let logoutButton = navActions.querySelector(".logout-btn");

  if (currentUser) {
    if (loginLink) {
      loginLink.style.display = "none";
    }

    if (!logoutButton) {
      logoutButton = document.createElement("a");

      logoutButton.href = "#";
      logoutButton.className = "logout-btn";
      logoutButton.textContent = "Logout";

      logoutButton.addEventListener("click", function (event) {
        event.preventDefault();

        localStorage.removeItem("luxoraCurrentUser");
        sessionStorage.removeItem("luxoraCurrentUser");

        window.location.href = window.location.pathname.includes("/html/")
          ? "../index.html"
          : "index.html";
      });

      navActions.appendChild(logoutButton);
    }

  } else {
    if (loginLink) {
      loginLink.style.display = "";
    }

    if (logoutButton) {
      logoutButton.remove();
    }
  }
}

// ===============================
// Initialize Authentication
// ===============================

updateAuthNavbar();
