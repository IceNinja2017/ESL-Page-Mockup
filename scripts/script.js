const authModal = document.getElementById("authModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const loginTab = document.getElementById("loginTab");
const registerTab = document.getElementById("registerTab");
const modalTitle = document.getElementById("modalTitle");
const modalSubtitle = document.getElementById("modalSubtitle");
const userRoleSelect = document.getElementById("userRole");
const nameField = document.getElementById("nameField");
const fullNameInput = document.getElementById("fullName");
const authEmailInput = document.getElementById("authEmail");
const authPasswordInput = document.getElementById("authPassword");
const authForm = document.getElementById("authForm");
const authError = document.getElementById("authError");
const submitAuthBtn = document.getElementById("submitAuthBtn");

const toast = document.getElementById("toast");
const toastTitle = document.getElementById("toastTitle");
const toastMessage = document.getElementById("toastMessage");

let currentMode = "login";
let registeredName = "";
let toastTimer = null;

function showToast(title, message) {
  toastTitle.textContent = title;
  toastMessage.textContent = message;
  toast.hidden = false;

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 4000);
}

function setAuthMode(mode) {
  currentMode = mode;
  const isRegister = mode === "register";

  loginTab.classList.toggle("active", !isRegister);
  registerTab.classList.toggle("active", isRegister);
  loginTab.setAttribute("aria-selected", String(!isRegister));
  registerTab.setAttribute("aria-selected", String(isRegister));

  nameField.hidden = !isRegister;
  modalTitle.textContent = isRegister ? "Create portal account" : "Welcome back";
  modalSubtitle.textContent = isRegister
    ? "Register as a student or teacher for the upcoming term."
    : "Sign in to access your school portal.";
  submitAuthBtn.textContent = isRegister ? "Register" : "Log in";

  authError.textContent = "";
}

function openAuthModal(mode = "login") {
  setAuthMode(mode);
  authModal.hidden = false;
  (mode === "register" ? fullNameInput : authEmailInput).focus();
}

function closeAuthModal() {
  authModal.hidden = true;
}

document.querySelectorAll("[data-open-auth]").forEach((button) => {
  button.addEventListener("click", () => {
    openAuthModal(button.dataset.openAuth);
  });
});

loginTab.addEventListener("click", () => setAuthMode("login"));
registerTab.addEventListener("click", () => setAuthMode("register"));
closeModalBtn.addEventListener("click", closeAuthModal);

authModal.addEventListener("click", (event) => {
  if (event.target === authModal) {
    closeAuthModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !authModal.hidden) {
    closeAuthModal();
  }
});

authForm.addEventListener("submit", (event) => {
  event.preventDefault();
  authError.textContent = "";

  const role = userRoleSelect.value;
  const name = fullNameInput.value.trim();
  const email = authEmailInput.value.trim();
  const password = authPasswordInput.value;

  if (currentMode === "register" && name.length < 2) {
    authError.textContent = "Please enter your full name.";
    return;
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    authError.textContent = "Please enter a valid email address.";
    return;
  }

  if (password.length < 6) {
    authError.textContent = "Password must be at least 6 characters.";
    return;
  }

  if (currentMode === "register") {
    registeredName = name;
    showToast(
      "Account created!",
      `${name} (${role}) has been registered. You can now log in.`
    );
    setAuthMode("login");
    authPasswordInput.value = "";
    authPasswordInput.focus();
    return;
  }

  // Mock login -> navigate to separate dashboard.html
  const fallbackName = email.split("@")[0].replace(/[._-]/g, " ");
  const displayName =
    registeredName ||
    fallbackName.replace(/\b\w/g, (char) => char.toUpperCase());

  const params = new URLSearchParams({
    name: displayName,
    email,
    role
  });

  window.location.href = `pages/dashboard.html?${params.toString()}`;
});