// D'Amore Enterprises — Main JS

document.addEventListener('DOMContentLoaded', () => {

  // ── MOBILE HAMBURGER ──
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const spans = hamburger.querySelectorAll('span');
      hamburger.classList.toggle('active');
    });
    document.addEventListener('click', e => {
      if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove('open');
      }
    });
  }

  // ── STICKY HEADER SHADOW ──
  const header = document.getElementById('header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.style.boxShadow = window.scrollY > 10
        ? '0 2px 30px rgba(0,0,0,0.4)'
        : '0 2px 20px rgba(0,0,0,0.3)';
    });
  }

  // ── SCROLL ANIMATIONS ──
  const animatable = [
    '.service-card', '.why-feature', '.review-card',
    '.county-item', '.stat-item', '.value-card', '.cred-card',
    '.security-feature-card', '.gallery-item', '.timeline-item',
    '.book-step', '.contact-info-item'
  ];
  animatable.forEach(sel => {
    document.querySelectorAll(sel).forEach(el => el.classList.add('fade-in'));
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05, rootMargin: '0px 0px 50px 0px' });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

  // ── ACTIVE NAV LINK ──
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // ── GALLERY FILTER ──
  const filterBtns = document.querySelectorAll('.gallery-filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  if (filterBtns.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.dataset.filter;
        galleryItems.forEach(item => {
          const cats = (item.dataset.category || '').split(/\s+/);
          if (cat === 'all' || cats.includes(cat)) {
            item.style.display = '';
            item.style.opacity = '1';
            item.style.pointerEvents = '';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }

  // ── CONTACT FORM ──
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const formLoadedAt = Date.now();
    contactForm.addEventListener('submit', async e => {
      e.preventDefault();
      const oldErr = contactForm.querySelector('.form-error-msg');
      if (oldErr) oldErr.remove();

      // Anti-spam: honeypot + minimum 3-second human fill check
      const data = Object.fromEntries(new FormData(contactForm));
      if (data._gotcha || (Date.now() - formLoadedAt) < 3000) {
        contactForm.innerHTML = '<div style="text-align:center;padding:40px 0;"><p style="color:var(--text-muted);">Thank you for your submission.</p></div>';
        return;
      }

      const btn = contactForm.querySelector('[type="submit"]');
      const originalText = btn.textContent;
      btn.textContent = 'Sending...';
      btn.disabled = true;

      // Use Formspree for form submissions (no backend needed)
      try {
        const res = await fetch('https://formspree.io/f/mlgoyjal', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(data)
        });
        if (res.ok) {
          contactForm.innerHTML = `
            <div style="text-align:center;padding:40px 0;">
              <div style="font-size:3rem;margin-bottom:16px;">✅</div>
              <h3 style="font-family:var(--font-display);color:var(--navy);font-size:1.8rem;margin-bottom:8px;">Quote Request Received!</h3>
              <p style="color:var(--text-muted);">We'll get back to you within 2 business hours.<br>For emergencies, call <a href="tel:9193667695" style="color:var(--orange);font-weight:700;">(919) 366-7695</a>.</p>
            </div>`;
        } else {
          throw new Error('Form submission failed');
        }
      } catch {
        btn.textContent = originalText;
        btn.disabled = false;
        const err = document.createElement('p');
        err.className = 'form-error-msg';
        err.style.cssText = 'color:#D32F2F;font-size:.85rem;margin-top:8px;text-align:center;';
        err.textContent = 'Something went wrong. Please call us directly at (919) 366-7695.';
        contactForm.appendChild(err);
      }
    });
  }

  // ── SMOOTH ANCHOR SCROLL ──
  document.querySelectorAll('a[href*="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const href = link.getAttribute('href');
      const [page, hash] = href.split('#');
      const currentPage = window.location.pathname.split('/').pop() || 'index.html';
      if (hash && (!page || page === currentPage)) {
        const target = document.getElementById(hash);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  // ── EMERGENCY BANNER CLOSE ──
  const banner = document.getElementById('emergencyBanner');
  if (banner) {
    // Auto-hide and re-show on scroll
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
      const current = window.scrollY;
      if (current > 200 && current > lastScroll) {
        banner.style.maxHeight = '0';
        banner.style.overflow = 'hidden';
        banner.style.transition = 'max-height 0.3s ease';
      } else if (current < lastScroll) {
        banner.style.maxHeight = '60px';
      }
      lastScroll = current;
    });
  }

});
