// pharmacies.js - shows the pharmacies from data.js and filters them

const grid = document.getElementById("pharmacy-grid");
const countText = document.getElementById("result-count");
const noResults = document.getElementById("no-pharmacies");
const cityInput = document.getElementById("city");
const searchInput = document.getElementById("area");
const searchForm = document.getElementById("pharmacy-search");

// makes typed text safe to put inside the page
function cleanText(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// uses the admin's list if it exists in this browser, otherwise data.js
function getPharmacies() {
  const saved = localStorage.getItem("medifind_admin_pharmacies");
  if (saved) {
    return JSON.parse(saved);
  }
  return pharmacies;
}

// how many medicines this pharmacy has in stock
function countInStock(pharmacyId) {
  return listings.filter(function (item) {
    return item.pharmacyId === pharmacyId && item.inStock;
  }).length;
}

function showPharmacies() {
  const city = cityInput.value;
  const text = searchInput.value.trim().toLowerCase();

  const matches = getPharmacies().filter(function (p) {
    const isActive = p.status !== "Inactive";
    const cityOk = city === "" || p.city === city;
    const textOk = p.area.toLowerCase().includes(text) || p.name.toLowerCase().includes(text);
    return isActive && cityOk && textOk;
  });

  grid.innerHTML = "";

  if (matches.length === 0) {
    countText.textContent = "";
    noResults.hidden = false;
    return;
  }

  noResults.hidden = true;
  countText.textContent = "Showing " + matches.length + (matches.length === 1 ? " pharmacy" : " pharmacies");

  matches.forEach(function (p) {
    const stock = countInStock(p.id);
    const stockText = stock === 0 ? "No medicines listed yet" : stock + " medicines in stock";
    const mapLink = "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent(p.name + " " + p.area + " " + p.city);

    grid.innerHTML +=
      '<article class="pharmacy-item">' +
        '<div class="pharmacy-top">' +
          '<div class="pharmacy-logo">' + cleanText(p.name.charAt(0)) + "</div>" +
          "<div>" +
            "<h3>" + cleanText(p.name) + "</h3>" +
            '<span class="city-tag">' + cleanText(p.city) + "</span>" +
          "</div>" +
        "</div>" +
        '<p><span aria-hidden="true">📍</span> ' + cleanText(p.area) + ", " + cleanText(p.city) + "</p>" +
        '<p><span aria-hidden="true">📞</span> ' + cleanText(p.phone) + "</p>" +
        '<p><span aria-hidden="true">🕒</span> ' + cleanText(p.hours) + "</p>" +
        '<p class="stock-line">' + stockText + "</p>" +
        '<div class="pharmacy-buttons">' +
          '<a href="pharmacy-details.html?id=' + p.id + '" class="btn">View Details</a>' +
          '<a href="' + mapLink + '" target="_blank" rel="noopener" class="btn btn-outline">Directions</a>' +
        "</div>" +
      "</article>";
  });
}

// filter while typing, and when the city changes
searchInput.addEventListener("input", showPharmacies);
cityInput.addEventListener("change", showPharmacies);

searchForm.addEventListener("submit", function (e) {
  e.preventDefault();
  showPharmacies();
});

// pharmacies.html?city=Adama selects that city at the start
const cityFromAddress = new URLSearchParams(window.location.search).get("city");
if (cityFromAddress) {
  cityInput.value = cityFromAddress;
}

showPharmacies();