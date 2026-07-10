// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
    // Close mobile menu if open
    document.querySelector(".nav-links").classList.remove("active");
  });
});

// Hamburger Menu
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

if (hamburger) {
  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}

// Navbar scroll effect & Active section highlight
const sections = document.querySelectorAll("section");
const navLi = document.querySelectorAll(".nav-links li a");

window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  
  // Navbar background opacity
  if (window.scrollY > 50) {
    navbar.style.backgroundColor = "rgba(10,10,10,0.98)";
  } else {
    navbar.style.backgroundColor = "rgba(10,10,10,0.95)";
  }

  // Active section highlight
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= sectionTop - 100) {
      current = section.getAttribute("id");
    }
  });

  navLi.forEach((a) => {
    a.classList.remove("active");
    if (a.getAttribute("href").slice(1) === current) {
      a.classList.add("active");
    }
  });
});
