// MediFind sample data

const medicines = [
  { id: 1, name: "Paracetamol 500mg", category: "Pain relief", image: "paracetamol1.png", description: "Used to relieve pain and reduce fever." },
  { id: 2, name: "Ibuprofen 400mg", category: "Pain relief", image: "ibuprofen.png", description: "Used for pain, swelling, and fever." },
  { id: 3, name: "Vitamin C 1000mg", category: "Vitamin", image: "vitamin-c.png", description: "A supplement that supports the immune system." },
  { id: 4, name: "Amoxicillin 500mg", category: "Antibiotic", image: "amoxicillin.png", description: "An antibiotic for bacterial infections." },
  { id: 5, name: "Metformin 500mg", category: "Diabetes", image: "metformin.png", description: "Used to control blood sugar in type 2 diabetes." },
  { id: 6, name: "Amlodipine 5mg", category: "Blood pressure", image: "amlodipine.png", description: "Used to treat high blood pressure." },
  { id: 7, name: "Cetirizine 10mg", category: "Allergy", image: "cetirizine.png", description: "Relieves allergy symptoms like sneezing and itching." },
  { id: 8, name: "Hydrocortisone Cream", category: "Skin care", image: "hydrocortisone.png", description: "Used for skin irritation and itching." },
  { id: 9, name: "Cough Syrup", category: "Cough and cold", image: "cough-syrup.png", description: "Helps relieve cough." },
  { id: 10, name: "Oral Rehydration Salts", category: "Other", image: "oral-rehydration.png", description: "Replaces fluids and salts lost through diarrhea." }
];

const pharmacies = [
  { id: 1, name: "MedPlus Pharmacy", city: "Addis Ababa", area: "Bole", phone: "+251 911 234567", hours: "8:00 AM - 10:00 PM" },
  { id: 2, name: "HealthCare Pharmacy", city: "Addis Ababa", area: "Megenagna", phone: "+251 911 765432", hours: "8:00 AM - 11:00 PM" },
  { id: 3, name: "LifeCare Pharmacy", city: "Adama", area: "Piassa", phone: "+251 911 987654", hours: "8:00 AM - 9:00 PM" },
  { id: 4, name: "CityMed Pharmacy", city: "Addis Ababa", area: "Mexico Square", phone: "+251 911 345678", hours: "8:00 AM - 10:00 PM" },
  { id: 5, name: "WellCare Pharmacy", city: "Addis Ababa", area: "CMC", phone: "+251 911 456789", hours: "8:00 AM - 9:00 PM" },
  { id: 6, name: "MediPlus Pharmacy", city: "Bahir Dar", area: "Kebele 14", phone: "+251 911 567890", hours: "8:00 AM - 9:00 PM" },
  { id: 7, name: "HealthPlus Pharmacy", city: "Bahir Dar", area: "Papyrus Road", phone: "+251 911 678901", hours: "7:30 AM - 10:00 PM" },
  { id: 8, name: "LifePlus Pharmacy", city: "Adama", area: "Main Road", phone: "+251 911 789012", hours: "8:00 AM - 9:00 PM" },
  { id: 9, name: "CareFirst Pharmacy", city: "Adama", area: "Bus Station Area", phone: "+251 911 890123", hours: "8:00 AM - 10:00 PM" }
];

// which pharmacy sells which medicine, at what price
const listings = [
  { medicineId: 1, pharmacyId: 1, price: 15, inStock: true },
  { medicineId: 1, pharmacyId: 2, price: 17, inStock: true },
  { medicineId: 1, pharmacyId: 3, price: 16, inStock: false },
  { medicineId: 2, pharmacyId: 1, price: 20, inStock: true },
  { medicineId: 2, pharmacyId: 2, price: 22, inStock: true },
  { medicineId: 3, pharmacyId: 1, price: 30, inStock: true },
  { medicineId: 3, pharmacyId: 3, price: 28, inStock: true },
  { medicineId: 4, pharmacyId: 2, price: 40, inStock: false },
  { medicineId: 4, pharmacyId: 3, price: 45, inStock: true },
  { medicineId: 5, pharmacyId: 1, price: 35, inStock: true },
  { medicineId: 6, pharmacyId: 2, price: 50, inStock: true },
  { medicineId: 7, pharmacyId: 3, price: 25, inStock: true },
  { medicineId: 8, pharmacyId: 1, price: 60, inStock: true },
  { medicineId: 9, pharmacyId: 2, price: 55, inStock: true },
  { medicineId: 10, pharmacyId: 3, price: 10, inStock: true }
];

// demo accounts (same ones login.js checks)
const users = [
  { username: "admin@medifind.com", password: "admin123", role: "admin" },
  { username: "medplus@medifind.com", password: "pharmacy123", role: "pharmacy", pharmacyId: 1 }
];