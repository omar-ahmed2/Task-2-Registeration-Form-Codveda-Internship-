// ── Panel references ──
const signinPanel = document.getElementById("signin-panel");
const signupPanel = document.getElementById("signup-panel");
const successPanel = document.getElementById("success-panel");

// ── Toggle helpers ──
function showPanel(show, hide1, hide2) {
  hide1.classList.add("hidden");
  hide2.classList.add("hidden");
  show.classList.remove("hidden");
}

document
  .getElementById("go-signup")
  .addEventListener("click", () =>
    showPanel(signupPanel, signinPanel, successPanel),
  );

document
  .getElementById("go-signin")
  .addEventListener("click", () =>
    showPanel(signinPanel, signupPanel, successPanel),
  );

document
  .getElementById("restart-btn")
  .addEventListener("click", () =>
    showPanel(signinPanel, signupPanel, successPanel),
  );

// ── Validation rules ──
function validateEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
    ? ""
    : "Please enter a valid email address.";
}
function validatePassword(v) {
  return v.length >= 8 ? "" : "Password must be at least 8 characters.";
}
function validateName(v) {
  return v.trim().length >= 3 ? "" : "Name must be at least 3 characters.";
}
function validatePhone(v) {
  return /^[0-9]{10,11}$/.test(v)
    ? ""
    : "Phone must be 10–11 digits (numbers only).";
}

// ── Show / clear inline errors ──
function setError(input, errId, msg) {
  const err = document.getElementById(errId);
  err.textContent = msg;
  input.className = msg ? "invalid" : "valid";
}

// ── Attach blur validation ──
function attachBlur(inputId, errId, validator) {
  const el = document.getElementById(inputId);
  el.addEventListener("blur", () => setError(el, errId, validator(el.value)));
  return el;
}

attachBlur("si-email", "si-email-err", validateEmail);
attachBlur("si-password", "si-password-err", validatePassword);
attachBlur("su-name", "su-name-err", validateName);
attachBlur("su-email", "su-email-err", validateEmail);
attachBlur("su-phone", "su-phone-err", validatePhone);
attachBlur("su-password", "su-password-err", validatePassword);

// ── Submit handlers ──
function handleSubmit(fields, successTitle, successMsg) {
  let ok = true;
  fields.forEach(({ inputId, errId, validator }) => {
    const el = document.getElementById(inputId);
    const msg = validator(el.value);
    setError(el, errId, msg);
    if (msg) ok = false;
  });
  if (!ok) return;
  document.getElementById("success-title").textContent = successTitle;
  document.getElementById("success-msg").textContent = successMsg;
  showPanel(successPanel, signinPanel, signupPanel);
}

document.getElementById("signin-form").addEventListener("submit", (e) => {
  e.preventDefault();
  handleSubmit(
    [
      { inputId: "si-email", errId: "si-email-err", validator: validateEmail },
      {
        inputId: "si-password",
        errId: "si-password-err",
        validator: validatePassword,
      },
    ],
    "You're in! 🎉",
    "Welcome back! You've successfully signed in.",
  );
});

document.getElementById("signup-form").addEventListener("submit", (e) => {
  e.preventDefault();
  handleSubmit(
    [
      { inputId: "su-name", errId: "su-name-err", validator: validateName },
      { inputId: "su-email", errId: "su-email-err", validator: validateEmail },
      { inputId: "su-phone", errId: "su-phone-err", validator: validatePhone },
      {
        inputId: "su-password",
        errId: "su-password-err",
        validator: validatePassword,
      },
    ],
    "Account Created! ✅",
    "You're all set! Your account has been created successfully.",
  );
});
