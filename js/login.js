// MediFind - login (sample accounts, no real server yet)

var ACCOUNTS = [
  { email: "admin@medifind.com",    password: "admin123",    role: "admin",    name: "Admin" },
  { email: "pharmacy@medifind.com",  password: "pharmacy123", role: "pharmacy", name: "MedPlus Pharmacy" }
];

var DASHBOARDS = {
  admin: "admin-dashboard.html",
  pharmacy: "pharmacy-dashboard.html"
};

function getUser() {
  try {
    return JSON.parse(sessionStorage.getItem("medifindUser"));
  } catch (e) {
    return null;
  }
}

function logout() {
  try { sessionStorage.removeItem("medifindUser"); } catch (e) {}
}

// ---------- login page ----------
var form = document.getElementById("login-form");

if (form) {
  // message box above the button
  var message = document.createElement("p");
  message.className = "login-message";
  message.setAttribute("role", "alert");
  message.style.cssText = "margin:0 0 12px;font-weight:bold;min-height:1em;";
  form.querySelector(".login-btn").before(message);

  function showMessage(text, ok) {
    message.textContent = text;
    message.style.color = ok ? "#0b7a3b" : "#b3261e";
  }

  // already logged in? go straight to the dashboard
  var current = getUser();
  if (current) {
    window.location.href = DASHBOARDS[current.role];
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var role = form.querySelector('input[name="role"]:checked').value;
    var email = form.email.value.trim().toLowerCase();
    var password = form.password.value;

    var account = ACCOUNTS.find(function (a) {
      return a.email === email && a.password === password;
    });

    if (!account) {
      showMessage("Wrong email or password.", false);
      return;
    }
    if (account.role !== role) {
      showMessage("This account is a " + account.role + " account. Choose \"" +
                  (account.role === "admin" ? "Admin" : "Pharmacy") + "\" above.", false);
      return;
    }

    try {
      sessionStorage.setItem("medifindUser",
        JSON.stringify({ email: account.email, role: account.role, name: account.name }));
    } catch (e) {}

    showMessage("Login successful. Opening your dashboard...", true);
    setTimeout(function () {
      window.location.href = DASHBOARDS[account.role];
    }, 600);
  });
}

// ---------- dashboards ----------
// add data-role="admin" or data-role="pharmacy" to <body> to protect a page
var needed = document.body.getAttribute("data-role");

if (needed) {
  var user = getUser();
  if (!user || user.role !== needed) {
    window.location.href = "login.html";
  }
}

// every "Logout" link/button clears the login
document.querySelectorAll("a, button").forEach(function (item) {
  if (/logout/i.test(item.textContent)) {
    item.addEventListener("click", function () {
      logout();
      if (item.tagName === "BUTTON") window.location.href = "login.html";
    });
  }
});
