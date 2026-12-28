
const PHARMACY_KEY = "medifind_admin_pharmacies";
const USER_KEY = "medifind_admin_users";

// starting data, used the first time the page opens
const startPharmacies = pharmacies.map(function (p) {
  return { id: p.id, name: p.name, city: p.city, area: p.area, phone: p.phone, hours: p.hours, status: "Active" };
});

const startUsers = [
  { id: 1, name: "Abel Tesfaye", email: "abel@example.com", role: "Pharmacy", status: "Active" },
  { id: 2, name: "Selam Bekele", email: "selam@example.com", role: "Customer", status: "Active" },
  { id: 3, name: "Dawit Alemu", email: "dawit@example.com", role: "Pharmacy", status: "Inactive" }
];

function loadList(key, startList) {
  const saved = localStorage.getItem(key);
  if (saved) {
    return JSON.parse(saved);
  }
  return startList;
}

function saveList(key, list) {
  localStorage.setItem(key, JSON.stringify(list));
}

let pharmacyList = loadList(PHARMACY_KEY, startPharmacies);
let userList = loadList(USER_KEY, startUsers);

// next free id number for a new item
function nextId(list) {
  let biggest = 0;
  list.forEach(function (item) {
    if (item.id > biggest) {
      biggest = item.id;
    }
  });
  return biggest + 1;
}

// makes typed text safe to put inside the page
function clean(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function statusLabel(status) {
  const cls = status === "Active" ? "active-status" : "inactive-status";
  return '<span class="status ' + cls + '">' + status + "</span>";
}

/* ---------- admin dashboard ---------- */
function setupDashboard() {
  const recentBody = document.getElementById("recent-body");
  if (!recentBody) {
    return;
  }

  function show() {
    document.getElementById("stat-pharmacies").textContent = pharmacyList.length;
    document.getElementById("stat-medicines").textContent = medicines.length;
    document.getElementById("stat-users").textContent = userList.length;
    document.getElementById("stat-active").textContent = pharmacyList.filter(function (p) {
      return p.status === "Active";
    }).length;

    recentBody.innerHTML = "";

    if (pharmacyList.length === 0) {
      recentBody.innerHTML = '<tr><td colspan="4">No pharmacies yet.</td></tr>';
      return;
    }

    // the 5 newest pharmacies
    pharmacyList.slice(-5).reverse().forEach(function (p) {
      recentBody.innerHTML +=
        "<tr>" +
          "<td>" + clean(p.name) + "</td>" +
          "<td>" + clean(p.city) + "</td>" +
          "<td>" + statusLabel(p.status) + "</td>" +
          "<td>" +
            '<a href="manage-pharmacies.html?edit=' + p.id + '" class="small-btn">Edit</a> ' +
            '<button class="small-btn delete-btn" data-id="' + p.id + '">Delete</button>' +
          "</td>" +
        "</tr>";
    });
  }

  recentBody.addEventListener("click", function (e) {
    if (!e.target.classList.contains("delete-btn")) {
      return;
    }
    const id = Number(e.target.dataset.id);
    const pharmacy = pharmacyList.find(function (p) { return p.id === id; });

    if (pharmacy && confirm('Delete "' + pharmacy.name + '"?')) {
      pharmacyList = pharmacyList.filter(function (p) { return p.id !== id; });
      saveList(PHARMACY_KEY, pharmacyList);
      show();
    }
  });

  show();
}

/* ---------- manage pharmacies ---------- */
function setupPharmacies() {
  const form = document.getElementById("pharmacy-form");
  if (!form) {
    return;
  }

  const body = document.getElementById("pharmacy-body");
  const title = document.getElementById("pharmacy-form-title");
  const saveBtn = document.getElementById("pharmacy-save");
  const cancelBtn = document.getElementById("pharmacy-cancel");
  let editingId = null; // null means we are adding a new pharmacy

  function show() {
    body.innerHTML = "";

    if (pharmacyList.length === 0) {
      body.innerHTML = '<tr><td colspan="6">No pharmacies yet.</td></tr>';
      return;
    }

    pharmacyList.forEach(function (p) {
      body.innerHTML +=
        "<tr>" +
          "<td>" + clean(p.name) + "</td>" +
          "<td>" + clean(p.city) + "</td>" +
          "<td>" + clean(p.area) + "</td>" +
          "<td>" + clean(p.phone) + "</td>" +
          "<td>" + statusLabel(p.status) + "</td>" +
          "<td>" +
            '<button class="small-btn edit-btn" data-id="' + p.id + '">Edit</button> ' +
            '<button class="small-btn delete-btn" data-id="' + p.id + '">Delete</button>' +
          "</td>" +
        "</tr>";
    });
  }

  function resetForm() {
    form.reset();
    editingId = null;
    title.textContent = "Add Pharmacy";
    saveBtn.textContent = "Add Pharmacy";
    cancelBtn.style.display = "none";
  }

  function startEdit(id) {
    const p = pharmacyList.find(function (item) { return item.id === id; });
    if (!p) {
      return;
    }

    document.getElementById("name").value = p.name;
    document.getElementById("city").value = p.city;
    document.getElementById("area").value = p.area;
    document.getElementById("phone").value = p.phone;
    document.getElementById("hours").value = p.hours;
    document.getElementById("status").value = p.status;

    editingId = id;
    title.textContent = "Edit Pharmacy";
    saveBtn.textContent = "Save Changes";
    cancelBtn.style.display = "inline-block";
    title.scrollIntoView({ behavior: "smooth" });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const data = {
      name: document.getElementById("name").value.trim(),
      city: document.getElementById("city").value,
      area: document.getElementById("area").value.trim(),
      phone: document.getElementById("phone").value.trim(),
      hours: document.getElementById("hours").value.trim(),
      status: document.getElementById("status").value
    };

    if (editingId === null) {
      data.id = nextId(pharmacyList);
      pharmacyList.push(data);
    } else {
      data.id = editingId;
      const index = pharmacyList.findIndex(function (p) { return p.id === editingId; });
      pharmacyList[index] = data;
    }

    saveList(PHARMACY_KEY, pharmacyList);
    show();
    resetForm();
  });

  body.addEventListener("click", function (e) {
    const id = Number(e.target.dataset.id);

    if (e.target.classList.contains("edit-btn")) {
      startEdit(id);
    }

    if (e.target.classList.contains("delete-btn")) {
      const pharmacy = pharmacyList.find(function (p) { return p.id === id; });
      if (pharmacy && confirm('Delete "' + pharmacy.name + '"?')) {
        pharmacyList = pharmacyList.filter(function (p) { return p.id !== id; });
        saveList(PHARMACY_KEY, pharmacyList);
        if (editingId === id) {
          resetForm();
        }
        show();
      }
    }
  });

  cancelBtn.addEventListener("click", resetForm);

  show();

  // coming from the dashboard: manage-pharmacies.html?edit=3
  const editParam = new URLSearchParams(window.location.search).get("edit");
  if (editParam) {
    startEdit(Number(editParam));
  }
}

