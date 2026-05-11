/* ============================================================
   FreshMart — Main JavaScript
   Author : FreshMart Team
   File   : js/main.js
   ============================================================ */

"use strict";

/* ══════════════════════════════════
   PRODUCT DATA
   Each product has: id, name, weight, price, old (price),
   emoji, badge ('organic'|'sale'|null), category
══════════════════════════════════ */
const PRODUCTS = [
  {
    id: 1,
    name: "Organic Avocados",
    weight: "Pack of 4",
    price: 3.99,
    old: 5.49,
    emoji: "🥑",
    badge: "organic",
    category: "fruits",
  },
  {
    id: 2,
    name: "Baby Spinach",
    weight: "200g bag",
    price: 2.49,
    old: null,
    emoji: "🥬",
    badge: "organic",
    category: "vegetables",
  },
  {
    id: 3,
    name: "Strawberries",
    weight: "400g punnet",
    price: 3.29,
    old: 4.29,
    emoji: "🍓",
    badge: "sale",
    category: "fruits",
  },
  {
    id: 4,
    name: "Free Range Eggs",
    weight: "12 eggs",
    price: 4.49,
    old: null,
    emoji: "🥚",
    badge: "organic",
    category: "dairy",
  },
  {
    id: 5,
    name: "Sourdough Loaf",
    weight: "800g",
    price: 3.79,
    old: null,
    emoji: "🍞",
    badge: null,
    category: "bakery",
  },
  {
    id: 6,
    name: "Atlantic Salmon",
    weight: "300g fillet",
    price: 7.99,
    old: 9.99,
    emoji: "🐟",
    badge: "sale",
    category: "seafood",
  },
  {
    id: 7,
    name: "Cherry Tomatoes",
    weight: "500g",
    price: 2.99,
    old: null,
    emoji: "🍅",
    badge: "organic",
    category: "vegetables",
  },
  {
    id: 8,
    name: "Whole Milk",
    weight: "2 litres",
    price: 1.89,
    old: null,
    emoji: "🥛",
    badge: null,
    category: "dairy",
  },
];

/* ══════════════════════════════════
   CART STATE
══════════════════════════════════ */
let cartCount = 0;

/* ══════════════════════════════════
   RENDER PRODUCTS
   Accepts an array of product objects and injects
   product cards into #productsGrid
══════════════════════════════════ */
function renderProducts(items) {
  const grid = document.getElementById("productsGrid");
  if (!grid) return;

  grid.innerHTML = items
    .map((p) => {
      const badgeHTML = p.badge
        ? `<span class="product-badge ${p.badge}">
           ${p.badge === "organic" ? "🌿 Organic" : p.badge === "sale" ? "🔥 Sale" : p.badge}
         </span>`
        : "";

      const oldPriceHTML = p.old
        ? `<span class="product-old-price">€${p.old.toFixed(2)}</span>`
        : "";

      return `
      <div class="product-card reveal">
        <div class="product-img">
          ${badgeHTML}
          <span>${p.emoji}</span>
        </div>
        <div class="product-body">
          <div class="product-name">${p.name}</div>
          <div class="product-weight">${p.weight}</div>
          <div class="product-footer">
            <div>
              <span class="product-price">€${p.price.toFixed(2)}</span>
              ${oldPriceHTML}
            </div>
            <button
              class="add-btn"
              data-product-id="${p.id}"
              title="Add ${p.name} to cart"
              aria-label="Add ${p.name} to cart"
            >+</button>
          </div>
        </div>
      </div>`;
    })
    .join("");

  /* Re-attach add-to-cart listeners for newly rendered cards */
  grid.querySelectorAll(".add-btn").forEach((btn) => {
    btn.addEventListener("click", handleAddToCart);
  });

  /* Re-run scroll-reveal on freshly added cards */
  observeReveal();
}

