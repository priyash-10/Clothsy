/* 
   SHOPPING CART FUNCTIONALITY
   */

class ShoppingCart {
  constructor() {
    this.cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
    this.cartSidebar = document.querySelector('.cart-sidebar');
    this.cartOverlay = document.querySelector('.cart-overlay');
    this.cartBtn = document.querySelector('.cart-btn');
    this.cartClose = document.querySelector('.cart-close');
    this.cartItemsContainer = document.querySelector('.cart-items');
    this.cartSummary = document.querySelector('.cart-summary');
    this.header = null;

    this.init();
  }

  init() {
    // Cart button click
    if (this.cartBtn) {
      this.cartBtn.addEventListener('click', () => this.openCart());
    }

    // Close cart
    if (this.cartClose) {
      this.cartClose.addEventListener('click', () => this.closeCart());
    }

    if (this.cartOverlay) {
      this.cartOverlay.addEventListener('click', () => this.closeCart());
    }

    this.renderCart();
  }

  addItem(product) {
    const existingItem = this.cartItems.find(item => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      this.cartItems.push({
        ...product,
        quantity: 1
      });
    }

    this.saveCart();
    this.renderCart();
    this.showCartNotification('Product added to cart!');
  }

  removeItem(productId) {
    this.cartItems = this.cartItems.filter(item => item.id !== productId);
    this.saveCart();
    this.renderCart();
  }

  updateQuantity(productId, quantity) {
    const item = this.cartItems.find(item => item.id === productId);
    if (item) {
      item.quantity = Math.max(1, quantity);
      this.saveCart();
      this.renderCart();
    }
  }

  saveCart() {
    localStorage.setItem('cartItems', JSON.stringify(this.cartItems));
    this.updateHeader();
  }

  updateHeader() {
    const totalItems = this.cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const header = document.querySelector('.header');
    if (header && header.headerInstance) {
      header.headerInstance.updateCartCount(totalItems);
    }
    
    // Update cart count badge
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
      cartCount.textContent = totalItems;
    }
  }

  renderCart() {
    if (!this.cartItemsContainer) return;

    if (this.cartItems.length === 0) {
      this.cartItemsContainer.innerHTML = `
        <div class="cart-empty">
          <div class="cart-empty-icon">🛒</div>
          <p>Your cart is empty</p>
          <p style="font-size: 0.85rem; margin-top: 0.5rem;">Add some amazing products!</p>
        </div>
      `;
      this.renderSummary();
      return;
    }

    this.cartItemsContainer.innerHTML = this.cartItems.map(item => `
      <div class="cart-item" data-id="${item.id}">
        <div class="cart-item-image">
          <img src="${item.image}" alt="${item.name}">
        </div>
        <div class="cart-item-details">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-brand">${item.brand}</div>
          <div class="cart-item-price">${window.AppUtils && window.AppUtils.formatPriceINR ? window.AppUtils.formatPriceINR(item.price * item.quantity) : '$' + (item.price * item.quantity)}</div>
          <div class="cart-item-quantity">
            <button class="qty-btn minus" data-id="${item.id}">−</button>
            <span class="qty-display">${item.quantity}</span>
            <button class="qty-btn plus" data-id="${item.id}">+</button>
          </div>
        </div>
        <button class="remove-btn" data-id="${item.id}">✕</button>
      </div>
    `).join('');

    // Add event listeners
    document.querySelectorAll('.qty-btn.minus').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = Number(btn.dataset.id);
        const item = this.cartItems.find(i => i.id === id);
        if (!item) return;
        this.updateQuantity(id, item.quantity - 1);
      });
    });

    document.querySelectorAll('.qty-btn.plus').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = Number(btn.dataset.id);
        const item = this.cartItems.find(i => i.id === id);
        if (!item) return;
        this.updateQuantity(id, item.quantity + 1);
      });
    });

    document.querySelectorAll('.remove-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const id = Number(btn.dataset.id);
        this.removeItem(id);
      });
    });

    this.renderSummary();
  }

  renderSummary() {
    if (!this.cartSummary) return;

    const subtotal = this.cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1; // 10% tax
    const shipping = this.cartItems.length > 0 ? 10 : 0; // USD shipping default
    const total = subtotal + tax + shipping;

    const fmt = (val) => (window.AppUtils && window.AppUtils.formatPriceINR ? window.AppUtils.formatPriceINR(val) : '$' + (val).toFixed(2));

    this.cartSummary.innerHTML = `
      <div class="summary-row">
        <span>Subtotal:</span>
        <span>${fmt(subtotal)}</span>
      </div>
      <div class="summary-row">
        <span>Tax (10%):</span>
        <span>${fmt(tax)}</span>
      </div>
      <div class="summary-row">
        <span>Shipping:</span>
        <span>${fmt(shipping)}</span>
      </div>
      <div class="summary-row total">
        <span>Total:</span>
        <span>${fmt(total)}</span>
      </div>
      <button class="checkout-btn">Proceed to Checkout</button>
      <button class="continue-shopping-btn">Continue Shopping</button>
    `;

    // Add event listeners
    document.querySelector('.checkout-btn').addEventListener('click', () => {
      this.checkout();
    });

    document.querySelector('.continue-shopping-btn').addEventListener('click', () => {
      this.closeCart();
    });
  }

  openCart() {
    this.cartSidebar.classList.add('active');
    this.cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  closeCart() {
    this.cartSidebar.classList.remove('active');
    this.cartOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
  }

  checkout() {
    alert('Proceeding to checkout with ' + this.getTotalItems() + ' items!');

  }

  getTotalItems() {
    return this.cartItems.reduce((sum, item) => sum + item.quantity, 0);
  }

  showCartNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
      position: fixed;
      top: 100px;
      right: 20px;
      background: var(--primary-color);
      color: white;
      padding: 1rem 1.5rem;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      z-index: 2000;
      animation: slideInLeft 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.style.animation = 'slideInLeft 0.3s ease-out reverse';
      setTimeout(() => notification.remove(), 300);
    }, 2000);
  }
}

// Initialize cart
let shoppingCart;
document.addEventListener('DOMContentLoaded', () => {
  shoppingCart = new ShoppingCart();
});
