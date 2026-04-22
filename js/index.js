// Create particles
const particlesContainer = document.getElementById("particles");
for (let i = 0; i < 50; i++) {
  const particle = document.createElement("div");
  particle.className = "particle";
  particle.style.left = Math.random() * 100 + "%";
  particle.style.animationDelay = Math.random() * 20 + "s";
  particle.style.animationDuration = Math.random() * 10 + 15 + "s";
  particlesContainer.appendChild(particle);
}

// // Smooth scrolling
// // ^= ini simbol penting yang mana mengartikan 'diawali'
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// Scroll Animation for Language Section
const observerOptions = {
  threshold: 0.2, //20% sebelum element kelihatan full
  rootMargin: "0px 0px -100px 0px",
};

// intersectionObserves itu bilang pada browser bahwa "Hei browser, tolong awasi elemen yang nanti aku kasih."
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    // inIntersecting = 👉 kalau elemen masuk area layar.
    // Kalau true → lakukan sesuatu.
    if (entry.isIntersecting) {
      entry.target.classList.add("animate");
    }
  });
}, observerOptions);

// Observe language section elements
window.addEventListener("DOMContentLoaded", () => {
  const languageTitle = document.querySelector(".language-section h2");
  const languageItems = document.querySelectorAll(".language-item");
  const description = document.querySelector(".description");
  // observe itu dipakai untuk memdaftarkan ke element intersectionobserve
  if (languageTitle) observer.observe(languageTitle);
  languageItems.forEach((item) => observer.observe(item));
  if (description) observer.observe(description);

  // Create Galaxy Effect
  createGalaxy();
});