// ==================== Hero Slider ====================
let currentSlide = 0;
const slides = document.querySelectorAll(".slide");
const sliderDotsContainer = document.querySelector(".slider-dots");

// Create slider dots
slides.forEach((_, index) => {
  const dot = document.createElement("div");
  dot.classList.add("slider-dot");
  if (index === 0) dot.classList.add("active");
  dot.addEventListener("click", () => goToSlide(index));
  sliderDotsContainer.appendChild(dot);
});

const sliderDots = document.querySelectorAll(".slider-dot");

function showSlide(n, direction = "next") {
  const prevSlide = currentSlide;
  currentSlide = (n + slides.length) % slides.length;

  slides.forEach((slide) => {
    slide.classList.remove(
      "active",
      "prev",
      "slide-in-right",
      "slide-in-left",
      "slide-out-right",
      "slide-out-left"
    );
    // Reset animations for slide content
    const content = slide.querySelector(".slide-content");
    if (content) {
      content.style.animation = "none";
      content.offsetHeight; // Trigger reflow
      content.style.animation = null;
    }
  });
  sliderDots.forEach((dot) => dot.classList.remove("active"));

  if (direction === "next") {
    slides[prevSlide].classList.add("slide-out-left");
    slides[currentSlide].classList.add("active", "slide-in-right");
  } else {
    slides[prevSlide].classList.add("slide-out-right");
    slides[currentSlide].classList.add("active", "slide-in-left");
  }

  sliderDots[currentSlide].classList.add("active");
}

function nextSlide() {
  showSlide(currentSlide + 1, "next");
}

function prevSlide() {
  showSlide(currentSlide - 1, "prev");
}

function goToSlide(n) {
  const direction = n > currentSlide ? "next" : "prev";
  showSlide(n, direction);
}

// Auto slide (8 seconds delay for comfortable viewing)
let slideInterval = setInterval(nextSlide, 8000);

// Reset interval on manual navigation
function resetSlideInterval() {
  clearInterval(slideInterval);
  slideInterval = setInterval(nextSlide, 8000);
}

document.querySelector(".slider-nav.next").addEventListener("click", () => {
  nextSlide();
  resetSlideInterval();
});

document.querySelector(".slider-nav.prev").addEventListener("click", () => {
  prevSlide();
  resetSlideInterval();
});

// ==================== Testimonials Slider ====================
let currentTestimonial = 0;
const testimonials = document.querySelectorAll(".testimonial-item");
const testimonialDotsContainer = document.querySelector(".testimonial-dots");

// Create testimonial dots
testimonials.forEach((_, index) => {
  const dot = document.createElement("div");
  dot.classList.add("testimonial-dot");
  if (index === 0) dot.classList.add("active");
  dot.addEventListener("click", () => goToTestimonial(index));
  testimonialDotsContainer.appendChild(dot);
});

const testimonialDots = document.querySelectorAll(".testimonial-dot");

function showTestimonial(n) {
  testimonials.forEach((testimonial) => testimonial.classList.remove("active"));
  testimonialDots.forEach((dot) => dot.classList.remove("active"));

  currentTestimonial = (n + testimonials.length) % testimonials.length;

  testimonials[currentTestimonial].classList.add("active");
  testimonialDots[currentTestimonial].classList.add("active");
}

function nextTestimonial() {
  showTestimonial(currentTestimonial + 1);
}

function goToTestimonial(n) {
  showTestimonial(n);
}

// Auto testimonial
setInterval(nextTestimonial, 6000);

// ==================== Sticky Navigation ====================
const navbar = document.getElementById("navbar");
const header = document.getElementById("header");
let lastScroll = 0;

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset;

  if (currentScroll > header.offsetHeight) {
    navbar.style.position = "fixed";
    navbar.style.top = "0";
    navbar.style.width = "100%";
  } else {
    navbar.style.position = "sticky";
  }

  lastScroll = currentScroll;
});

// ==================== Smooth Scrolling ====================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      const navbarHeight = navbar.offsetHeight;
      const targetPosition = target.offsetTop - navbarHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    }
  });
});

// ==================== Active Navigation ====================
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= sectionTop - navbar.offsetHeight - 100) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

// ==================== Counter Animation ====================
const counters = document.querySelectorAll(".stat-number[data-target]");
let counterAnimated = false;

function animateCounters() {
  counters.forEach((counter) => {
    const target = parseInt(counter.getAttribute("data-target"));
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // 60fps
    let current = 0;

    const updateCounter = () => {
      current += increment;
      if (current < target) {
        counter.textContent = Math.floor(current).toLocaleString();
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target.toLocaleString();
      }
    };

    updateCounter();
  });
}

