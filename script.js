/* ============================================
   HANDY CHIKZ — Global JavaScript
   ============================================ */

// ── Cart State ──────────────────────────────
const cart = {
  items: JSON.parse(localStorage.getItem('hc_cart') || '[]'),

  save() {
    localStorage.setItem('hc_cart', JSON.stringify(this.items));
    this.updateBadge();
  },

  add(product) {
    const existing = this.items.find(i => i.id === product.id && i.size === product.size && i.color === product.color);
    if (existing) {
      existing.qty++;
    } else {
      this.items.push({ ...product, qty: 1 });
    }
    this.save();
    showToast(`✨ ${product.name} added to cart!`);
  },

  remove(index) {
    this.items.splice(index, 1);
    this.save();
  },

  updateQty(index, qty) {
    if (qty < 1) return this.remove(index);
    this.items[index].qty = qty;
    this.save();
  },

  total() {
    return this.items.reduce((sum, i) => sum + i.price * i.qty, 0);
  },

  count() {
    return this.items.reduce((sum, i) => sum + i.qty, 0);
  },

  updateBadge() {
    document.querySelectorAll('.cart-count').forEach(el => {
      el.textContent = this.count();
      el.style.display = this.count() > 0 ? 'flex' : 'none';
    });
  }
};

// ── Toast ────────────────────────────────────
function showToast(msg) {
  let toast = document.getElementById('global-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'global-toast';
    toast.className = 'toast';
    toast.innerHTML = `<span class="toast-icon">🌸</span><span id="toast-msg"></span>`;
    document.body.appendChild(toast);
  }
  document.getElementById('toast-msg').textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ── Hamburger Menu ───────────────────────────
function initHamburger() {
  const btn = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  if (!btn || !mobileNav) return;
  btn.addEventListener('click', () => {
    mobileNav.classList.toggle('open');
    btn.classList.toggle('open');
  });
}

// ── Active Nav Link ──────────────────────────
function setActiveNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
}

// ── Add to Cart Buttons ──────────────────────
function initAddToCart() {
  document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.product-card');
      if (!card) return;
      const product = {
        id: card.dataset.id || Math.random().toString(36).slice(2),
        name: card.dataset.name || card.querySelector('.product-name')?.textContent || 'Item',
        price: parseFloat(card.dataset.price) || 0,
        size: 'M',
        color: 'As shown',
        emoji: card.querySelector('.product-img')?.textContent?.trim() || '👗',
      };
      cart.add(product);
    });
  });
}

// ── Animate on Scroll ────────────────────────
function initScrollAnimations() {
  const els = document.querySelectorAll('[data-animate]');
  if (!els.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('animate-up');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  els.forEach(el => obs.observe(el));
}

// ── Filter Buttons ───────────────────────────
function initFilters() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const parent = btn.closest('.filter-bar');
      parent?.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      document.querySelectorAll('.product-card').forEach(card => {
        if (!filter || filter === 'all') {
          card.style.display = '';
        } else {
          card.style.display = card.dataset.category === filter ? '' : 'none';
        }
      });
    });
  });
}

// ── Size Chart Modal ─────────────────────────
function initSizeChartModal() {
  document.querySelectorAll('.size-chart-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById('size-chart-modal')?.classList.add('open');
    });
  });
  document.querySelectorAll('.modal-close, .size-chart-modal-overlay').forEach(el => {
    el.addEventListener('click', (e) => {
      if (e.target === el) {
        document.getElementById('size-chart-modal')?.classList.remove('open');
      }
    });
  });
}

// ── Color Swatches ───────────────────────────
function initColorSwatches() {
  document.querySelectorAll('.color-swatch').forEach(swatch => {
    swatch.addEventListener('click', () => {
      const group = swatch.closest('.color-palette');
      group?.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('selected'));
      swatch.classList.add('selected');

      const name = swatch.getAttribute('title') || 'Selected';
      const color = swatch.style.background;
      const display = swatch.closest('.color-tool')?.querySelector('.selected-color-display');
      if (display) {
        display.querySelector('.selected-color-box').style.background = color;
        display.querySelector('.selected-color-name').textContent = name;
      }
    });
  });
}

// ── Size Options ─────────────────────────────
function initSizeOptions() {
  document.querySelectorAll('.size-option').forEach(opt => {
    opt.addEventListener('click', () => {
      const group = opt.closest('.size-options');
      group?.querySelectorAll('.size-option').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
    });
  });
}

// ── Init ─────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  cart.updateBadge();
  initHamburger();
  setActiveNav();
  initAddToCart();
  initScrollAnimations();
  initFilters();
  initSizeChartModal();
  initColorSwatches();
  initSizeOptions();
});
