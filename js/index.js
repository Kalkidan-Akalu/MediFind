document.getElementById("homeSearchForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const medicine = document.getElementById("homeSearch").value.trim();
    const city = document.getElementById("homeCity").value;

    window.location.href =
        "pages/search-results.html?q=" +
        encodeURIComponent(medicine) +
        "&city=" +
        encodeURIComponent(city);
});