document.addEventListener("DOMContentLoaded", function () {
  const loginBox = document.querySelector(".login-box");
  if (!loginBox) return;

  const loginForm = loginBox.querySelector("form");
  if (!loginForm) return;

  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const roleInput = loginBox.querySelector('input[type="radio"]:checked');
    const role = roleInput ? roleInput.value : "pharmacy";
    const username = loginBox.querySelector('input[type="text"], input[type="email"]').value.trim();
    const password = loginBox.querySelector('input[type="password"]').value.trim();

    if (role === "pharmacy" && username === "pharmacy1@pharmacy" && password === "123") {
      localStorage.setItem("medifind_role", "pharmacy");
      alert("Welcome Pharmacy! Redirecting...");
      window.location.href = "pharmacy-dashboard.html";
    } else if (role === "admin" && username === "admin1@admin" && password === "123") {
      localStorage.setItem("medifind_role", "admin");
      alert("Welcome Admin! Redirecting...");
      window.location.href = "admin-dashboard.html";
    } else {
      alert("Invalid credentials. Use pharmacy1 / 123 or admin1 / 123.");
    }
  });
});

