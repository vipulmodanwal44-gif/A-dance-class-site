// Dynamic copyright year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Mobile menu toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Quick-select batch button scrolls smoothly to trial form and fills batch
const batchSelect = document.getElementById("batch");
const trialForm = document.getElementById("trial");
const nameInput = document.getElementById("name");

document.querySelectorAll(".select-batch-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (batchSelect) {
      batchSelect.value = btn.dataset.batch;
    }
    if (trialForm) {
      trialForm.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    if (nameInput) {
      nameInput.focus();
    }
  });
});

// Submit trial form directly to WhatsApp
if (trialForm) {
  trialForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const ageGroup = document.getElementById("ageGroup").value;
    const interest = document.getElementById("interest").value;
    const batch = document.getElementById("batch").value;

    const message =
      `Hello Khushboo's Fitness & Dance Hub!\n` +
      `I would like to book a *1-Day Free Trial Class*:\n` +
      `• Name: ${name}\n` +
      `• Phone: ${phone}\n` +
      `• Age Group: ${ageGroup}\n` +
      `• Class Interest: ${interest}\n` +
      `• Preferred Batch: ${batch}`;

    const whatsappUrl = `https://wa.me/918878302628?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  });
}

// Scroll reveal animation
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Hide small logo copies if logo.jpg fails to load
document.querySelectorAll(".hide-on-error").forEach((img) => {
  const hideImg = () => img.classList.add("is-hidden");
  img.addEventListener("error", hideImg);
  if (img.complete && img.naturalWidth === 0) {
    hideImg();
  }
});

// Graceful text fallback for the hero logo if logo.jpg isn't in the folder yet
const heroLogo = document.getElementById("heroLogo");
if (heroLogo) {
  const showHeroFallback = () => {
    const parent = heroLogo.parentElement;
    if (!parent) return;
    parent.innerHTML = `
      <div class="logo-fallback">
        <div class="logo-fallback-title">Khushboo's</div>
        <div class="logo-fallback-sub">FITNESS &amp; DANCE HUB</div>
        <div class="logo-fallback-note">Place logo.jpg in this folder</div>
      </div>
    `;
  };

  heroLogo.addEventListener("error", showHeroFallback);
  if (heroLogo.complete && heroLogo.naturalWidth === 0) {
    showHeroFallback();
  }
}