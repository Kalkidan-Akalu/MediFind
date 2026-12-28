const PROFILE_STORAGE_KEY = "medifind_profile";

const profileForm = document.querySelector(".dash-form");
const savedNotice = document.getElementById("profile-saved");

if (profileForm) {
  const savedProfile = JSON.parse(localStorage.getItem(PROFILE_STORAGE_KEY) || "null");
  if (savedProfile) {
    Object.keys(savedProfile).forEach((id) => {
      const field = document.getElementById(id);
      if (field) field.value = savedProfile[id];
    });
  }

  profileForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const profileData = {};
    profileForm.querySelectorAll("input, select, textarea").forEach((field) => {
      if (field.id) profileData[field.id] = field.value;
    });

    localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profileData));

    if (savedNotice) {
      savedNotice.style.display = "block";
      savedNotice.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    alert("Pharmacy profile saved.");
  });
}