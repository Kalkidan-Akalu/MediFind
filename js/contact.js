document.addEventListener("DOMContentLoaded", function () {
  const contactCard = document.querySelector(".contact-form-box");
  if (!contactCard) return;
  const contactForm = contactCard.querySelector("form");
  if (!contactForm) return;
  const fields = contactForm.querySelectorAll("input, select, textarea");
    //  Live Character Counter & Inline Status Banner 
  const messageInput = contactForm.querySelector("#message");
  if (messageInput) {
    const counter = document.createElement("small");
    counter.className = "char-counter";
    counter.textContent = "0 / 500 characters";
    messageInput.setAttribute("maxlength", "500");
    messageInput.parentNode.appendChild(counter);
    messageInput.addEventListener("input", function () {
      counter.textContent = `${this.value.length} / 500 characters`;
    });
  }
  const statusBanner = document.createElement("div");
  statusBanner.className = "form-status";
  statusBanner.style.display = "none";
  contactForm.appendChild(statusBanner);
  fields.forEach((field) => {
    field.addEventListener("input", () => field.classList.remove("input-error"));
  });
      contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    let isValid = true;
    fields.forEach((field) => {
      if (field.hasAttribute("required") && field.value.trim() === "") {
        isValid = false;
        field.classList.add("input-error");
      } else {
        field.classList.remove("input-error");
      }
    });
    statusBanner.style.display = "block";

    if (!isValid) {
      statusBanner.className = "form-status error";
      statusBanner.textContent = "Please fill in all required fields correctly.";
      return;
    }
    const userName = contactForm.querySelector("#fullname").value.trim();
    statusBanner.className = "form-status success";
    statusBanner.textContent = `Thank you, ${userName}! Your message has been sent to the MediFind team.`;
    contactForm.reset();
    if (messageInput) {
      contactCard.querySelector(".char-counter").textContent = "0 / 500 characters";
    }
    setTimeout(() => {
      statusBanner.style.display = "none";
    }, 5000);
  });
});

