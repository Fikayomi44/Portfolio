const slider = document.querySelector(".card-slider");
const cards = document.querySelectorAll(".card");
const dots = document.querySelectorAll(".dot");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let currentIndex = 0;
let slideInterval;

// ✅ Function to show a slide
function showSlide(index) {
  if (index < 0) index = cards.length - 1;
  if (index >= cards.length) index = 0;
  currentIndex = index;

  // Move slider
  slider.style.transform = `translateX(-${index * 190}%)`;

  // Update dots
  dots.forEach((dot) => dot.classList.remove("active"));
  dots[index].classList.add("active");
}

// ✅ Navigation
function nextSlide() {
  showSlide(currentIndex + 1);
}
function prevSlide() {
  showSlide(currentIndex - 1);
}

// ✅ Auto-play
function startAutoSlide() {
  slideInterval = setInterval(nextSlide, 10000);
}
function stopAutoSlide() {
  clearInterval(slideInterval);
}

// ✅ Event listeners
if (nextBtn) {
  nextBtn.addEventListener("click", () => {
    stopAutoSlide();
    nextSlide();
    startAutoSlide();
  });
}
if (prevBtn) {
  prevBtn.addEventListener("click", () => {
    stopAutoSlide();
    prevSlide();
    startAutoSlide();
  });
}
dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    stopAutoSlide();
    showSlide(index);
    startAutoSlide();
  });
});

// ✅ Initialize slider
showSlide(currentIndex);
startAutoSlide();

// Animate pie when section enters viewport
const pie = document.querySelector(".pie-chart");
const thirdPage = document.getElementById("third");

function animatePie() {
  // Only run once
  pie.style.background = "conic-gradient(blue 0% 50%, #7f8c8d 50% 100%)";
  window.removeEventListener("scroll", onScroll);
}

// Check if section is visible
function onScroll() {
  const rect = thirdPage.getBoundingClientRect();
  const windowHeight =
    window.innerHeight || document.documentElement.clientHeight;
  if (rect.top < windowHeight * 0.8) {
    // triggers when 80% visible
    animatePie();
  }
}

// Listen for scroll
window.addEventListener("scroll", onScroll);

// Also trigger if already in view on load
onScroll();
