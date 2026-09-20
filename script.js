document.addEventListener("DOMContentLoaded", () => {
  // Mobile navigation
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("show");
      toggle.setAttribute("aria-expanded", open);
      toggle.textContent = open ? "✕" : "☰";
    });
  }

  // Smooth scrolling for same-page links
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", e => {
      const target = document.querySelector(link.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
        nav?.classList.remove("show");
        if (toggle) { toggle.textContent = "☰"; toggle.setAttribute("aria-expanded", "false"); }
      }
    });
  });

  // Gallery lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  };
  document.querySelectorAll(".gallery img, .about-image").forEach(img => {
    img.addEventListener("click", () => {
      if (!lightbox || !lightboxImage) return;
      lightboxImage.src = img.src;
      lightboxImage.alt = img.alt || "Boutique design";
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });
  document.getElementById("lightboxClose")?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeLightbox(); });

  // Collection search/filter
  const search = document.getElementById("gallerySearch");
  const cards = [...document.querySelectorAll(".gallery-card")];
  search?.addEventListener("input", () => {
    const term = search.value.trim().toLowerCase();
    cards.forEach(card => {
      const text = card.textContent.toLowerCase();
      card.style.display = text.includes(term) ? "" : "none";
    });
  });

  // Simple welcome interaction requested for JavaScript practice
  const colorButton = document.getElementById("favoriteColorBtn");
  colorButton?.addEventListener("click", () => {
    const favClr = prompt("What is your favourite colour?");
    if (favClr && favClr.trim()) {
      localStorage.setItem("favClr", favClr.trim());
      alert("Your favourite colour is " + favClr.trim() + " 💖");
    }
  });

  // WhatsApp contact
  document.querySelectorAll("[data-whatsapp]").forEach(btn => {
    btn.addEventListener("click", () => {
      const message = encodeURIComponent("Hello Ladies Fashion Boutique! I would like to know more about your collections.");
      window.open("https://wa.me/918074959929?text=" + message, "_blank");
    });
  });
});