/* Modal handler for Blog / About / Contact quick views */
(function () {
  const modal = document.getElementById('page-modal');
  if (!modal) return;

  const overlay = modal.querySelector('.page-modal-overlay');
  const closeBtn = modal.querySelector('.page-modal-close');
  const titleEl = modal.querySelector('.page-modal-title');
  const contentEl = modal.querySelector('.page-modal-content');

  function openModal(title, html) {
    if (titleEl) titleEl.textContent = title;
    if (contentEl) contentEl.innerHTML = html;
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // Dismiss handlers
  overlay.addEventListener('click', closeModal);
  closeBtn.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
  });

  // Sample content
  const blogHTML = `
    <div class="post">
      <h3>Summer Trends 2026</h3>
      <small>May 12, 2026</small>
      <p>Discover the top picks for this summer's wardrobe—lightweight fabrics, bold colors, and effortless silhouettes.</p>
    </div>
    <div class="post">
      <h3>How to Style Oversized Blazers</h3>
      <small>Apr 28, 2026</small>
      <p>A practical guide to balancing proportions and creating polished looks with oversized outerwear.</p>
    </div>
    <div class="post">
      <h3>Behind the Scenes: Our Sourcing</h3>
      <small>Mar 19, 2026</small>
      <p>We partner with sustainable factories and artisans to craft pieces that last. Learn more about our process.</p>
    </div>
  `;

  const aboutHTML = `
    <p>Welcome to Cari — a premium fashion destination dedicated to quality, sustainability, and timeless design.</p>
    <p>Our mission is to bring thoughtfully curated pieces to wardrobes around the world while supporting ethical production.</p>
    <h4>Our Values</h4>
    <ul>
      <li>Quality Craftsmanship</li>
      <li>Sustainable Materials</li>
      <li>Transparent Sourcing</li>
      <li>Customer-First Service</li>
    </ul>
  `;

  const contactHTML = `
    <p>Reach out to us — we'd love to help!</p>
    <p><strong>Email:</strong> support@clothsy-fashion.com</p>
    <p><strong>Phone:</strong> +1 (555) 123-4567</p>
    <form id="contact-form">
      <div>
        <label for="contact-name">Full Name *</label>
        <input id="contact-name" name="name" type="text" placeholder="Enter your full name" required />
      </div>
      <div>
        <label for="contact-email">Email Address *</label>
        <input id="contact-email" name="email" type="email" placeholder="your.email@example.com" required />
      </div>
      <div>
        <label for="contact-message">Message *</label>
        <textarea id="contact-message" name="message" placeholder="Please tell us how we can help you..." required></textarea>
      </div>
      <div>
        <button type="submit" class="cta-button">Send Message</button>
      </div>
      <div id="contact-feedback" style="margin-top:0.75rem;color:var(--primary-color);display:none;"></div>
    </form>
  `;

  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (!href) return;

    if (href === '#blog') {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        openModal('Blog', blogHTML);
      });
    }

    if (href === '#about') {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        openModal('About Us', aboutHTML);
      });
    }

    if (href === '#contact') {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        openModal('Contact', contactHTML);
        setTimeout(() => {
          const form = document.getElementById('contact-form');
          if (!form) return;

          form.addEventListener('submit', (evt) => {
            evt.preventDefault();
            const name = form.name.value.trim();
            const email = form.email.value.trim();
            const message = form.message.value.trim();

            const entry = { name, email, message, date: new Date().toISOString() };
            const existing = JSON.parse(localStorage.getItem('contactMessages') || '[]');
            existing.push(entry);
            localStorage.setItem('contactMessages', JSON.stringify(existing));

            const feedback = document.getElementById('contact-feedback');
            if (feedback) {
              feedback.textContent = 'Thanks! Your message has been sent.';
              feedback.style.display = 'block';
            }

            form.reset();
          });
        }, 50);
      });
    }
  });

})();
