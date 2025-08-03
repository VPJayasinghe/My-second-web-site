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

// Preloader
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  preloader.style.opacity = "0";
  setTimeout(() => preloader.style.display = "none", 600);
});

// Gallery Filtering
const filterButtons = document.querySelectorAll('.gallery-filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    // Remove active class from all buttons
    filterButtons.forEach(btn => btn.classList.remove('active'));
    
    // Add active class to clicked button
    button.classList.add('active');
    
    const filter = button.getAttribute('data-filter');
    
    galleryItems.forEach(item => {
      if (filter === 'all' || item.getAttribute('data-category') === filter) {
        item.style.display = 'block';
      } else {
        item.style.display = 'none';
      }
    });
  });
});
