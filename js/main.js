document.addEventListener("DOMContentLoaded", function () {
  // Highlight current page link in navbar
  const currentPage = window.location.pathname.split("/").pop();
  document.querySelectorAll(".nav-links a").forEach((link) => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });

  // Switch "Login" button to "Logout" if user is logged in
  const savedRole = localStorage.getItem("medifind_role");
  const navLoginBtn = document.querySelector('.navbar a[href="login.html"]');

  if (navLoginBtn && savedRole) {
    navLoginBtn.textContent = "Logout";
    navLoginBtn.href = "#";
    navLoginBtn.addEventListener("click", function (e) {
      e.preventDefault();
      localStorage.removeItem("medifind_role");
      alert("You have been logged out.");
      window.location.href = "login.html";
    });
  }
});
