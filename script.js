/* ===============================
   Product Card Hover (JS based)
================================ */

const productCards = document.querySelectorAll(
  ".js-product-card, .recent-card"
);

productCards.forEach(card => {
  card.addEventListener("mouseenter", () => {
    card.classList.add("hovered");
  });

  card.addEventListener("mouseleave", () => {
    card.classList.remove("hovered");
  });
});

/* ===============================
   Tabs Active State
================================ */

const tabButtons = document.querySelectorAll(".tab-btn");

tabButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    tabButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    // (Future ready) category filtering
    console.log("Selected category:", btn.dataset.category);
  });
});

/* ===============================
   Fade In on Scroll
================================ */

const fadeElements = document.querySelectorAll(
  ".card, .moment-card, .review-card, .feature-item"
);

fadeElements.forEach(el => el.classList.add("js-fade"));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.15 });

fadeElements.forEach(el => observer.observe(el));

/* ===============================
   Back To Top Button
================================ */

const backToTopBtn = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 400) {
    backToTopBtn.style.display = "block";
  } else {
    backToTopBtn.style.display = "none";
  }
});

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});
