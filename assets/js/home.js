// Scroll to Top
const scrollBtn = document.getElementById("scrollToTopBtn");
window.addEventListener("scroll", () => {
  scrollBtn.style.display = window.scrollY > 300 ? "block" : "none";
});
scrollBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Dark Mode Toggle
const toggleBtn = document.getElementById("darkModeToggle");
const icon = document.getElementById("darkIcon");
const body = document.body;

if (localStorage.getItem("darkMode") === "enabled") {
  body.classList.add("dark-mode");
  icon.classList.replace("bi-moon-fill", "bi-sun-fill");
}

toggleBtn.addEventListener("click", () => {
  body.classList.toggle("dark-mode");
  const enabled = body.classList.contains("dark-mode");
  icon.classList.toggle("bi-moon-fill", !enabled);
  icon.classList.toggle("bi-sun-fill", enabled);
  localStorage.setItem("darkMode", enabled ? "enabled" : "disabled");
});

// AOS & Preloader
AOS.init();
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  preloader.style.opacity = "0";
  setTimeout(() => preloader.style.display = "none", 600);
});

// Bootstrap Carousel Progress Animation
const myCarousel = document.getElementById("carouselExampleIndicators");
const carouselIndicators = myCarousel.querySelectorAll(".carousel-indicators button span");
const carousel = new bootstrap.Carousel(myCarousel);
let progressInterval;

function resetIndicators() {
  carouselIndicators.forEach(indicator => {
    indicator.style.width = "0%";
  });
}

function animateActiveIndicator() {
  const activeSpan = myCarousel.querySelector(".carousel-indicators .active span");
  let progress = 0;
  clearInterval(progressInterval);
  resetIndicators();

  progressInterval = setInterval(() => {
    if (progress >= 100) {
      clearInterval(progressInterval);
      carousel.next();
    } else {
      progress += 2;
      activeSpan.style.width = `${progress}%`;
    }
  }, 100);
}

window.addEventListener("load", animateActiveIndicator);
myCarousel.addEventListener("slide.bs.carousel", () => clearInterval(progressInterval));
myCarousel.addEventListener("slid.bs.carousel", animateActiveIndicator);