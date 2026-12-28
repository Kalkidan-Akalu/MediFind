// MediFind - search results page
// Reads ?q=...&city=... from the URL, shows matching medicines and applies the filters.

(function () {

// ---------- sample data ----------
var PHARMACY_CITY = {
  "MedPlus Pharmacy": "Addis Ababa",
  "HealthCare Pharmacy": "Addis Ababa",
  "LifeCare Pharmacy": "Addis Ababa",
  "CityMed Pharmacy": "Addis Ababa",
  "WellCare Pharmacy": "Addis Ababa",
  "MediPlus Pharmacy": "Bahir Dar",
  "HealthPlus Pharmacy": "Bahir Dar",
  "LifePlus Pharmacy": "Adama",
  "CareFirst Pharmacy": "Adama"
};

// each medicine: name, image (or emoji), and the pharmacies that sell it
var MEDICINES = [
  { name: "Paracetamol 500mg", image: "paracetamol1.png", sellers: [
    ["MedPlus Pharmacy", 100, true, 4.5], ["HealthCare Pharmacy", 150, true, 4.6],
    ["LifeCare Pharmacy", 160, true, 4.4], ["MediPlus Pharmacy", 120, false, 4.2] ] },
  { name: "Ibuprofen 400mg", image: "ibuprofen.png", sellers: [
    ["CityMed Pharmacy", 200, true, 4.3], ["MedPlus Pharmacy", 210, true, 4.5],
    ["LifePlus Pharmacy", 190, true, 4.1] ] },
  { name: "Amoxicillin 500mg", image: "amoxicillin.png", sellers: [
    ["HealthCare Pharmacy", 250, true, 4.4], ["WellCare Pharmacy", 270, true, 4.2],
    ["CareFirst Pharmacy", 240, false, 4.0] ] },
  { name: "Vitamin C 1000mg", image: "vitamin-c.png", sellers: [
    ["LifeCare Pharmacy", 300, true, 4.6], ["HealthPlus Pharmacy", 320, true, 4.3] ] },
  { name: "Aspirin 100mg",  image: "Asprin.png", sellers: [
    ["MedPlus Pharmacy", 150, true, 4.2], ["MediPlus Pharmacy", 160, true, 4.0] ] },
  { name: "Cetirizine 10mg", image: "Cetirizine.png", sellers: [
    ["CityMed Pharmacy", 80, true, 4.4], ["LifePlus Pharmacy", 85, true, 4.1] ] },
  { name: "Omeprazole 20mg",image: "Omeprazole.png", sellers: [
    ["HealthCare Pharmacy", 170, true, 4.3], ["CareFirst Pharmacy", 175, false, 4.2] ] },
  { name: "Cough Syrup 100ml", image: "Cough-syrup.png", sellers: [
    ["WellCare Pharmacy", 140, true, 4.1], ["HealthPlus Pharmacy", 145, true, 4.0] ] },
  { name: "Metformin 500mg", emoji: "🩸", sellers: [
    ["MedPlus Pharmacy", 110, true, 4.5], ["LifeCare Pharmacy", 115, true, 4.3] ] },
  { name: "Hydrocortisone Cream 1%", emoji: "🧴", sellers: [
    ["CityMed Pharmacy", 160, true, 4.2], ["MediPlus Pharmacy", 165, true, 4.1] ] }
];

// ---------- helpers ----------
function getParam(name) {
  var value = new URLSearchParams(window.location.search).get(name);
  return value ? value.trim() : "";
}

// turn the sample data into one flat list: one entry per (medicine, pharmacy)
function buildOffers() {
  var offers = [];
  MEDICINES.forEach(function (m) {
    m.sellers.forEach(function (s) {
      offers.push({
        name: m.name, image: m.image, emoji: m.emoji,
        pharmacy: s[0], city: PHARMACY_CITY[s[0]], price: s[1], inStock: s[2], rating: s[3]
      });
    });
  });
  return offers;
}

// "0 - 20" -> {min:0, max:20}, "61+" -> {min:61, max:Infinity}
function parseRange(text) {
  var nums = text.match(/\d+/g);
  if (!nums) return null;
  if (text.indexOf("+") !== -1) return { min: Number(nums[0]), max: Infinity };
  return { min: Number(nums[0]), max: Number(nums[1]) };
}

// ---------- page ----------
var page = document.querySelector(".results");

if (page) {
  var offers = buildOffers();
  var filters = document.querySelector(".filters");
  var citySelect = filters.querySelector("select");
  var inputs = filters.querySelectorAll('input[type="checkbox"], input[type="radio"]');
  var clearButton = document.getElementById("clearFilters");

  // search words from the URL (home page form or a link)
  var query = getParam("q");
  var urlCity = getParam("city");

  // put the city from the URL into the dropdown
  if (urlCity) {
    for (var i = 0; i < citySelect.options.length; i++) {
      if (citySelect.options[i].text === urlCity) citySelect.selectedIndex = i;
    }
  }

  // read the filters: price checkboxes (value="51-100" or "151+"), availability radios, city
  function readFilters() {
    var priceRanges = [];
    filters.querySelectorAll('input[name="priceRange"]:checked').forEach(function (box) {
      var range = parseRange(box.value);
      if (range) priceRanges.push(range);
    });

    var stockBox = filters.querySelector('input[name="availability"]:checked');

    return {
      priceRanges: priceRanges,
      stock: stockBox ? stockBox.value : "",          // "", "in-stock" or "out-of-stock"
      city: citySelect.value.indexOf("All") === 0 ? "" : citySelect.value
    };
  }

  function matches(offer, f) {
    // search words: every word must appear in the medicine name
    if (query) {
      var words = query.toLowerCase().split(/\s+/);
      var name = offer.name.toLowerCase();
      for (var i = 0; i < words.length; i++) {
        if (name.indexOf(words[i]) === -1) return false;
      }
    }
    if (f.city && offer.city !== f.city) return false;

    // availability: nothing chosen = show everything
    if (f.stock === "in-stock" && !offer.inStock) return false;
    if (f.stock === "out-of-stock" && offer.inStock) return false;

    // price: if no range is ticked, show every price
    if (f.priceRanges.length) {
      var ok = f.priceRanges.some(function (r) {
        return offer.price >= r.min && offer.price <= r.max;
      });
      if (!ok) return false;
    }
    return true;
  }

  function cardHtml(o) {
    var picture = o.image
      ? '<img src="../images/' + o.image + '" alt="' + o.name + '">'
      : '<span style="font-size:48px">' + o.emoji + "</span>";
    var stock = o.inStock
      ? '<span class="available">In Stock</span>'
      : '<span class="available out-of-stock">Out of Stock</span>';
    return (
      '<div class="medicine-card">' +
        '<div class="medicine-image">' + picture + "</div>" +
        '<div class="medicine-info">' +
          "<h3>" + o.name + "</h3>" +
          "<p>" + o.pharmacy + " - " + o.city + "</p>" +
          '<span class="rating">★ ' + o.rating + "</span>" +
        "</div>" +
        '<div class="medicine-price">' +
          "<h3>ETB " + o.price + "</h3>" + stock +
          '<a href="medicine-details.html" class="details-btn">View Details</a>' +
        "</div>" +
      "</div>"
    );
  }

  // heading above the filters (created here so the HTML stays simple)
  var heading = document.querySelector(".search-heading");
  if (!heading) {
    heading = document.createElement("section");
    heading.className = "search-heading";
    heading.innerHTML = '<div class="search-icon">⌕</div><div><h2></h2><p></p></div>';
    document.querySelector(".content").before(heading);
  }

  function render() {
    var f = readFilters();
    var found = offers.filter(function (o) { return matches(o, f); });

    // cheapest first, so prices are easy to compare
    found.sort(function (a, b) { return a.price - b.price; });

    heading.querySelector("h2").textContent = query
      ? 'Search Results for "' + query + '"'
      : "All Medicines";
    heading.querySelector("p").textContent =
      "Found " + found.length + (found.length === 1 ? " result" : " results");

    if (found.length === 0) {
      page.innerHTML =
        '<div class="medicine-card"><div class="medicine-info">' +
        "<h3>No medicines found</h3>" +
        "<p>Try another name, a different city or fewer filters.</p>" +
        "</div></div>";
    } else {
      page.innerHTML = found.map(cardHtml).join("");
    }
  }

  // re-run the search whenever a filter changes
  inputs.forEach(function (box) { box.addEventListener("change", render); });
  citySelect.addEventListener("change", render);

  // "Clear Filters" button
  if (clearButton) {
    clearButton.addEventListener("click", function () {
      inputs.forEach(function (box) { box.checked = false; });
      citySelect.selectedIndex = 0;
      render();
    });
  }

  render();
}

})();