/* ---------- manage users ---------- */
function setupUsers() {
  const form = document.getElementById("user-form");
  if (!form) {
    return;
  }

  const body = document.getElementById("user-body");
  const title = document.getElementById("user-form-title");
  const saveBtn = document.getElementById("user-save");
  const cancelBtn = document.getElementById("user-cancel");
  let editingId = null;

  function show() {
    body.innerHTML = "";

    if (userList.length === 0) {
      body.innerHTML = '<tr><td colspan="5">No users yet.</td></tr>';
      return;
    }

    userList.forEach(function (u) {
      body.innerHTML +=
        "<tr>" +
          "<td>" + clean(u.name) + "</td>" +
          "<td>" + clean(u.email) + "</td>" +
          "<td>" + clean(u.role) + "</td>" +
          "<td>" + statusLabel(u.status) + "</td>" +
          "<td>" +
            '<button class="small-btn edit-btn" data-id="' + u.id + '">Edit</button> ' +
            '<button class="small-btn delete-btn" data-id="' + u.id + '">Delete</button>' +
          "</td>" +
        "</tr>";
    });
  }

  function resetForm() {
    form.reset();
    editingId = null;
    title.textContent = "Add User";
    saveBtn.textContent = "Add User";
    cancelBtn.style.display = "none";
  }

  function startEdit(id) {
    const u = userList.find(function (item) { return item.id === id; });
    if (!u) {
      return;
    }

    document.getElementById("fullname").value = u.name;
    document.getElementById("email").value = u.email;
    document.getElementById("role").value = u.role;
    document.getElementById("status").value = u.status;

    editingId = id;
    title.textContent = "Edit User";
    saveBtn.textContent = "Save Changes";
    cancelBtn.style.display = "inline-block";
    title.scrollIntoView({ behavior: "smooth" });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const data = {
      name: document.getElementById("fullname").value.trim(),
      email: document.getElementById("email").value.trim(),
      role: document.getElementById("role").value,
      status: document.getElementById("status").value
    };

    // two users cannot have the same email
    const sameEmail = userList.some(function (u) {
      return u.email.toLowerCase() === data.email.toLowerCase() && u.id !== editingId;
    });
    if (sameEmail) {
      alert("A user with this email already exists.");
      return;
    }

    if (editingId === null) {
      data.id = nextId(userList);
      userList.push(data);
    } else {
      data.id = editingId;
      const index = userList.findIndex(function (u) { return u.id === editingId; });
      userList[index] = data;
    }

    saveList(USER_KEY, userList);
    show();
    resetForm();
  });

  body.addEventListener("click", function (e) {
    const id = Number(e.target.dataset.id);

    if (e.target.classList.contains("edit-btn")) {
      startEdit(id);
    }

    if (e.target.classList.contains("delete-btn")) {
      const user = userList.find(function (u) { return u.id === id; });
      if (user && confirm('Delete "' + user.name + '"?')) {
        userList = userList.filter(function (u) { return u.id !== id; });
        saveList(USER_KEY, userList);
        if (editingId === id) {
          resetForm();
        }
        show();
      }
    }
  });

  cancelBtn.addEventListener("click", resetForm);

  show();
}

setupDashboard();
setupPharmacies();
setupUsers();