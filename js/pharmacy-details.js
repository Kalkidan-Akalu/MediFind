const PHARMACIES_DATA = [
  {
    id: "medplus",
    name: "MedPlus Pharmacy",
    area: "Bole",
    city: "Addis Ababa",
    rating: "★ 4.5 (1.2k reviews)",
    phone: "+251 911 234567",
    hoursText: "8:00 AM - 10:00 PM",
    openHour: 8,
    closeHour: 22,
    services: ["24/7 Hotline", "Prescription Review", "Delivery Available"],
    medicines: [
      { name: "Paracetamol 500mg", type: "Tablets", price: 100, inStock: true, rx: false },
      { name: "Ibuprofen 400mg", type: "Tablets", price: 200, inStock: true, rx: false },
      { name: "Amoxicillin 500mg", type: "Capsules", price: 250, inStock: false, rx: true },
      { name: "Cetirizine 10mg", type: "Tablets", price: 80, inStock: true, rx: false }
    ]
  },
  {
    id: "healthcare",
    name: "HealthCare Pharmacy",
    area: "Megenagna",
    city: "Addis Ababa",
    rating: "★ 4.7 (860 reviews)",
    phone: "+251 911 765432",
    hoursText: "7:30 AM - 11:00 PM",
    openHour: 7.5,
    closeHour: 23,
    services: ["Blood Pressure Check", "Insulin Storage", "Insurance Accepted"],
    medicines: [
      { name: "Paracetamol 500mg", type: "Tablets", price: 120, inStock: true, rx: false },
      { name: "Metformin 500mg", type: "Tablets", price: 110, inStock: true, rx: true },
      { name: "Vitamin C 1000mg", type: "Tablets", price: 450, inStock: true, rx: false },
      { name: "Azithromycin 500mg", type: "Tablets", price: 320, inStock: false, rx: true }
    ]
  },
  {
    id: "lifecare",
    name: "LifeCare Pharmacy",
    area: "Piassa",
    city: "Addis Ababa",
    rating: "★ 4.3 (540 reviews)",
    phone: "+251 911 987654",
    hoursText: "8:30 AM - 9:00 PM",
    openHour: 8.5,
    closeHour: 21,
    services: ["Pediatric Care", "First Aid Kits", "Walk-in Consult"],
    medicines: [
      { name: "Paracetamol Syrup 120mg/5ml", type: "Syrup", price: 110, inStock: true, rx: false },
      { name: "Oral Rehydration Salts (ORS)", type: "Sachets", price: 25, inStock: true, rx: false },
      { name: "Amlodipine 5mg", type: "Tablets", price: 130, inStock: true, rx: true },
      { name: "Hydrocortisone Cream 1%", type: "Cream", price: 160, inStock: false, rx: false }
    ]
  }
];

let currentPharmacy = PHARMACIES_DATA[0];
let activeFilter = "all";
let toastTimer;

function showToast(message) {
  const toast = document.getElementById("details-toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function updateOpenBadge(pharmacy) {
  const badge = document.getElementById("open-status");
  if (!badge) return;

  const now = new Date();
  const currentDecimal = now.getHours() + now.getMinutes() / 60;
  const isOpen = currentDecimal >= pharmacy.openHour && currentDecimal < pharmacy.closeHour;

  badge.textContent = isOpen ? "● Open Now" : "● Closed Now";
  badge.className = `open-badge ${isOpen ? "is-open" : "is-closed"}`;
}

function renderSwitcher() {
  const switcher = document.getElementById("pharmacy-switcher");
  if (!switcher) return;

  switcher.innerHTML = "";
  PHARMACIES_DATA.forEach((pharmacy) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `switcher-pill ${pharmacy.id === currentPharmacy.id ? "active" : ""}`;
    btn.textContent = `${pharmacy.name} · ${pharmacy.area}`;
    btn.addEventListener("click", () => selectPharmacy(pharmacy.id));
    switcher.appendChild(btn);
  });
}

