const MEDICINES_STORAGE_KEY = "medifind_medicines";
const PROFILE_STORAGE_KEY = "medifind_profile";

const savedProfile = JSON.parse(localStorage.getItem(PROFILE_STORAGE_KEY) || "null");
const headerPharmacy = document.querySelector(".header p");
if (savedProfile && savedProfile["pharmacy-name"] && headerPharmacy) {
  headerPharmacy.textContent = `🏥 ${savedProfile["pharmacy-name"]} ⌄`;
}

const savedMeds = JSON.parse(localStorage.getItem(MEDICINES_STORAGE_KEY) || "null");
if (Array.isArray(savedMeds) && savedMeds.length > 0) {
  const total = savedMeds.length;
  const available = savedMeds.filter((m) => m.status === "available").length;
  const outOfStock = total - available;

  const cardNumbers = document.querySelectorAll(".cards .card h2:nth-of-type(2)");
  if (cardNumbers.length === 3) {
    cardNumbers[0].textContent = total;
    cardNumbers[1].textContent = available;
    cardNumbers[2].textContent = outOfStock;
  }

  const recentTable = document.querySelector(".medicines table");
  if (recentTable) {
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
        <td><button type="button" onclick="location.href='manage-medicines.html'">Edit</button></td>
      `;
      recentTable.appendChild(row);
    });
  }
}