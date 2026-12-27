document.addEventListener("DOMContentLoaded", function () {
  const contactCard = document.querySelector(".contact-form-card");
  if (!contactCard) return;

  const contactForm = contactCard.querySelector("form");
  if (!contactForm) return;

  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    let isValid = true;
    const fields = contactForm.querySelectorAll("input, select, textarea");

    fields.forEach((field) => {
      if (field.hasAttribute("required") && field.value.trim() === "") {
        isValid = false;
        field.style.borderColor = "red";
      } else {
        field.style.borderColor = "#cbd5e1";
      }
    });

    if (!isValid) {
      alert("Please fill in all required fields.");
      return;
    }

    alert("Thank you! Your message has been sent to the MediFind team.");
    contactForm.reset();
  });
});
