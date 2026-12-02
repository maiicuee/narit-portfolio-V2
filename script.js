
// ===== SCROLL REVEAL ANIMATION =====

// เลือกส่วนต่าง ๆ ของเว็บไซต์
const elements = document.querySelectorAll(
    '.hero-text, .hero-image, section:not(.hero)'
);

// เพิ่มคลาส Animation
elements.forEach((element) => {
    element.classList.add('reveal');
});

// ตรวจสอบว่าส่วนไหนปรากฏบนหน้าจอ
const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add('active');

        }

    });

}, {
    threshold: 0.15
});

// สั่งให้ตรวจสอบทุกส่วน
elements.forEach((element) => {
    observer.observe(element);
});


// ===== CONSOLE MESSAGE =====

console.log("Welcome to NARIT KHUNCHERN Portfolio!");

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  // Show Back to Top button
  if (window.scrollY > 300) {
    backToTop.style.display = "block";
  } else {
    backToTop.style.display = "none";
  }

  // Active Navigation
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll("nav a");

  let currentSection = "";

  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 150) {
      currentSection = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + currentSection) {
      link.classList.add("active");
    }
  });
});

// Scroll to Top
backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});
