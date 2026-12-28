
const medicines = [
    {
        id: "paracetamol",
        name: "Paracetamol",
        strength: "500mg",
        category: "Pain Relief",
        image: "../images/paracetamol.jpg",
        price: "15 ETB",
        description: "Paracetamol is a medicine commonly used to relieve pain and reduce fever.",
        uses: "Commonly used for headaches, toothaches, and fever.",
        form: "Tablet",
        pharmacies: [
            { name: "MedPlus Pharmacy", location: "Bole", price: "15 ETB", availability: "Available" },
            { name: "HealthCare Pharmacy", location: "Megenagna", price: "17 ETB", availability: "Available" }
        ]
    },

    {
        id: "ibuprofen",
        name: "Ibuprofen",
        strength: "400mg",
        category: "Pain Relief",
        image: "../images/ibuprofen.png",
        price: "20 ETB",
        description: "Ibuprofen is a non-steroidal anti-inflammatory medicine.",
        uses: "Used to relieve pain, inflammation, and fever.",
        form: "Tablet",
        pharmacies: [
            { name: "LifeCare Pharmacy", location: "Piassa", price: "20 ETB", availability: "Available" },
            { name: "MedPlus Pharmacy", location: "Bole", price: "22 ETB", availability: "Available" }
        ]
    },

    {
        id: "vitamin-c",
        name: "Vitamin C",
        strength: "1000mg",
        category: "Vitamins",
        image: "../images/vitamin-c.png",
        price: "30 ETB",
        description: "Vitamin C is a vitamin that supports normal body functions.",
        uses: "Helps support normal immune system function.",
        form: "Tablet",
        pharmacies: [
            { name: "HealthCare Pharmacy", location: "Megenagna", price: "30 ETB", availability: "Available" },
            { name: "LifeCare Pharmacy", location: "Piassa", price: "32 ETB", availability: "Available" }
        ]
    },

    {
        id: "amoxicillin",
        name: "Amoxicillin",
        strength: "500mg",
        category: "Antibiotics",
        image: "../images/amoxicillin.png",
        price: "40 ETB",
        description: "Amoxicillin is a prescription antibiotic used to treat certain bacterial infections.",
        uses: "Treats certain infections caused by bacteria when prescribed by a healthcare professional.",
        form: "Capsule",
        pharmacies: [
            { name: "MedPlus Pharmacy", location: "Bole", price: "40 ETB", availability: "Available" },
            { name: "LifeCare Pharmacy", location: "Piassa", price: "42 ETB", availability: "Available" }
        ]
    }
];


// Get the medicine ID from the URL
const params = new URLSearchParams(window.location.search);

const medicineId = params.get("id");

// Find the selected medicine
const medicine = medicines.find(item => item.id === medicineId);

// Display medicine information
if (medicine) {

    document.getElementById("medicine-image").src =
        medicine.image;

    document.getElementById("medicine-name").textContent =
        medicine.name;

    document.getElementById("medicine-strength").textContent =
        medicine.strength;

    document.getElementById("medicine-category").textContent =
        medicine.category;

    document.getElementById("medicine-price").textContent =
        medicine.price;

    document.getElementById("medicine-description").textContent =
        medicine.description;

    document.getElementById("medicine-uses").textContent =
        medicine.uses;

    document.getElementById("medicine-form").textContent =
        "Form: " + medicine.form;

    // Display pharmacy information
    const pharmacyList = document.getElementById("pharmacy-list");

    medicine.pharmacies.forEach(pharmacy => {

        const card = document.createElement("div");

        card.className = "pharmacy-card";

        const name = document.createElement("h3");
        name.textContent = pharmacy.name;

        const location = document.createElement("p");
        location.textContent = "Location: " + pharmacy.location;

        const price = document.createElement("p");
        price.textContent = "Price: " + pharmacy.price;

        const availability = document.createElement("p");
        availability.textContent = "Status: " + pharmacy.availability;

        card.append(name, location, price, availability);

        pharmacyList.appendChild(card);
    });

} else {

    document.querySelector(".details-container").textContent =
        "Medicine not found. Please return to the Medicines page.";
}
