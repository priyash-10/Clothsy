/* 
   MAIN INITIALIZATION & UTILITIES
   */

class App {
  constructor() {
    this.init();
  }

  init() {
    this.setupScrollToTop();
    this.setupSmoothScroll();
    this.setupAnimationsOnScroll();
    this.setupHeroCTAs();
    this.initPage();
  }

  setupScrollToTop() {
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.innerHTML = '↑';
    scrollTopBtn.className = 'scroll-to-top';
    scrollTopBtn.style.cssText = `
      position: fixed;
      bottom: 30px;
      right: 30px;
      width: 50px;
      height: 50px;
      border-radius: 50%;
      background: var(--primary-color);
      color: white;
      border: none;
      cursor: pointer;
      opacity: 0;
      visibility: hidden;
      transition: all 0.3s ease;
      z-index: 500;
      font-size: 1.5rem;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `;

    document.body.appendChild(scrollTopBtn);

    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        scrollTopBtn.style.opacity = '1';
        scrollTopBtn.style.visibility = 'visible';
      } else {
        scrollTopBtn.style.opacity = '0';
        scrollTopBtn.style.visibility = 'hidden';
      }
    });

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });
  }

  setupAnimationsOnScroll() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in-up');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    document.querySelectorAll('.product-card, .section-header').forEach(el => {
      observer.observe(el);
    });
  }

  initPage() {
    console.log('E-commerce website loaded successfully!');
  }

  setupHeroCTAs() {
    const scrollToFeatured = () => {
      const target = document.querySelector('#featured');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    const ensureProductsReady = (cb) => {
      if (window.products) return cb();
      let attempts = 0;
      const iv = setInterval(() => {
        attempts += 1;
        if (window.products || attempts > 20) {
          clearInterval(iv);
          cb();
        }
      }, 50);
    };

    const shopNowBtn = document.querySelector('.hero .cta-button:not(.secondary)');
    const viewCollectionBtn = document.querySelector('.hero .cta-button.secondary');

    if (shopNowBtn) {
      shopNowBtn.addEventListener('click', (e) => {
        e.preventDefault();
        ensureProductsReady(() => {
          if (window.products && window.products.isShowingAll) {
            window.products.toggleViewAll();
          }
          scrollToFeatured();
        });
      });
    }

    if (viewCollectionBtn) {
      viewCollectionBtn.addEventListener('click', (e) => {
        e.preventDefault();
        ensureProductsReady(() => {
          if (window.products && !window.products.isShowingAll) {
            window.products.toggleViewAll();
          }
          scrollToFeatured();
        });
      });
    }
  }
}
document.addEventListener('DOMContentLoaded', () => {
  new App();
});

// Utility functions
const Utils = {
  formatPrice: (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  },

  debounce: (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },

  throttle: (func, limit) => {
    let inThrottle;
    return function(...args) {
      if (!inThrottle) {
        func.apply(this, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  },

  getQueryParam: (param) => {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
  }
};
