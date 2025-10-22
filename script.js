// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Form submission handler (replace with your actual form handler)
document.querySelector("form").addEventListener("submit", function (e) {
  e.preventDefault();
  // Add your form submission logic here
  alert("Thank you for your inquiry. We will contact you within 24 hours.");
  this.reset();
});
