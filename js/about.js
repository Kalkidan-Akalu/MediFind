document.addEventListener("DOMContentLoaded", function () {
  const faqItems = document.querySelectorAll(".about-faq details");

  faqItems.forEach((item) => {
    item.addEventListener("toggle", function () {
      if (this.open) {
        faqItems.forEach((other) => {
          if (other !== this) {
            other.removeAttribute("open");
          }
        });
      }
    });
  });
});
