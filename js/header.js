/* 
   HEADER & NAVIGATION FUNCTIONALITY
  */

class Header {
  constructor() {
    this.hamburger = document.querySelector('.hamburger');
    this.navMenu = document.querySelector('.nav-menu');
    this.navLinks = document.querySelectorAll('.nav-link');
    this.cartBtn = document.querySelector('.cart-btn');
    
    this.init();
  }

  init() {

    if (this.hamburger) {
      this.hamburger.addEventListener('click', () => this.toggleMenu());
    }
    this.navLinks.forEach(link => {
      link.addEventListener('click', () => this.closeMenu());
    });

    this.updateActiveLink();
    window.addEventListener('scroll', () => this.updateActiveLink());
  }

  toggleMenu() {
    this.hamburger.classList.toggle('active');
    this.navMenu.classList.toggle('active');
  }

  closeMenu() {
    this.hamburger.classList.remove('active');
    this.navMenu.classList.remove('active');
  }

  updateActiveLink() {
    const scrollPosition = window.scrollY;
    
    this.navLinks.forEach(link => {
      link.classList.remove('active');
      
      const section = document.querySelector(link.getAttribute('href'));
      if (section) {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          link.classList.add('active');
        }
      }
    });
  }

  updateCartCount(count) {
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
      cartCount.textContent = count;
      if (count > 0) {
        cartCount.style.display = 'flex';
      } else {
        cartCount.style.display = 'none';
      }
    }
  }
}

// Initialize header
document.addEventListener('DOMContentLoaded', () => {
  new Header();
});
