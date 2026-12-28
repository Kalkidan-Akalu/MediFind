

const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", function() {
    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";  }
});
backToTop.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// Get popup elements
const medicineModal = document.getElementById("medicineModal");
const closeModal = document.getElementById("closeModal");

// Select all medicine cards
const medicineCards = document.querySelectorAll(".med");

// When a medicine card is clicked
medicineCards.forEach(function(card) {

    card.addEventListener("click", function(event) {

        event.preventDefault();

        // Get information from the clicked card
        const name = card.querySelector("h3").textContent;
        const type = card.querySelector(".med-type").textContent;
        const description = card.querySelector("p").textContent;
        const price = card.querySelector("strong").textContent;

        // Get category
        const category = card.closest(".cat-section")
                             .querySelector("h2").textContent;

        // Get prescription information
        const prescription = card.querySelector(".rx");

        // Get medicine image or emoji
        const thumbnail = card.querySelector(".med-thumb");

        // Display information
        document.getElementById("modalName").textContent = name;
        document.getElementById("modalType").textContent = type;
        document.getElementById("modalDescription").textContent = description;
        document.getElementById("modalPrice").textContent = price;
        document.getElementById("modalCategory").textContent = category;

        // Prescription information
        document.getElementById("modalPrescription").textContent =
            prescription ? "Prescription required" : "No prescription label listed";

        // Display image or emoji
        document.getElementById("modalImage").innerHTML = "";
        const image = thumbnail.querySelector("img");

        if (image) {
            document.getElementById("modalImage").appendChild(
                image.cloneNode(true)
            );
        } else {
            document.getElementById("modalImage").textContent =
                thumbnail.textContent;
        }

        // Show popup
        medicineModal.style.display = "flex";

    });

});

// Close popup with close button
closeModal.addEventListener("click", function() {
    medicineModal.style.display = "none";
});

// Close when clicking outside popup
medicineModal.addEventListener("click", function(event) {
    if (event.target === medicineModal) {
        medicineModal.style.display = "none";
    }
});

// Close with Escape key
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        medicineModal.style.display = "none";
    }
});

