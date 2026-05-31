/**
 * Creative Portfolio Engine
 * Contains: Interactive Canvas Particles, Scroll Reveal, Portfolio Filtering, Video Autoplay, and Slider
 */

document.addEventListener("DOMContentLoaded", () => {
  /* 1. Interactive Fluid Particle Background Engine */
  const canvas = document.getElementById("particleCanvas");
  const ctx = canvas.getContext("2d");
  let particlesArray = [];
  const numberOfParticles = 65;
  const mouse = { x: null, y: null, radius: 140 };

  function initCanvasSize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  initCanvasSize();
  window.addEventListener("resize", initCanvasSize);

  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 0.5;
      this.speedX = Math.random() * 0.6 - 0.3;
      this.speedY = Math.random() * 0.6 - 0.3;
      this.density = Math.random() * 20 + 10;
    }
    draw() {
      ctx.fillStyle = "rgba(168, 85, 247, 0.6)";
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.closePath();
      ctx.fill();
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
      if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;

      // Interactive mouse repel physics
      let dx = mouse.x - this.x;
      let dy = mouse.y - this.y;
      let distance = Math.hypot(dx, dy);
      if (distance < mouse.radius) {
        let forceDirectionX = dx / distance;
        let forceDirectionY = dy / distance;
        let force = (mouse.radius - distance) / mouse.radius;
        let directionX = forceDirectionX * force * this.density * 0.6;
        let directionY = forceDirectionY * force * this.density * 0.6;
        this.x -= directionX;
        this.y -= directionY;
      }
    }
  }

  function initParticles() {
    particlesArray = [];
    for (let i = 0; i < numberOfParticles; i++) {
      particlesArray.push(new Particle());
    }
  }
  initParticles();

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
      particlesArray[i].update();
      particlesArray[i].draw();
    }
    requestAnimationFrame(animateParticles);
  }
  animateParticles();

  /* 2. Scroll Reveal Engine */
  function reveal() {
    const reveals = document.querySelectorAll(".reveal");
    reveals.forEach((element) => {
      const windowHeight = window.innerHeight;
      const elementTop = element.getBoundingClientRect().top;
      const elementVisible = 100;
      if (elementTop < windowHeight - elementVisible) {
        element.classList.add("active");
      }
    });
  }
  window.addEventListener("scroll", reveal);
  reveal(); // Fire on load checking

  /* 3. Portfolio Categorization Filtering Logic */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const portfolioItems = document.querySelectorAll(".portfolio-item");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => {
        b.classList.remove("bg-purple-600", "text-white");
        b.classList.add("text-gray-400");
      });
      btn.classList.add("bg-purple-600", "text-white");
      btn.classList.remove("text-gray-400");

      const targetFilter = btn.getAttribute("data-filter");

      portfolioItems.forEach((item) => {
        if (
          targetFilter === "all" ||
          item.getAttribute("data-category") === targetFilter
        ) {
          item.style.display = "block";
          setTimeout(() => (item.style.opacity = "1"), 50);
        } else {
          item.style.opacity = "0";
          setTimeout(() => (item.style.display = "none"), 300);
        }
      });
    });
  });

  // Handle portfolio hover video playback
  portfolioItems.forEach((item) => {
    const video = item.querySelector("video");
    if (video) {
      item.addEventListener("mouseenter", () => video.play());
      item.addEventListener("mouseleave", () => {
        video.pause();
        video.currentTime = 0;
      });
    }
  });
});

/* 4. Infinite Review Slider Carousel Logic */
let currentSlideIndex = 0;

window.currentSlide = function (index) {
  currentSlideIndex = index;
  updateSliderPosition();
};

function updateSliderPosition() {
  const sliderContainer = document.getElementById("testimonial-slider");
  const dots = document.querySelectorAll(".dot");

  if (!sliderContainer) return;

  sliderContainer.style.transform = `translateX(-${currentSlideIndex * 100}%)`;
  dots.forEach((dot, idx) => {
    if (idx === currentSlideIndex) {
      dot.classList.remove("bg-gray-600");
      dot.classList.add("bg-purple-500");
    } else {
      dot.classList.remove("bg-purple-500");
      dot.classList.add("bg-gray-600");
    }
  });
}

// Auto change slides every 6 seconds
setInterval(() => {
  const dots = document.querySelectorAll(".dot");
  if (dots.length > 0) {
    currentSlideIndex = (currentSlideIndex + 1) % dots.length;
    updateSliderPosition();
  }
}, 6000);

// Progress Bar Animation on Scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    const classes = entry.target.classList;

    let animationClass = "";
    if (classes.contains("progress-bar-animation"))
      animationClass = "enableProgressBarAnimation";

    if (entry.isIntersecting) {
      entry.target.classList.add(animationClass);
    }
  });
});

const animatedElements = document.querySelectorAll(".progress-bar-animation");
animatedElements.forEach((el) => observer.observe(el));
