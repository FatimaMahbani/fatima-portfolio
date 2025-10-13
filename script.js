if (window.particlesJS) {
  particlesJS("particles-js", {
    particles: {
      number: { value: 70 },
      color: { value: "#8A2BE2" },
      shape: { type: "circle" },
      opacity: { value: 0.5 },
      size: { value: 3 },
      line_linked: { enable: true, distance: 140, color: "#8A2BE2", opacity: 0.4, width: 1 },
      move: { enable: true, speed: 2, direction: "none", out_mode: "bounce" }
    },
    interactivity: { events: { onhover: { enable: true, mode: "repulse" } } },
    retina_detect: true
  });
}

(() => {
  const quoteEl = document.getElementById("quote2");
  const langBtn = document.getElementById("langBtn");
  const heroRoleEl = document.querySelector('[data-key="hero_role"]');

  const DICT = {
    ar: { typing: "يا هلا!  خذ لك جولة في عالمي البرمجي", langBtn: "English" },
    en: { typing: "Hey there!  Take a tour through my coding world ", langBtn: "العربية" }
  };

  let lang = (document.documentElement.getAttribute("lang") || "ar").toLowerCase().startsWith("ar") ? "ar" : "en";
  let typingStarted = false;

  function applyLangBasics() {
    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    if (langBtn) langBtn.textContent = DICT[lang].langBtn;
    if (heroRoleEl) heroRoleEl.style.display = "none";
  }

  function typeGreetingOnce() {
    if (!quoteEl || typingStarted) return;
    typingStarted = true;
    const text = DICT[lang].typing;
    let i = 0;
    const SPEED_MS = 70;

    (function loop() {
      if (i < text.length) {
        quoteEl.textContent = text.slice(0, i + 1);
        i++;
        setTimeout(loop, SPEED_MS);
      }
    })();
  }

  function setLanguage(next) {
    lang = (next || "").toLowerCase().startsWith("ar") ? "ar" : "en";
    applyLangBasics();
    typingStarted = false;
    if (quoteEl) quoteEl.textContent = "";
    typeGreetingOnce();
  }

  if (langBtn) {
    langBtn.addEventListener("click", () => setLanguage(lang === "ar" ? "en" : "ar"));
  }

  const mo = new MutationObserver(() => {
    const detected = (document.documentElement.getAttribute("lang") || "").toLowerCase();
    const newLang = detected.startsWith("ar") ? "ar" : "en";
    if (newLang !== lang) setLanguage(newLang);
  });
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      applyLangBasics();
      typeGreetingOnce();
    });
  } else {
    applyLangBasics();
    typeGreetingOnce();
  }
})();

(() => {
  const navIcons = document.querySelectorAll(".nav-icon");
  navIcons.forEach(icon => {
    icon.addEventListener("click", () => {
      navIcons.forEach(i => i.classList.remove("active"));
      icon.classList.add("active");
    });
  });

  window.addEventListener("DOMContentLoaded", () => {
    const navbar = document.querySelector(".bottom-navbar");
    const heroSection = document.querySelector(".hero");
    if (!navbar) return;

    if (!heroSection) {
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
})();

(() => {
  function switchImage(clickedThumb) {
    const mainImage = document.getElementById("mainImage");
    if (!mainImage || !clickedThumb) return;
    mainImage.src = clickedThumb.src;
    document.querySelectorAll(".thumbnail").forEach(t => t.classList.remove("active"));
    clickedThumb.classList.add("active");
  }
  window.switchImage = switchImage;

  window.addEventListener("DOMContentLoaded", () => {
    const firstThumb = document.querySelector(".thumbnail");
    if (firstThumb) {
      firstThumb.classList.add("active");
      const main = document.getElementById("mainImage");
      if (main) main.src = firstThumb.src;
    }
  });
})();

if (window.AOS) {
  AOS.init({ duration: 1000, once: true });
}

(() => {
  document.addEventListener("DOMContentLoaded", () => {
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".bottom-navbar a");
    if (!sections.length || !navLinks.length) return;

    function activateNavLink() {
      const scrollY = window.pageYOffset;
      sections.forEach(current => {
        const h = current.offsetHeight;
        const top = current.offsetTop - 100;
        const id = current.getAttribute("id");
        if (scrollY >= top && scrollY < top + h) {
          navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === "#" + id) link.classList.add("active");
          });
        }
      });
    }
    window.addEventListener("scroll", activateNavLink, { passive: true });
    activateNavLink();
  });
})();

(() => {
  let currentLang = localStorage.getItem("lang") || document.documentElement.lang || "ar";

  async function applyLang(lang) {
    try {
      const res = await fetch(`lang/${lang}.json`, { cache: "no-cache" });
      const dict = await res.json();

      document.querySelectorAll("[data-key]").forEach(el => {
        const key = el.getAttribute("data-key");
        const val = dict[key];
        if (val == null) return;
        if (Array.isArray(val)) {
          el.innerHTML = val.map(p => `<p>${p}</p>`).join("");
        } else {
          el.textContent = val;
        }
      });

      document.documentElement.lang = lang;
      document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

      const btn = document.getElementById("langBtn");
      if (btn && dict["lang_btn"]) btn.textContent = dict["lang_btn"];

      localStorage.setItem("lang", lang);
    } catch (e) {
      console.error("Lang load error:", e);
    }
  }

  function changeLang() {
    currentLang = currentLang === "ar" ? "en" : "ar";
    applyLang(currentLang);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const langBtn = document.getElementById("langBtn");
    if (langBtn) langBtn.addEventListener("click", changeLang);
    applyLang(currentLang);
  });

  window.i18nApplyLang = applyLang;
  window.i18nChangeLang = changeLang;
})();

(() => {
  window.addEventListener("load", () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !window.gsap) return;

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    gsap.set(".hero-card", { y: 24, opacity: 0, scale: 0.98 });
    gsap.set(".badge-pill", { y: -8, opacity: 0 });
    gsap.set(".name", { y: 20, opacity: 0 });
    gsap.set(".hero-desc", { y: 16, opacity: 0 });
    gsap.set(".hero-actions", { y: 12, opacity: 0 });

    tl.to(".hero-card", { y: 0, opacity: 1, scale: 1, duration: 0.7 })
      .to(".badge-pill", { y: 0, opacity: 1, duration: 0.35 }, "-=0.25")
      .to(".name", { y: 0, opacity: 1, duration: 0.45 }, "-=0.05")
      .to(".hero-desc", { y: 0, opacity: 1, duration: 0.45 }, "-=0.15")
      .to(".hero-actions", { y: 0, opacity: 1, duration: 0.45 }, "-=0.2");
  });
})();

(() => {
  const stickyCta = document.querySelector(".sticky-cta");
  if (!stickyCta) return;

  function updateCta() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (y > 400) stickyCta.classList.add("visible");
    else stickyCta.classList.remove("visible");
    if (max - y < 900) stickyCta.classList.add("move-up");
    else stickyCta.classList.remove("move-up");
  }

  window.addEventListener("scroll", updateCta, { passive: true });
  updateCta();
})();
