/* ============================================
   HANDY CHIKZ — Navigation & Footer Injector
   ============================================ */

const NAV_HTML = `
<nav class="navbar">
  <div class="container nav-inner">
    <a href="index.html" class="nav-logo">
      <div class="nav-logo-img" style="background:linear-gradient(135deg,#f5dde0,#eedfc0);display:flex;align-items:center;justify-content:center;font-size:1.4rem;">🌸</div>
      <span class="nav-brand">Handy Chikz</span>
    </a>

    <div class="nav-links">
      <a href="index.html">Home</a>
      <a href="women.html">Women</a>
      <a href="children.html">Children</a>
      <a href="about.html">About Us</a>
      <a href="contact.html">Contact</a>
    </div>

    <div class="nav-actions">
      <a href="checkout.html" class="nav-cart" aria-label="Cart">
        🛒
        <span class="cart-count" style="display:none">0</span>
      </a>
      <button class="hamburger" aria-label="Menu">
        <span></span><span></span><span></span>
      </button>
    </div>
  </div>

  <div class="mobile-nav">
    <a href="index.html">Home</a>
    <a href="women.html">Women</a>
    <a href="children.html">Children</a>
    <a href="about.html">About Us</a>
    <a href="contact.html">Contact</a>
    <a href="checkout.html">🛒 Cart</a>
  </div>
</nav>`;

const FOOTER_HTML = `
<footer>
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <span class="nav-brand">Handy Chikz 🌸</span>
        <p>In-house tailoring with premium fabrics. Hand embroidery by talented artisans from Lucknow. Every piece is fully handmade and customised with love.</p>
        <div class="social-links">
          <a href="https://instagram.com/handy_chikz" target="_blank" rel="noopener" class="social-link" aria-label="Instagram">📸</a>
        </div>
      </div>

      <div>
        <p class="footer-h">Shop</p>
        <ul class="footer-links">
          <li><a href="women.html">Women's Collection</a></li>
          <li><a href="children.html">Children's Collection</a></li>
          <li><a href="checkout.html">Cart & Checkout</a></li>
        </ul>
      </div>

      <div>
        <p class="footer-h">Company</p>
        <ul class="footer-links">
          <li><a href="about.html">About Us</a></li>
          <li><a href="contact.html">Contact Us</a></li>
          <li><a href="privacy.html">Privacy Policy</a></li>
          <li><a href="refund.html">Refund Policy</a></li>
        </ul>
      </div>

      <div>
        <p class="footer-h">Contact</p>
        <ul class="footer-links">
          <li><a href="tel:6387584319">📞 6387584319</a></li>
          <li><a href="mailto:shawngabriel9651@gmail.com">✉️ Email Us</a></li>
          <li><a href="https://instagram.com/handy_chikz" target="_blank" rel="noopener">📸 Instagram</a></li>
          <li style="color:rgba(255,255,255,.4);font-size:.88rem;">Lucknow, Uttar Pradesh</li>
        </ul>
      </div>
    </div>
  </div>
  <div style="border-top:1px solid rgba(255,255,255,.1)">
    <div class="container footer-bottom">
      <span>© 2025 Handy Chikz. All rights reserved. Made with 🌸 in Lucknow.</span>
      <span>
        <a href="privacy.html" style="color:rgba(255,255,255,.35);transition:.3s;">Privacy Policy</a>
        &nbsp;·&nbsp;
        <a href="refund.html" style="color:rgba(255,255,255,.35);transition:.3s;">Refund Policy</a>
      </span>
    </div>
  </div>
</footer>`;

// Inject nav & footer
document.addEventListener('DOMContentLoaded', () => {
  const navPlaceholder = document.getElementById('nav-placeholder');
  if (navPlaceholder) navPlaceholder.innerHTML = NAV_HTML;

  const footerPlaceholder = document.getElementById('footer-placeholder');
  if (footerPlaceholder) footerPlaceholder.innerHTML = FOOTER_HTML;
});
