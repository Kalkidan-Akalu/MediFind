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
// 2. Interactive "Before vs. After" Comparison Highlight
  const compareCols = document.querySelectorAll(".about .compare-col");

  compareCols.forEach((col) => {
    col.style.cursor = "pointer";
    col.style.transition = "transform 0.25s ease, opacity 0.25s ease";

    col.addEventListener("click", function () {
      compareCols.forEach((other) => {
        if (other === this) {
          other.style.transform = "scale(1.03)";
          other.style.opacity = "1";
        } else {
          other.style.transform = "scale(0.98)";
          other.style.opacity = "0.75";
        }
      });
    });
  });

  // 3. Smooth Scroll Reveal Animation for Value & Audience Cards
  const animatedCards = document.querySelectorAll(".about .value, .about .audience");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  animatedCards.forEach((card, index) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";
    card.style.transition = `opacity 0.5s ease ${index * 0.1}s, transform 0.5s ease ${index * 0.1}s`;
    observer.observe(card);
  });

  // 4. Dynamic Footer Year
  const footerText = document.querySelector(".footer p");
  if (footerText) {
    const currentYear = new Date().getFullYear();
    footerText.innerHTML = `&copy; ${currentYear} MedFind. Prices and availability are for information only.`;
  }

