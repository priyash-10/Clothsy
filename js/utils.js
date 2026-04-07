/* 
   ADDITIONAL UTILITIES & STATUS PAGE
   */

class BaseComponent {
  constructor(selector) {
    this.element = document.querySelector(selector);
    if (!this.element) {
      console.warn(`Element not found: ${selector}`);
    }
  }

  show() {
    if (this.element) this.element.style.display = 'block';
  }

  hide() {
    if (this.element) this.element.style.display = 'none';
  }

  toggle() {
    if (this.element) this.element.style.display === 'none' ? this.show() : this.hide();
  }

  addClass(className) {
    if (this.element) this.element.classList.add(className);
  }

  removeClass(className) {
    if (this.element) this.element.classList.remove(className);
  }

  hasClass(className) {
    return this.element ? this.element.classList.contains(className) : false;
  }
}

class Modal extends BaseComponent {
  constructor(selector) {
    super(selector);
    this.setupEventListeners();
  }

  setupEventListeners() {
    const closeBtn = this.element?.querySelector('.modal-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => this.close());
    }
  }

  open() {
    this.show();
    this.addClass('active');
    document.body.style.overflow = 'hidden';
  }

  close() {
    this.hide();
    this.removeClass('active');
    document.body.style.overflow = 'auto';
  }
}

class Notification {
  static show(message, type = 'success', duration = 3000) {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
      position: fixed;
      top: 100px;
      right: 20px;
      background: ${type === 'success' ? 'var(--primary-color)' : type === 'error' ? 'var(--accent-color)' : '#ffc107'};
      color: white;
      padding: 1rem 1.5rem;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      z-index: 2000;
      animation: slideInLeft 0.3s ease-out;
      max-width: 400px;
      word-wrap: break-word;
    `;

    document.body.appendChild(notification);

    if (duration > 0) {
      setTimeout(() => {
        notification.style.animation = 'slideInLeft 0.3s ease-out reverse';
        setTimeout(() => notification.remove(), 300);
      }, duration);
    }

    return notification;
  }

  static success(message, duration = 3000) {
    return this.show(message, 'success', duration);
  }

  static error(message, duration = 3000) {
    return this.show(message, 'error', duration);
  }

  static warning(message, duration = 3000) {
    return this.show(message, 'warning', duration);
  }
}

class LocalStorage {
  static set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error('LocalStorage failed:', e);
    }
  }

  static get(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (e) {
      console.error('LocalStorage failed:', e);
      return defaultValue;
    }
  }

  static remove(key) {
    try {
      localStorage.removeItem(key);
    } catch (e) {
      console.error('LocalStorage failed:', e);
    }
  }

  static clear() {
    try {
      localStorage.clear();
    } catch (e) {
      console.error('LocalStorage failed:', e);
    }
  }
}

class API {
  static async get(url) {
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return await response.json();
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  static async post(url, data) {
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return await response.json();
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }
}

class Logger {
  static info(message, data = null) {
    console.log(`[INFO] ${message}`, data || '');
  }

  static warn(message, data = null) {
    console.warn(`[WARN] ${message}`, data || '');
  }

  static error(message, error = null) {
    console.error(`[ERROR] ${message}`, error || '');
  }

  static debug(message, data = null) {
    if (process.env.NODE_ENV === 'development') {
      console.debug(`[DEBUG] ${message}`, data || '');
    }
  }
}

// Export for use in other files
window.AppUtils = {
  BaseComponent,
  Modal,
  Notification,
  LocalStorage,
  API,
  Logger
};
window.AppUtils.EXCHANGE_RATE = 82; 
window.AppUtils.CURRENCY_SYMBOL = '₹';
window.AppUtils.formatPriceINR = function(usdAmount) {
  const inr = Number(usdAmount || 0) * this.EXCHANGE_RATE;
  return `${this.CURRENCY_SYMBOL}${inr.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};
