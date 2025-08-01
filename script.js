// Particles config
particlesJS("particles-js", {
  "particles": {
    "number": { "value": 70 },
    "color": { "value": "#8A2BE2" },
    "shape": { "type": "circle" },
    "opacity": { "value": 0.5 },
    "size": { "value": 3 },
    "line_linked": {
      "enable": true,
      "distance": 140,
      "color": "#8A2BE2",
      "opacity": 0.4,
      "width": 1
    },
    "move": {
      "enable": true,
      "speed": 2,
      "direction": "none",
      "out_mode": "bounce"
    }
  },
  "interactivity": {
    "events": {
      "onhover": { "enable": true, "mode": "repulse" }
    }
  },
  "retina_detect": true
});

// Typing effect
const line1 = "Full-Stack Developer 💻";
const line2 = "Welcome to my portfolio!";
const quoteEl = document.getElementById("quote2");

let i = 0;
let j = 0;
let currentLine = 1;
let isRestarting = false;

function typeLoop() {
  if (!isRestarting) {
    if (currentLine === 1 && i < line1.length) {
      quoteEl.innerHTML = line1.substring(0, i + 1);
      i++;
    } else if (currentLine === 1 && i === line1.length) {
      currentLine = 2;
    } else if (currentLine === 2 && j < line2.length) {
      quoteEl.innerHTML = `${line1}<br>${line2.substring(0, j + 1)}`;
      j++;
    } else if (currentLine === 2 && j === line2.length) {
      isRestarting = true;
      setTimeout(() => {
        quoteEl.innerHTML = "";
        i = 0;
        j = 0;
        currentLine = 1;
        isRestarting = false;
        typeLoop();
      }, 2500);
      return;
    }
  }
  setTimeout(typeLoop, 70);
}

window.onload = () => {
  quoteEl.innerHTML = "";
  typeLoop();
};

// Bottom nav toggle
const navIcons = document.querySelectorAll('.nav-icon');
navIcons.forEach(icon => {
  icon.addEventListener('click', () => {
    navIcons.forEach(i => i.classList.remove('active'));
    icon.classList.add('active');
  });
});

window.addEventListener("DOMContentLoaded", () => {
  const navbar = document.querySelector(".bottom-navbar");
  const heroSection = document.querySelector(".hero");

  if (!heroSection) {
    // إذا ما فيه هيرو، يعني بصفحة فرعية → ثبت فوق مباشرة
    navbar.classList.add("navbar-top");
    return;
  }

  window.addEventListener("scroll", () => {
    if (window.scrollY > heroSection.offsetHeight - 50) {
      navbar.classList.add("navbar-top");
    } else {
      navbar.classList.remove("navbar-top");
    }
  });
});




function switchImage(clickedThumb) {
  const mainImage = document.getElementById("mainImage");
  mainImage.src = clickedThumb.src;

  document.querySelectorAll(".thumbnail").forEach((thumb) => {
    thumb.classList.remove("active");
  });

  clickedThumb.classList.add("active");
}
window.addEventListener("DOMContentLoaded", () => {
  const firstThumb = document.querySelector(".thumbnail");
  if (firstThumb) {
    firstThumb.classList.add("active");
    document.getElementById("mainImage").src = firstThumb.src;
  }
});


  AOS.init({
    duration: 1000,
    once: true
  });

  document.addEventListener("DOMContentLoaded", function () {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".bottom-navbar a");

  function activateNavLink() {
    let scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 100; // مسافة بداية التفعيل
      const sectionId = current.getAttribute("id");

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove("active");
          if (link.getAttribute("href") === "#" + sectionId) {
            link.classList.add("active");
          }
        });
      }
    });
  }

  window.addEventListener("scroll", activateNavLink);
});

