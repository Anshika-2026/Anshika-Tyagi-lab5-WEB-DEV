# Foodie — Responsive Food Delivery Website (Anshika Tyagi)

A modern, responsive front-end food delivery web application built with HTML5, CSS3, and vanilla JavaScript, featuring a vibrant coral-red (`#f34e5b`) and soft blush (`#fff0f1`) theme with `Inter` typography and real-time restaurant filtering.

## Sections & Features Implemented

* **Sticky Top Navigation Bar:** Includes the **Foodie.** brand logo, smooth-scrolling navigation links (**Categories**, **Restaurants**, **Offers**, **Testimonials**, **App**), **Login / Sign up** buttons, and a collapsible mobile hamburger menu (`#menuToggle`).
* **Hero Banner & Interactive Search Panel:** Features a two-column hero section with a promotional headline, "Order Now" CTA button, featured food imagery, and a live search & category filter bar (`#searchForm`).
* **Browse by Category (`.categories`):** Six interactive food category cards (**Pizza**, **Burgers**, **Sushi**, **Indian**, **Chinese**, **Desserts**) that dynamically filter the restaurant grid on click.
* **Featured Restaurants Grid (`.restaurant-grid`):** Displays 8 restaurant cards (Pizza Palace, Burger Hub, Sushi World, Spice Route, Wok Express, Sweet Treats, Oven Stories, Grill House) with ratings, delivery time estimates, live search/category filtering, a "View all restaurants" reset link, and interactive toast notifications on selection.
* **Promo Offers (`.offers`):** Highlights three promotional deals (`WELCOME30` 30% discount, free delivery above ₹499, and Friday Burger BOGO) inside styled offer cards.
* **Customer Testimonials (`.testimonials`):** Showcases verified customer reviews with star ratings and avatars.
* **Call-to-Action Footer & Auth Modal:** Includes a dark-themed footer with quick ordering CTA, dynamic copyright year, toast notification banner (`#toast`), and a front-end Login/Sign up modal (`#authModal`).

## Layout Techniques & Breakpoints Used

* **Main Layout Techniques:**
  * **CSS Grid & Flexbox:** Uses CSS Grid (`grid-template-columns`) for the hero banner (`1fr 1fr`), search bar (`1.4fr 1fr auto`), 6-column categories, 4-column restaurant cards, 3-column offers, and testimonials, paired with Flexbox (`display: flex`) for the sticky header, card metadata, and footer.
  * **CSS Custom Properties & Visual Polish:** Defines reusable color and spacing variables (`:root`), `backdrop-filter: blur(12px)` on the sticky header, `clamp()` fluid typography on `<h1>`, and smooth hover transitions.
  * **Vanilla JavaScript Interactivity:** Implements real-time DOM filtering by restaurant name, cuisine, and category, interactive modal state toggling, mobile navigation drawer toggling, and timed toast notifications.
* **Responsive Breakpoints:**
  * **Desktop (`min-width: 851px`):** Full 4-column restaurant grid, 6-column categories, side-by-side hero section, and horizontal navigation bar.
  * **Tablet (`@media (max-width: 850px)`):** Adjusts the restaurant grid to 2 columns (`repeat(2, 1fr)`) and tightens navigation and hero spacing.
  * **Mobile (`@media (max-width: 650px)`):** Collapses navigation into a toggleable mobile menu drawer, stacks the hero section, search bar, offers, testimonials, and footer into a single column (`1fr`), and adjusts categories to a 3-column grid.
  * **Small Mobile (`@media (max-width: 380px)`):** Stacks restaurant cards into a single column (`1fr`) and adjusts categories to a 2-column grid (`repeat(2, 1fr)`).

## How to Open Locally

1. Download or clone this repository to your computer.
2. Ensure `index.html`, `style.css`, and `script.js` are saved in the same folder.
3. Double-click `index.html` to open it in any web browser (Chrome, Edge, Firefox), or open the folder in VS Code and run it with **Live Server**.

## Links

* **Live Website:** [View Live Website] https://anshika-2026.github.io/Anshika-Tyagi-lab5-WEB-DEV/Capstone%20Web/

