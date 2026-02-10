const form = document.getElementById("loginForm");
const email = document.getElementById("email");
const password = document.getElementById("password");
const msg = document.getElementById("loginMsg");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  if (email.value === "" || password.value === "") {
    msg.style.color = "#ef4444";
    msg.textContent = "Please fill all fields!";
    return;
  }

  if (password.value.length < 6) {
    msg.style.color = "#ef4444";
    msg.textContent = "Password must be at least 6 characters!";
    return;
  }

  // ✅ LOGIN SUCCESS (SINGLE SOURCE OF TRUTH)
  localStorage.setItem("loggedInUser", email.value);

  msg.style.color = "#22c55e";
  msg.textContent = "Login successful 🎉 Redirecting...";

  setTimeout(() => {
    window.location.href = "dashboard.html";
  }, 1000);
});
