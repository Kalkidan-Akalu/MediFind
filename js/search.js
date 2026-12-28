// search.js - shows search results using the data in data.js

// read what the visitor searched, e.g. search-results.html?q=para&city=Adama
const params = new URLSearchParams(window.location.search);
const searchText = (params.get("q") || "").trim().toLowerCase();
const searchCity = params.get("city") || "";

const resultsBox = document.querySelector(".results");

// combine each listing with its medicine and pharmacy
let results = listings.map(function (item) {
  const medicine = medicines.find(function (m) { return m.id === item.medicineId; });
  const pharmacy = pharmacies.find(function (p) { return p.id === item.pharmacyId; });
  return { medicine: medicine, pharmacy: pharmacy, price: item.price, inStock: item.inStock };
});

// keep only the results that match the search
results = results.filter(function (r) {
  const nameMatches = r.medicine.name.toLowerCase().includes(searchText);
  const cityMatches = searchCity === "" || r.pharmacy.city === searchCity;
  return nameMatches && cityMatches;
});

// cheapest first
results.sort(function (a, b) { return a.price - b.price; });

// show them
resultsBox.innerHTML = "";

if (results.length === 0) {
  resultsBox.innerHTML =
    '<div class="no-results"><h3>No medicines found</h3>' +
    "<p>Try a different name or city.</p></div>";
} else {
  results.forEach(function (r) {
    const stockClass = r.inStock ? "available" : "unavailable";
    const stockText = r.inStock ? "In Stock" : "Out of Stock";

    resultsBox.innerHTML +=
      '<div class="medicine-card" data-price="' + r.price + '">' +
        '<div class="medicine-image">' +
          '<img src="../images/' + r.medicine.image + '" alt="' + r.medicine.name + '">' +
        "</div>" +
        '<div class="medicine-info">' +
          "<h3>" + r.medicine.name + "</h3>" +
          "<p>" + r.pharmacy.name + ", " + r.pharmacy.area + "</p>" +
        "</div>" +
        '<div class="medicine-price">' +
          "<h3>ETB " + r.price + "</h3>" +
          '<span class="' + stockClass + '">' + stockText + "</span>" +
          '<a href="medicine-details.html?id=' + r.medicine.id + '" class="details-btn">View Details</a>' +
        "</div>" +
      "</div>";
  });
}