// Trigger counter animation when stats section is in view
const statsSection = document.querySelector(".stats-section");
if (statsSection) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !counterAnimated) {
          animateCounters();
          counterAnimated = true;
        }
      });
    },
    { threshold: 0.5 }
  );

  observer.observe(statsSection);
}

// ==================== Form Handling ====================
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // Get form values
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value;

    // Show success message
    alert(
      `Thank you, ${name}! Your message has been received. We'll get back to you within 24 hours.`
    );

    // Reset form
    contactForm.reset();
  });
}

// Footer form handling
const footerForms = document.querySelectorAll(".footer-form");
footerForms.forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you for your message! We will contact you soon.");
    form.reset();
  });
});

// ==================== Scroll Animations ====================
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe elements for scroll animations
document.addEventListener("DOMContentLoaded", () => {
  const animatedElements = document.querySelectorAll(
    ".feature-box, .service-card, .blog-card, .case-item"
  );

  animatedElements.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "opacity 0.6s ease-out, transform 0.6s ease-out";
    observer.observe(el);
  });
});

// ==================== Page Load Animation ====================
window.addEventListener("load", () => {
  document.body.style.opacity = "0";
  setTimeout(() => {
    document.body.style.transition = "opacity 0.5s ease-in";
    document.body.style.opacity = "1";
  }, 100);
});

// ==================== Mobile Menu Toggle ====================
const createMobileMenu = () => {
  const navbar = document.querySelector(".navbar .container");
  const navMenu = document.querySelector(".nav-menu");

  // Check if menu-toggle doesn't exist
  if (!document.querySelector(".menu-toggle") && navbar && navMenu) {
    const toggleBtn = document.createElement("button");
    toggleBtn.classList.add("menu-toggle");
    toggleBtn.innerHTML = '<i class="fas fa-bars"></i>';

    // Insert after nav-menu (or before nav-icons if exists, but flex order handles visual)
    navbar.insertBefore(toggleBtn, navMenu.nextSibling);

    toggleBtn.addEventListener("click", () => {
      navMenu.classList.toggle("active");
      const icon = toggleBtn.querySelector("i");
      if (navMenu.classList.contains("active")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-times");
      } else {
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
      }
    });

    // Close menu when clicking outside
    document.addEventListener("click", (e) => {
      if (
        !navMenu.contains(e.target) &&
        !toggleBtn.contains(e.target) &&
        navMenu.classList.contains("active")
      ) {
        navMenu.classList.remove("active");
        const icon = toggleBtn.querySelector("i");
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
      }
    });

    // Close menu when clicking a link
    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        const icon = toggleBtn.querySelector("i");
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
      });
    });
  }
};

// Call on load
window.addEventListener("load", createMobileMenu);
// Resize listener not needed for creation, CSS handles visibility

// ==================== Parallax Effect ====================
// Parallax removed to prevent background displacement issues reported by user

// ==================== Loading Animation ====================
document.addEventListener("DOMContentLoaded", () => {
  // Add stagger animation to feature boxes
  const featureBoxes = document.querySelectorAll(".feature-box");
  featureBoxes.forEach((box, index) => {
    box.style.animationDelay = `${index * 0.1}s`;
  });

  // Add stagger animation to service cards
  const serviceCards = document.querySelectorAll(".service-card");
  serviceCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
  });
});

// ==================== Back to Top Button ====================
const createBackToTop = () => {
  const backToTop = document.createElement("button");
  backToTop.classList.add("back-to-top");
  backToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
  backToTop.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 1000;
        box-shadow: 0 4px 15px rgba(109, 2, 73, 0.3);
    `;

  document.body.appendChild(backToTop);

  window.addEventListener("scroll", () => {
    if (window.pageYOffset > 300) {
      backToTop.style.opacity = "1";
      backToTop.style.visibility = "visible";
    } else {
      backToTop.style.opacity = "0";
      backToTop.style.visibility = "hidden";
    }
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  backToTop.addEventListener("mouseenter", () => {
    backToTop.style.transform = "translateY(-5px)";
    backToTop.style.boxShadow = "0 6px 20px rgba(109, 2, 73, 0.4)";
  });

  backToTop.addEventListener("mouseleave", () => {
    backToTop.style.transform = "translateY(0)";
    backToTop.style.boxShadow = "0 4px 15px rgba(109, 2, 73, 0.3)";
  });
};

createBackToTop();

console.log("Financity website loaded successfully!");

// ==================== FAQ Accordion ====================
document.querySelectorAll(".faq-question").forEach((question) => {
  question.addEventListener("click", () => {
    const parent = question.parentElement;
    parent.classList.toggle("active");
  });
});
