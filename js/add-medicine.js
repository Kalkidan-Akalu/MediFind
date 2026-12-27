const MEDICINES_STORAGE_KEY = "medifind_medicines";

const addMedicineForm = document.querySelector(".dash-form");
const nameInput = document.getElementById("medicine-name");
const categorySelect = document.getElementById("category");
const priceInput = document.getElementById("price");
const availabilitySelect = document.getElementById("availability");
const descriptionInput = document.getElementById("description");

function loadMedicines() {
  const saved = localStorage.getItem(MEDICINES_STORAGE_KEY);
  return saved ? JSON.parse(saved) : [];
}

function saveMedicines(medicines) {
  localStorage.setItem(MEDICINES_STORAGE_KEY, JSON.stringify(medicines));
}

if (addMedicineForm && nameInput && priceInput) {
  addMedicineForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = nameInput.value.trim();
    const category = categorySelect ? categorySelect.value : "Other";
    const price = Number(priceInput.value);
    const availability = availabilitySelect ? availabilitySelect.value : "available";
    const description = descriptionInput ? descriptionInput.value.trim() : "";

    if (!name || Number.isNaN(price) || price < 0) {
      alert("Please enter a valid medicine name and price.");
      return;
    }

    const medicines = loadMedicines();
    medicines.push({
      id: Date.now(),
      name,
      category,
      price,
      status: availability,
      description
    });

    saveMedicines(medicines);

    alert(`${name} has been added to your pharmacy listings.`);
    addMedicineForm.reset();
    window.location.href = "manage-medicines.html";
  });
}