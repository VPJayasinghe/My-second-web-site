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

// Contact Form Submission
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  // Show loading state
  const submitBtn = contactForm.querySelector('button[type="submit"]');
  submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span> Sending...';
  submitBtn.disabled = true;
  
  try {
    // Get form data
    const formData = new FormData(contactForm);
    
    // Simulate form submission to Formspree
    // In a real implementation, this would be a fetch request to your backend
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Show success message
    formMessage.textContent = 'Your message has been sent successfully! We will contact you soon.';
    formMessage.classList.remove('d-none');
    formMessage.classList.remove('alert-danger');
    formMessage.classList.add('alert-success');
    
    // Reset form
    contactForm.reset();
  } catch (error) {
    // Show error message
    formMessage.textContent = 'There was an error sending your message. Please try again later.';
    formMessage.classList.remove('d-none');
    formMessage.classList.remove('alert-success');
    formMessage.classList.add('alert-danger');
  } finally {
    // Reset button state
    submitBtn.innerHTML = '<i class="bi bi-send me-2"></i> Send Message';
    submitBtn.disabled = false;
    
    // Hide message after 5 seconds
    setTimeout(() => {
      formMessage.classList.add('d-none');
    }, 5000);
  }
});