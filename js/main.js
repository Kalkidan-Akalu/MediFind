document.addEventListener("DOMContentLoaded", function () {
  // Highlight current page link in navbar
  const currentPage = window.location.pathname.split("/").pop();
  document.querySelectorAll(".nav-links a").forEach((link) => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });

  // Switch "Login" button to "Logout" if user is logged in
  const savedRole = localStorage.getItem("medifind_role");
  const navLoginBtn = document.querySelector('.navbar a[href="login.html"]');

  if (navLoginBtn && savedRole) {
    navLoginBtn.textContent = "Logout";
    navLoginBtn.href = "#";
    navLoginBtn.addEventListener("click", function (e) {
      e.preventDefault();
      localStorage.removeItem("medifind_role");
      alert("You have been logged out.");
      window.location.href = "login.html";
    });
  }
});
// SEARCH RESULTS PAGE FUNCTIONALITY

document.addEventListener("DOMContentLoaded", function () {

    const medicineCards = Array.from(
        document.querySelectorAll(".medicine-card")
    );

    const pagination = document.getElementById("pagination");
    const clearButton = document.getElementById("clearFilters");

    // Only run on the Search Results page
    if (!medicineCards.length || !pagination || !clearButton) {
        return;
    }

    const itemsPerPage = 2;
    let currentPage = 1;
    let filteredCards = [...medicineCards];

    function filterMedicines() {

        const selectedPrices = Array.from(
            document.querySelectorAll('input[name="priceRange"]:checked')
        ).map(input => input.value);

        const selectedAvailability =
            document.querySelector('input[name="availability"]:checked');

        filteredCards = medicineCards.filter(card => {

            const price = Number(card.dataset.price);

            // Price filtering
            const matchesPrice = selectedPrices.length === 0 ||
                selectedPrices.some(range => {

                    if (range === "151+") {
                        return price >= 151;
                    }

                    const [min, max] = range.split("-").map(Number);

                    return price >= min && price <= max;
                });

            // Availability filtering
            const availabilityText =
                card.querySelector(".available").textContent
                    .trim().toLowerCase();

            const matchesAvailability =
                !selectedAvailability ||
                (selectedAvailability.value === "in-stock" &&
                    availabilityText === "in stock") ||
                (selectedAvailability.value === "out-of-stock" &&
                    availabilityText === "out of stock");

            return matchesPrice && matchesAvailability;
        });

        currentPage = 1;
        displayMedicines();
    }

    function displayMedicines() {

        medicineCards.forEach(card => {
            card.style.display = "none";
        });

        const start = (currentPage - 1) * itemsPerPage;
        const end = start + itemsPerPage;

        filteredCards.slice(start, end).forEach(card => {
            card.style.display = "grid";
        });

        displayPagination();
    }

    function displayPagination() {

        const totalPages = Math.ceil(
            filteredCards.length / itemsPerPage
        );

        pagination.innerHTML = "";

        for (let i = 1; i <= totalPages; i++) {

            const link = document.createElement("a");

            link.href = "#";
            link.textContent = i;

            if (i === currentPage) {
                link.classList.add("active");
            }

            link.addEventListener("click", function(event) {
                event.preventDefault();

                currentPage = i;
                displayMedicines();
            });

            pagination.appendChild(link);
        }
    }

    // Price filter
    document.querySelectorAll('input[name="priceRange"]')
        .forEach(input => {
            input.addEventListener("change", filterMedicines);
        });

    // Availability filter
    document.querySelectorAll('input[name="availability"]')
        .forEach(input => {
            input.addEventListener("change", filterMedicines);
        });

    // Clear filters
    clearButton.addEventListener("click", function() {

        document.querySelectorAll(".filters input").forEach(input => {
            input.checked = false;
        });

        document.querySelectorAll(".filters select").forEach(select => {
            select.selectedIndex = 0;
        });

        filterMedicines();
    });

    displayMedicines();

});