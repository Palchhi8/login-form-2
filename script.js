
const form = document.getElementById("loginForm");
const email = document.getElementById("email");
const password = document.getElementById("password");
const showPassword = document.getElementById("showPassword");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");

showPassword.addEventListener("change", () => {
  password.type = showPassword.checked ? "text" : "password";
});

email.addEventListener("input", () => {
  const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
  if (!emailRegex.test(email.value)) {
    emailError.textContent = "Please enter a valid email";
  } else {
    emailError.textContent = "";
  }
});

password.addEventListener("input", () => {
  if (password.value.length < 6) {
    passwordError.textContent = "Password must be at least 6 characters";
  } else {
    passwordError.textContent = "";
  }
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (emailError.textContent || passwordError.textContent) {
    alert("Please fix the errors before logging in.");
    return;
  }

  alert("Login successful!");
  form.reset();
});
