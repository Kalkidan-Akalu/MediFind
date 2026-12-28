const ADMIN_PHARMACIES_KEY = "medifind_admin_pharmacies";
const ADMIN_USERS_KEY = "medifind_admin_users";
const MEDICINES_STORAGE_KEY = "medifind_medicines";
const EDIT_PHARMACY_TARGET_KEY = "medifind_edit_pharmacy";

function safeParse(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (err) {
    return fallback;
  }
}

function animateCount(el, target) {
  const end = Number(target);
  if (Number.isNaN(end)) return;

  const duration = 500;
  const startTime = performance.now();

  function step(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * end);
    if (progress < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

function syncAdminStats() {
  const statCards = document.querySelectorAll(".grid .stat-card h2");
  if (statCards.length < 4) return;

  const storedPharmacies = safeParse(ADMIN_PHARMACIES_KEY, null);
  const storedUsers = safeParse(ADMIN_USERS_KEY, null);
  const storedMeds = safeParse(MEDICINES_STORAGE_KEY, null);

  const baseline = {
    pharmacies: Number(statCards[0].textContent) || 25,
    medicines: Number(statCards[1].textContent) || 120,
    customers: Number(statCards[2].textContent) || 340,
    weekly: Number(statCards[3].textContent) || 5
  };

  const pharmacyCount = Array.isArray(storedPharmacies) && storedPharmacies.length
    ? storedPharmacies.length
    : baseline.pharmacies;

  const medicineCount = Array.isArray(storedMeds) && storedMeds.length
    ? storedMeds.length
    : baseline.medicines;

  const customerCount = Array.isArray(storedUsers) && storedUsers.length
    ? storedUsers.length
    : baseline.customers;

  animateCount(statCards[0], pharmacyCount);
  animateCount(statCards[1], medicineCount);
  animateCount(statCards[2], customerCount);
  animateCount(statCards[3], baseline.weekly);
}

function renderStoredPharmacies() {
  const tbody = document.querySelector(".dash-box table tbody");
  const stored = safeParse(ADMIN_PHARMACIES_KEY, null);
  if (!tbody || !Array.isArray(stored) || stored.length === 0) return;

  const existingNames = new Set(
    Array.from(tbody.querySelectorAll("tr")).map((tr) =>
      tr.children[0] ? tr.children[0].textContent.trim().toLowerCase() : ""
    )
  );

  stored.slice(-3).reverse().forEach((pharmacy) => {
    if (!pharmacy || !pharmacy.name) return;
    if (existingNames.has(pharmacy.name.toLowerCase())) return;

    const isActive = (pharmacy.status || "active").toLowerCase() === "active";
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${pharmacy.name}</td>
      <td>${pharmacy.city || "Addis Ababa"}</td>
      <td><span class="status ${isActive ? "active-status" : "inactive-status"}">${isActive ? "Active" : "Inactive"}</span></td>
      <td><a href="manage-pharmacies.html" class="small-btn">Edit</a></td>
    `;
    tbody.prepend(row);
  });
}

function wireTableActions() {
  const tbody = document.querySelector(".dash-box table tbody");
  if (!tbody) return;

  tbody.addEventListener("click", (event) => {
    const editLink = event.target.closest("a.small-btn");
    if (!editLink) return;

    const row = editLink.closest("tr");
    const pharmacyName = row && row.children[0] ? row.children[0].textContent.trim() : "";
    if (pharmacyName) {
      localStorage.setItem(EDIT_PHARMACY_TARGET_KEY, pharmacyName);
    }
  });
}

function wireCardHoverZoom() {
  const cards = document.querySelectorAll(".stat-card");
  cards.forEach((card) => {
    card.style.transition = "transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease";
    card.style.cursor = "pointer";

    const zoomIn = () => {
      card.style.transform = "translateY(-4px) scale(1.03)";
      card.style.boxShadow = "0 12px 24px rgba(6, 70, 83, 0.14)";
      card.style.borderColor = "#168f96";
    };

    const reset = () => {
      card.style.transform = "";
      card.style.boxShadow = "";
      card.style.borderColor = "";
    };

    card.addEventListener("mouseenter", zoomIn);
    card.addEventListener("mouseleave", reset);
    card.addEventListener("touchstart", zoomIn, { passive: true });
    card.addEventListener("touchend", reset);
    card.addEventListener("touchcancel", reset);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  syncAdminStats();
  renderStoredPharmacies();
  wireTableActions();
  wireCardHoverZoom();
});