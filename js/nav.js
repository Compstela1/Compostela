/* ============================================================
   COMPOSTELA — Shared Components (nav + footer)
   Injected by nav.js into every page
   ============================================================ */

const NAV_HTML = `
<nav class="nav" role="navigation" aria-label="Main navigation">
  <div class="nav__inner">
    <a href="index.html" class="nav__logo" aria-label="Compostela Home">
      <span class="nav__logo-main">Compostela</span>
      <span class="nav__logo-sub">Barajas Foundation LLC</span>
    </a>
    <ul class="nav__links">
      <li><a href="index.html">Home</a></li>
      <li><a href="about.html">About</a></li>
      <li><a href="services.html">Services</a></li>
      <li><a href="contact.html" class="nav__cta">Contact Us</a></li>
    </ul>
    <button class="nav__hamburger" aria-label="Toggle menu" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>
  </div>
</nav>
<div class="nav__mobile" role="dialog" aria-label="Mobile navigation">
  <a href="index.html">Home</a>
  <a href="about.html">About</a>
  <a href="services.html">Services</a>
  <a href="contact.html">Contact Us</a>
</div>
`;

const FOOTER_HTML = `
<footer class="footer" role="contentinfo">
  <div class="container">
    <div class="footer__grid">
      <div>
        <span class="footer__brand-name">Compostela</span>
        <span class="footer__brand-sub">Barajas Foundation LLC</span>
        <p class="footer__brand-desc">Providing stable, quality rental homes that support stronger families and healthier communities in the Dallas–Fort Worth area.</p>
      </div>
      <div>
        <p class="footer__heading">Navigate</p>
        <ul class="footer__links">
          <li><a href="index.html">Home</a></li>
          <li><a href="about.html">About Us</a></li>
          <li><a href="services.html">Our Properties</a></li>
          <li><a href="contact.html">Contact</a></li>
        </ul>
      </div>
      <div>
        <p class="footer__heading">Contact</p>
        <ul class="footer__links">
          <li><a href="mailto:info@compostellallc.com">info@compostellallc.com</a></li>
          <li><a href="tel:+1">Dallas–Fort Worth, TX</a></li>
          <li><a href="contact.html">Schedule a Showing</a></li>
        </ul>
      </div>
    </div>
    <div class="footer__bottom">
      <p class="footer__copy">&copy; ${new Date().getFullYear()} Barajas Foundation LLC &mdash; Assumed Name: Compostela. All rights reserved.</p>
      <div class="footer__legal">
        <a href="#">Privacy Policy</a>
        <a href="#">Terms of Use</a>
      </div>
    </div>
  </div>
</footer>
`;

// Inject nav before <main>
const mainEl = document.querySelector('main');
if (mainEl) mainEl.insertAdjacentHTML('beforebegin', NAV_HTML);

// Inject footer after <main>
if (mainEl) mainEl.insertAdjacentHTML('afterend', FOOTER_HTML);
