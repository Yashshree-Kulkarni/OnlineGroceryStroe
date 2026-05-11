# 🥬 FreshMart S Grocery Store Website

A modern, responsive, single-page grocery store front-end built with **pure HTML, CSS and vanilla JavaScript** — no frameworks, no build tools required.

---

## 📁 Project Structure

```
freshmart-project/
├── index.html          ← Main HTML (structure & content)
├── css/
│   └── style.css       ← All styles (variables, layout, animations, responsive)
├── js/
│   └── main.js         ← All JavaScript (products, cart, filters, animations)
├── assets/
│   └── images/         ← Place product or banner images here
└── README.md           ← You are here
```

---

## 🚀 Getting Started

### Option 1 — Open Directly

Just double-click `index.html` in your file manager. It opens straight in the browser.

### Option 2 — Local Dev Server (recommended)

If you have Node.js installed:

```bash
npx serve .
```

Or with Python:

```bash
# Python 3
python -m http.server 8080

# Python 2
python -m SimpleHTTPServer 8080
```

Then visit `http://localhost:8080`

---

## ✨ Features

| Feature               | Description                                                |
| --------------------- | ---------------------------------------------------------- |
| **Responsive design** | Works on all screen sizes — mobile, tablet, desktop        |
| **Category filter**   | Click any category card to filter products                 |
| **Add to cart**       | Cart count updates in the nav with toast feedback          |
| **Scroll reveal**     | Elements animate in as you scroll down                     |
| **Sticky navbar**     | Shadow appears on scroll; collapses to hamburger on mobile |
| **Newsletter**        | Email form with personalised success toast                 |
| **Offer banner**      | Promo section with bounce animation                        |
| **Animated hero**     | Floating blobs + rotating produce orbit                    |

---

## 🎨 Design Tokens

All colours and spacing are defined as CSS custom properties in `css/style.css`:

```css
:root {
  --cream: #faf6ef; /* Page background          */
  --green: #2d6a4f; /* Primary brand colour     */
  --green-light: #52b788; /* Hover / accent green     */
  --green-pale: #d8f3dc; /* Soft green backgrounds   */
  --orange: #f4845f; /* Badges, accents          */
  --yellow: #f8c537; /* Sale badge, offer banner */
  --brown: #3d2b1f; /* Body text, footer        */
  --gray: #8a8a8a; /* Secondary / muted text   */
  --white: #ffffff;
}
```

---

## 🛒 Adding / Editing Products

Open `js/main.js` and edit the `PRODUCTS` array at the top of the file:

```js
const PRODUCTS = [
  {
    id: 9,
    name: "Blueberries",
    weight: "250g punnet",
    price: 3.49,
    old: null, // set a number to show a strikethrough price
    emoji: "🫐",
    badge: "organic", // 'organic' | 'sale' | null
    category: "fruits", // must match a cat-card data-category value
  },
  // ...
];
```

---

## 📂 Adding Product Images

1. Drop your image files into `assets/images/` (e.g. `avocado.jpg`).
2. In `js/main.js`, replace the `emoji` field with an `<img>` tag inside the template literal, or add an `image` property and render it in the `renderProducts` function.

---

## 📱 Responsive Breakpoints

| Breakpoint | Behaviour                                      |
| ---------- | ---------------------------------------------- |
| `> 900px`  | Full nav links visible, hero visual shown      |
| `≤ 900px`  | Nav collapses to hamburger, hero visual hidden |
| `≤ 600px`  | Single-column footer, offer banner centred     |

---

## 🗂️ File Responsibilities

### `index.html`

- Pure structure and semantic markup
- No inline styles or scripts
- Links to `css/style.css` and `js/main.js`

### `css/style.css`

- CSS custom properties (design tokens)
- Full reset
- All component styles (nav, hero, cards, footer…)
- Animations (`fadeUp`, `float`, `pop`, `bounce`, `spinSlow`)
- Responsive media queries

### `js/main.js`

- Product data array (`PRODUCTS`)
- `renderProducts(items)` — generates and injects product cards
- `filterCategory(category)` — filters products by category
- `addToCart()` — updates cart counter + shows toast
- `showToast(message)` — notification helper
- `observeReveal()` — IntersectionObserver scroll animations
- `initStickyNav()`, `initMobileMenu()`, `initCartButton()`,  
  `initCategoryCards()`, `initNewsletterForm()` — event listeners

---

## 🌐 Fonts

Loaded from Google Fonts (requires internet connection):

- **Playfair Display** — headings, logo, prices
- **DM Sans** — body text, buttons, labels

To use locally, download the fonts and update the `<link>` in `index.html`.

---

## 📄 License

Free to use for personal and commercial projects. Attribution appreciated but not required.