function revealMedicineRows() {
  const rows = document.querySelectorAll(".med-row");
  if (!("IntersectionObserver" in window)) {
    rows.forEach((r) => r.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  rows.forEach((row, index) => {
    row.style.transitionDelay = `${index * 55}ms`;
    observer.observe(row);
  });
}

function renderMedicines() {
  const listEl = document.getElementById("medicine-list");
  const summaryEl = document.getElementById("stock-summary");
  const searchInput = document.getElementById("med-search");
  if (!listEl) return;

  const query = (searchInput ? searchInput.value : "").trim().toLowerCase();

  const filtered = currentPharmacy.medicines.filter((med) => {
    const matchesQuery =
      !query ||
      med.name.toLowerCase().includes(query) ||
      med.type.toLowerCase().includes(query);

    if (!matchesQuery) return false;
    if (activeFilter === "in-stock") return med.inStock;
    if (activeFilter === "out-stock") return !med.inStock;
    if (activeFilter === "rx") return med.rx;
    return true;
  });

  if (summaryEl) {
    const availableCount = currentPharmacy.medicines.filter((m) => m.inStock).length;
    summaryEl.textContent = `${filtered.length} shown · ${availableCount} of ${currentPharmacy.medicines.length} in stock`;
  }

  if (filtered.length === 0) {
    listEl.innerHTML = `<p class="muted-note">No medicines match your current filter at ${currentPharmacy.name}.</p>`;
    return;
  }

  listEl.innerHTML = filtered
    .map(
      (med) => `
      <div class="med-row">
        <div>
          <h3>${med.name}</h3>
          <div class="med-meta-line">
            <span class="stock ${med.inStock ? "in-stock" : "out-stock"}">
              ${med.inStock ? "In stock" : "Out of stock"}
            </span>
            <span class="med-type-label">${med.type}</span>
            ${med.rx ? `<span class="rx-pill">Prescription</span>` : ""}
          </div>
        </div>
        <div class="med-actions">
          <span class="med-price">ETB ${med.price}</span>
          <a href="medicine-details.html" class="btn view-med-link" data-med='${JSON.stringify({
            name: med.name,
            type: med.type,
            price: med.price,
            category: currentPharmacy.name
          })}'>View</a>
        </div>
      </div>
    `
    )
    .join("");

  listEl.querySelectorAll(".view-med-link").forEach((link) => {
    link.addEventListener("click", () => {
      try {
        localStorage.setItem("selectedMedicine", link.dataset.med);
      } catch (e) {
        // Ignore storage restrictions
      }
    });
  });

  revealMedicineRows();
}

function selectPharmacy(id) {
  const found = PHARMACIES_DATA.find((p) => p.id === id) || PHARMACIES_DATA[0];
  currentPharmacy = found;

  document.title = `${found.name} - MediFind`;
  document.getElementById("pharmacy-name").textContent = found.name;
  document.getElementById("pharmacy-subtitle").textContent = `${found.area}, ${found.city}`;
  document.getElementById("pharmacy-rating").innerHTML = `<strong>Rating:</strong> ${found.rating}`;
  document.getElementById("pharmacy-address").innerHTML = `<strong>Address:</strong> ${found.area}, ${found.city}`;
  document.getElementById("pharmacy-city").innerHTML = `<strong>City:</strong> ${found.city}`;
  document.getElementById("pharmacy-hours").innerHTML = `<strong>Opening hours:</strong> ${found.hoursText}`;
  document.getElementById("pharmacy-phone").innerHTML = `<strong>Phone:</strong> ${found.phone}`;

  const callLink = document.getElementById("call-link");
  if (callLink) callLink.href = `tel:${found.phone.replace(/\s+/g, "")}`;

  const servicesEl = document.getElementById("pharmacy-services");
  if (servicesEl) {
    servicesEl.innerHTML = found.services
      .map((service) => `<span class="service-tag">${service}</span>`)
      .join("");
  }

  const url = new URL(window.location.href);
  url.searchParams.set("pharmacy", found.id);
  window.history.replaceState({}, "", url);

  updateOpenBadge(found);
  renderSwitcher();
  renderMedicines();
}

document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get("pharmacy");
  selectPharmacy(requestedId || PHARMACIES_DATA[0].id);

  const searchInput = document.getElementById("med-search");
  if (searchInput) {
    searchInput.addEventListener("input", renderMedicines);
  }

  document.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      activeFilter = pill.dataset.filter || "all";
      renderMedicines();
    });
  });

  const copyBtn = document.getElementById("copy-phone-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const phone = currentPharmacy.phone;
      try {
        await navigator.clipboard.writeText(phone);
      } catch (e) {
        // Fallback if clipboard API is blocked on file://
      }
      showToast(`Copied ${phone}`);
    });
  }
});