/* ══════════════════════════════════
   ADD TO CART
══════════════════════════════════ */
function handleAddToCart(e) {
  const btn = e.currentTarget;
  cartCount++;

  /* Update cart badge in nav */
  const badge = document.getElementById("cartCount");
  if (badge) badge.textContent = cartCount;

  /* Visual feedback on button */
  btn.textContent = "✓";
  btn.classList.add("added");
  setTimeout(() => {
    btn.textContent = "+";
    btn.classList.remove("added");
  }, 1200);

  showToast(`Added to cart! (${cartCount} item${cartCount > 1 ? "s" : ""})`);
}

/* ══════════════════════════════════
   CATEGORY FILTER
   Filters the product grid by category name.
   Clicking the same category again shows all products.
══════════════════════════════════ */
function filterCategory(category) {
  const filtered = PRODUCTS.filter((p) => p.category === category);
  renderProducts(filtered.length ? filtered : PRODUCTS);

  /* Scroll smoothly down to the products section */
  const productsSection = document.getElementById("products");
  if (productsSection) productsSection.scrollIntoView({ behavior: "smooth" });

  if (!filtered.length) showToast("Showing all products");
}

/* ══════════════════════════════════
   TOAST NOTIFICATION
══════════════════════════════════ */
let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

/* ══════════════════════════════════
   SCROLL-REVEAL (IntersectionObserver)
   Adds .visible to elements with class .reveal
   as they enter the viewport
══════════════════════════════════ */
function observeReveal() {
  const elements = document.querySelectorAll(".reveal:not(.visible)");
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          /* Staggered delay for sibling elements */
          setTimeout(() => entry.target.classList.add("visible"), index * 80);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  elements.forEach((el) => observer.observe(el));
}

/* ══════════════════════════════════
   STICKY NAV — add shadow on scroll
══════════════════════════════════ */
function initStickyNav() {
  const navbar = document.getElementById("navbar");
  if (!navbar) return;

  window.addEventListener(
    "scroll",
    () => {
      navbar.classList.toggle("scrolled", window.scrollY > 40);
    },
    { passive: true },
  );
}

/* ══════════════════════════════════
   MOBILE MENU TOGGLE
══════════════════════════════════ */
function initMobileMenu() {
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobileMenu");
  if (!hamburger || !mobileMenu) return;

  hamburger.addEventListener("click", () => {
    mobileMenu.classList.toggle("open");
  });

  /* Close menu when any link inside is clicked */
  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => mobileMenu.classList.remove("open"));
  });
}

/* ══════════════════════════════════
   CART BUTTON (NAV)
══════════════════════════════════ */
function initCartButton() {
  const btn = document.getElementById("cartBtn");
  if (!btn) return;
  btn.addEventListener("click", () => {
    showToast(
      `🛒 You have ${cartCount} item${cartCount !== 1 ? "s" : ""} in your cart`,
    );
  });
}

/* ══════════════════════════════════
   CATEGORY CARDS
══════════════════════════════════ */
function initCategoryCards() {
  document.querySelectorAll(".cat-card").forEach((card) => {
    card.addEventListener("click", () => {
      const category = card.dataset.category;
      if (category) filterCategory(category);
    });
  });
}

/* ══════════════════════════════════
   NEWSLETTER FORM
══════════════════════════════════ */
function initNewsletterForm() {
  const form = document.getElementById("newsletterForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("emailInput");
    if (!input) return;

    const username = input.value.split("@")[0];
    showToast(`🎉 Subscribed! Welcome, ${username}!`);
    input.value = "";
  });
}

/* ══════════════════════════════════
   INIT — runs after DOM is ready
══════════════════════════════════ */
document.addEventListener("DOMContentLoaded", () => {
  renderProducts(PRODUCTS); /* Populate product grid with all products  */
  initStickyNav(); /* Sticky nav shadow on scroll              */
  initMobileMenu(); /* Hamburger toggle                         */
  initCartButton(); /* Nav cart button toast                    */
  initCategoryCards(); /* Category filter clicks                   */
  initNewsletterForm(); /* Newsletter submit                        */
  observeReveal(); /* Scroll-reveal for static elements        */
});
