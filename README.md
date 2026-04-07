# Clothsy - E-Commerce Fashion Platform

> **Trends at your Doorstep**

A modern, responsive e-commerce web application for shopping clothing and fashion items with an intuitive user interface.

## 🌟 Features

- **Product Catalog** - Browse a wide variety of clothing items with detailed product information
- **Shopping Cart** - Add/remove items and manage your purchases
- **Dark/Light Theme** - Toggle between dark and light modes for comfortable browsing
- **Responsive Design** - Fully responsive layout that works on desktop, tablet, and mobile devices
- **User Profile** - User account management interface
- **Navigation Menu** - Easy-to-use navigation with mobile hamburger menu
- **Product Reviews** - View ratings and customer reviews
- **Multiple Categories** - Shop by clothing categories
- **Search & Filter** - Find products by tags, category, and brand

## 📁 Project Structure

```
Pbel Final Project/
├── index.html              # Main HTML file
├── script.js               # Main JavaScript initialization
├── style.css               # Main stylesheet
├── assets/                 # Image and media assets
├── js/                     # JavaScript modules
│   ├── cart.js            # Shopping cart functionality
│   ├── header.js          # Header and navigation logic
│   ├── main.js            # Main application logic
│   ├── modal.js           # Modal dialogs
│   ├── products.js        # Product data and management
│   ├── theme.js           # Dark/light theme toggle
│   └── utils.js           # Utility functions
└── styles/                # CSS stylesheets
    ├── cart.css           # Cart styles
    ├── footer.css         # Footer styles
    ├── global.css         # Global styles
    ├── header.css         # Header styles
    ├── hero.css           # Hero section styles
    ├── products.css       # Products section styles
    └── sections.css       # Section styles
```

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No additional installations required!

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/clothsy.git
   cd clothsy
   ```

2. **Open the application:**
   - Simply open `index.html` in your web browser
   - Or serve the files using a local server:
     ```bash
     # Using Python 3
     python -m http.server 8000
     
     # Using Python 2
     python -m SimpleHTTPServer 8000
     
     # Using npm http-server
     npx http-server
     ```

3. **Access the application:**
   - Open your browser and navigate to `http://localhost:8000`

## 🛍️ How to Use

### Browsing Products
1. Navigate to the **Shop** section from the menu
2. View featured products on the home page
3. Click on a product to see detailed information including:
   - Product images
   - Price and ratings
   - Customer reviews
   - Available sizes/variants

### Shopping Cart
1. Click the **🛒 Cart icon** in the header
2. Add items from the product pages
3. View cart summary with item count
4. Proceed to checkout (feature ready for expansion)

### Theme Toggle
- Click the **🌙 Moon icon** in the header to switch between dark and light modes
- Your preference is saved for the session

### Navigation
- Use the **menu links** to navigate between sections:
  - Home
  - Shop (Featured products)
  - Blog
  - About
  - Contact
- On mobile devices, use the **hamburger menu** (☰) for navigation

## 🎨 Technology Stack

- **HTML5** - Semantic markup
- **CSS3** - Styling and responsive design
- **JavaScript (ES6+)** - Interactive functionality
- **Responsive Design** - Mobile-first approach

## 📱 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

## 🔧 Code Architecture

### JavaScript Modules

**cart.js** - Shopping cart management
```javascript
- Add items to cart
- Remove items from cart
- Update cart totals
- Display cart count badge
```

**products.js** - Product data and catalog
```javascript
- Product database (PRODUCTS array)
- Product filtering
- Product display logic
- Category and tag management
```

**header.js** - Navigation and header
```javascript
- Navigation menu handling
- Active link highlighting
- Mobile hamburger menu toggle
- Header functionality
```

**theme.js** - Theme management
```javascript
- Dark mode toggle
- Light mode toggle
- Theme persistence
- CSS class management
```

**main.js** - Application initialization
```javascript
- DOM content loading
- Component initialization
- Event listener setup
- Application startup
```

**modal.js** - Modal dialogs
```javascript
- Product detail modals
- User authentication modals
- Product preview functionality
```

**utils.js** - Utility functions
```javascript
- Helper functions
- Common operations
- Data transformations
```

## 🎯 Key Features in Detail

### Product Catalog
- Dynamic product display with images, names, prices, and ratings
- Products stored in `js/products.js`
- Easy to add new products by updating the PRODUCTS array

### Responsive Design
- Mobile-first CSS approach
- Utility classes for layout (flex, grid)
- Hamburger menu for mobile navigation
- Touch-friendly buttons and controls

### User Experience
- Smooth navigation between sections
- Visual feedback for user interactions
- Clear call-to-action buttons
- Intuitive cart management

## 🚀 Future Enhancements

- [ ] User authentication and login system
- [ ] Product search functionality
- [ ] Advanced filtering options
- [ ] Wishlist feature
- [ ] Product reviews and ratings submission
- [ ] Order tracking
- [ ] Payment integration
- [ ] Backend API integration
- [ ] Database integration
- [ ] Email notifications

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👤 Author

**Pbel Final Project Team**
- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com

## 📞 Support

If you have any questions or need support, please:
- Open an issue on GitHub
- Check the existing documentation
- Review the code comments for implementation details

## 🙏 Acknowledgments

- Thanks to all contributors
- Inspired by modern e-commerce platforms
- Built with ❤️ for great user experience

---

**Last Updated:** April 2026
**Version:** 1.0.0

For more information, visit the [project repository](https://github.com/yourusername/clothsy)
