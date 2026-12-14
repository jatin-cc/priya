# NovaMart — Ecommerce Storefront

A responsive ecommerce storefront page featuring a sticky navigation bar, dynamic product grid, interactive cart counter, and multi-column footer built with semantic HTML, modern CSS, and vanilla JavaScript.

## Project Structure

- `index.html` — Page markup, semantic landmarks, product data array, and DOM rendering/cart logic.
- `styles.css` — Design tokens, responsive layout rules (Flexbox & CSS Grid), native popover styling, and accessibility helpers.

---

## 1. HTML Architecture (`index.html`)

### Page Shell & Landmarks
- **Skip Link**: `<a href="#main-content" class="skip-link visually-hidden">` lets keyboard users jump past the header directly to `<main id="main-content" tabindex="-1">`.
- **Header (`<header class="site-header">`)**:
  - **Brand Logo (`.site-logo`)**: Links to `index.html` with a decorative inline SVG (`aria-hidden="true" focusable="false"`).
  - **Product Search (`<search class="header-search">`)**: Uses the semantic `<search>` landmark containing a `<form>` with a visually hidden `<label for="site-search">`, `<input type="search">`, and submit button.
  - **Primary Navigation (`<nav class="site-nav" aria-label="Primary">`)**:
    - Mobile toggle `<button class="menu-button" popovertarget="site-menu" popovertargetaction="toggle" aria-controls="site-menu">` uses the native HTML Popover API—no JavaScript required for opening, closing, light-dismiss, or `Escape` key handling.
    - Single navigation list `<ul id="site-menu" class="site-menu" popover="auto">` shared across both mobile (popover) and desktop (inline) layouts. The active page link uses `aria-current="page"`.
  - **Header Actions (`.header-actions`)**: Account link and Cart link containing `<span class="cart-badge" aria-hidden="true" id="cartCount">0</span>`.
- **Main Content (`<main id="main-content" class="products" tabindex="-1">`)**:
  - Contains the `<h1>Featured Products</h1>` heading and `<div class="product-grid" id="productsElement">`, which is populated dynamically by JavaScript.
- **Footer (`<footer class="site-footer">`)**:
  - Brand summary and newsletter signup `<form>` (`type="email"`, `inputmode="email"`, `autocomplete="email"`).
  - Three navigation columns (`Shop`, `Customer Care`, `Company`) and a bottom legal/copyright bar.

---

## 2. CSS Layout & Styling Logic (`styles.css`)

### Design Tokens (`:root`)
Centralizes colors (`--color-bg`, `--color-surface`, `--color-surface-footer`, `--color-accent`, `--color-badge`), border radii, shadows (`--shadow-popover`), and layout dimensions (`--max-inline-size: 80rem`, `--header-block-size: 4.25rem`).

### Sticky Footer Page Shell
```css
.page-shell {
  display: grid;
  grid-template-rows: auto 1fr auto;
  min-block-size: 100dvh;
}
```
Allocates `auto` height to the header and footer while `1fr` expands `<main>` to fill remaining viewport height (`100dvh`), keeping the footer anchored to the bottom even on short pages.

### Responsive Navbar (Mobile Popover → Desktop Inline)
- **Mobile (`< 56rem`)**:
  - `.menu-button` sets `anchor-name: --menu-button`.
  - `.site-menu` uses `position: fixed` with `inset-block-start: anchor(--menu-button bottom)` (preceded by `inset-block-start: 4.5rem` as a fallback for browsers without CSS Anchor Positioning) and `@supports not selector(:popover-open)` to stay hidden before popover activation.
- **Desktop (`@media (min-width: 56rem)`)**:
  - `.header-search` and `.action-label` become visible, `.menu-button` is hidden (`display: none`), and `.site-header .site-menu[popover]` resets positioning (`position: static; display: flex`) so the same `<ul>` renders inline.

### Product Grid & Cards
- `.product-grid` uses `display: grid` with `grid-template-columns: repeat(auto-fill, minmax(15rem, 1fr))` and `gap: 1.5rem` to automatically adapt column counts without extra media queries.
- `.product-img` enforces `aspect-ratio: 4 / 3` and `object-fit: cover` to prevent layout shifts and keep card heights uniform.
- `.product-card:hover` applies a subtle lift (`translateY(-2px)` + `--shadow-popover`), disabled when `@media (prefers-reduced-motion: reduce)` is active.

### Accessibility Utilities
- `.visually-hidden:where(:not(:focus-within, :active))`: Hides labels/skip-links visually while keeping them in the accessibility tree and revealing focusable elements (like `.skip-link`) on keyboard focus.
- `:focus-visible`: Provides a consistent `2px` focus outline across light and dark surfaces.
- `@media (forced-colors: active)`: Adds a high-contrast `Highlight` outline to the active `aria-current="page"` link.

---

## 3. JavaScript Data & Methods (`index.html` `<script>`)

### 1. `products_data` Array
Stores the product catalog as an array of objects, where each object contains:
- `title` (`string`): Product display name.
- `img` (`string`): Product image URL.
- `price` (`string`): Formatted price string (e.g., `"$129.00"`).

### 2. Dynamic Product Rendering Loop
- Queries the grid container once via `document.getElementById('productsElement')`.
- Iterates over `products_data` with a `for` loop (`let i = 0; i < products_data.length; i++`), concatenating a `.product-card` HTML template string into `rawData` for each item.
- Injects the accumulated markup into the DOM in a single write (`productElement.innerHTML = rawData`), rendering the image, title (`<h2 class="product-title">`), price (`<p class="product-price">`), and an `<button class="cart-btn" onclick='addToCart()'>Add to Cart</button>` action button.

### 3. `addToCart()` Method
```js
let cartCount = document.getElementById('cartCount')

let addToCart = () => {
    cartCount.innerHTML = Number(cartCount.innerHTML) + 1
}
```
- `cartCount` references the header badge `<span id="cartCount">0</span>`.
- When any product card's **Add to Cart** button is clicked, `addToCart()` reads the current text inside `cartCount`, converts it to a number with `Number(...)`, increments it by `1`, and writes the updated count back to `cartCount.innerHTML`.

---

## Running Locally

Open `index.html` directly in any modern web browser, or serve the folder with a static server:

```sh
npx serve .
```
