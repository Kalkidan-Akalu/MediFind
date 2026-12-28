const MEDICINES_STORAGE_KEY = "medifind_medicines";
const PROFILE_STORAGE_KEY = "medifind_profile";

document.addEventListener("DOMContentLoaded", () => {
  // Profile name in header (if saved)
  const savedProfile = JSON.parse(localStorage.getItem(PROFILE_STORAGE_KEY) || "null");
  const headerPharmacy = document.querySelector(".header p");
  if (savedProfile && savedProfile["pharmacy-name"] && headerPharmacy) {
    headerPharmacy.textContent = `🏥 ${savedProfile["pharmacy-name"]} ⌄`;
  }

  // Default rows from HTML so counts stay accurate even before localStorage has custom items
  const defaultRows = Array.from(document.querySelectorAll(".medicines table tr")).slice(1);
  const defaultMeds = defaultRows.map((tr) => {
    const statusText = tr.children[2] ? tr.children[2].textContent.trim().toLowerCase() : "available";
    return {
      name: tr.children[0] ? tr.children[0].textContent.trim() : "",
      price: tr.children[1] ? Number(tr.children[1].textContent.replace(/[^0-9]/g, "")) || 0 : 0,
      status: statusText.includes("out") ? "out-of-stock" : "available"
    };
  });

  const storedRaw = localStorage.getItem(MEDICINES_STORAGE_KEY);
  const savedMeds = storedRaw ? JSON.parse(storedRaw) : null;
  const medsForCounts = Array.isArray(savedMeds) && savedMeds.length > 0 ? savedMeds : defaultMeds;

  // 3. Update Total / Available / Out of Stock cards
  const total = medsForCounts.length;
  const available = medsForCounts.filter((m) => m.status !== "out-of-stock").length;
  const outOfStock = medsForCounts.filter((m) => m.status === "out-of-stock").length;

  const cardNumbers = document.querySelectorAll(".cards .card h2:nth-of-type(2)");
  if (cardNumbers.length === 3) {
    cardNumbers[0].textContent = total;
    cardNumbers[1].textContent = available;
    cardNumbers[2].textContent = outOfStock;
  }

  // Append newly stored medicines into Recent Medicines table
  const recentTable = document.querySelector(".medicines table");
  if (recentTable && Array.isArray(savedMeds) && savedMeds.length > 0) {
    const existing = new Set(
      Array.from(recentTable.querySelectorAll("tr"))
        .slice(1)
        .map((tr) => (tr.children[0] ? tr.children[0].textContent.trim().toLowerCase() : ""))
    );

    savedMeds.slice(-3).reverse().forEach((med) => {
      if (!med.name || existing.has(med.name.toLowerCase())) return;
      const isOut = med.status === "out-of-stock";
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${med.name}</td>
        <td>ETB ${Number(med.price) || 0}</td>
        <td class="${isOut ? "inactive-status" : "available"}">${isOut ? "Out of stock" : "Available"}</td>
        <td><button type="button" class="edit-med-btn">Edit</button></td>
      `;
      recentTable.appendChild(row);
    });
  }

  // 1. Make every Edit button in Recent Medicines navigate to manage-medicines.html
  if (recentTable) {
    recentTable.addEventListener("click", (event) => {
      const btn = event.target.closest("button");
      if (!btn) return;
      const row = btn.closest("tr");
      const medName = row && row.children[0] ? row.children[0].textContent.trim() : "";
      if (medName) {
        localStorage.setItem("medifind_edit_target", medName);
      }
      window.location.href = "manage-medicines.html";
    });
  }

  // 3. Hover & touch zoom effect on dashboard cards
  const cards = document.querySelectorAll(".cards .card, .stat-card");
  cards.forEach((card) => {
    card.style.transition = "transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease";
    card.style.cursor = "pointer";

    const zoomIn = () => {
      card.style.transform = "translateY(-5px) scale(1.04)";
      card.style.boxShadow = "0 12px 24px rgba(6, 70, 83, 0.16)";
      card.style.borderColor = "#168f96";
    };

    const resetZoom = () => {
      card.style.transform = "";
      card.style.boxShadow = "";
      card.style.borderColor = "";
    };

    card.addEventListener("mouseenter", zoomIn);
    card.addEventListener("mouseleave", resetZoom);
    card.addEventListener("touchstart", zoomIn, { passive: true });
    card.addEventListener("touchend", resetZoom);
    card.addEventListener("touchcancel", resetZoom);
  });
});