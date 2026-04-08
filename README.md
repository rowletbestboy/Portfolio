# Modern Portfolio Website

A modern, responsive portfolio website built with HTML, CSS, and JavaScript featuring animated backgrounds, glass morphism effects, and smooth interactions.

## 🚀 Features

### Design & UI
- **Animated Gradient Backgrounds**: Floating spheres and shapes with smooth animations
- **Glass Morphism**: Modern navigation with backdrop blur effects
- **Responsive Design**: Mobile-first approach with adaptive layouts
- **Dark/Light Mode**: Theme toggle with smooth transitions
- **Modern Typography**: Inter font family with proper hierarchy

### Interactive Elements
- **Typewriter Effect**: Dynamic text animation in hero section
- **Smooth Scrolling**: Enhanced navigation with active states
- **Mobile Menu**: Hamburger menu with smooth animations
- **Scroll Animations**: Elements animate in on scroll
- **Hover Effects**: Interactive cards and buttons with transforms

### Functionality
- **Contact Form**: Pre-filled email client integration
- **Scroll to Top**: Floating button that appears on scroll
- **Keyboard Navigation**: Full accessibility support
- **Performance Optimized**: Debounced scroll events and efficient animations

## 📁 Project Structure

```
portfolio/
├── index.html          # Main HTML file
├── styles.css          # Modern CSS with animations
├── script.js           # Interactive JavaScript
├── asset/
│   ├── img/            # Profile and project images
│   └── Sergrudolf Arago CV.pdf
└── README.md           # This file
```

## 🛠️ Setup Instructions

### Prerequisites
- Modern web browser
- Local server (Python, Node.js, or any HTTP server)

### Running Locally

1. **Clone or download** the project files

2. **Add your profile image**:
   - Place your profile photo in `asset/img/`
   - Name it `profile.jpg` or `profile.png`
   - Recommended size: 400x400px or larger

3. **Add project images**:
   - Place project screenshots in `asset/img/projects/`
   - Update the project links in `index.html`

4. **Start a local server**:
   ```bash
   # Using Python
   python -m http.server 8000

   # Using Node.js
   npx http-server

   # Using PHP
   php -S localhost:8000
   ```

5. **Open in browser**: `http://localhost:8000`

## 🎨 Customization

### Colors
Edit CSS variables in `styles.css`:
```css
:root {
    --primary: #6366f1;      /* Main brand color */
    --secondary: #8b5cf6;    /* Secondary color */
    --accent: #ec4899;       /* Accent color */
    /* ... other variables */
}
```

### Content
Update personal information in `index.html`:
- Hero section: Name, title, description
- About section: Personal details and highlights
- Skills section: Add/remove skill categories
- Projects section: Update project details and links
- Contact section: Update social links and email

### Animations
Modify animation timings in CSS:
```css
--transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
--transition-fast: all 0.15s cubic-bezier(0.4, 0, 0.2, 1);
```

## 📱 Responsive Breakpoints

- **Desktop**: > 1024px
- **Tablet**: 768px - 1024px
- **Mobile**: < 768px
- **Small Mobile**: < 480px

## 🌟 Key Features Explained

### Animated Background
- Floating gradient spheres with blur effects
- Subtle shape animations for visual interest
- Performance optimized with CSS transforms

### Glass Morphism Navigation
- Backdrop blur effect
- Semi-transparent background
- Smooth border transitions

### Typewriter Effect
- Cycles through multiple titles
- Realistic typing and deleting animation
- Configurable text array in JavaScript

### Mobile-First Design
- Hamburger menu for mobile
- Touch-friendly button sizes
- Optimized layouts for all screen sizes

## 🔧 Technical Details

### CSS Architecture
- CSS Variables for theming
- Modular component styles
- Responsive grid layouts
- Smooth transitions throughout

### JavaScript Features
- ES6+ class-based architecture
- Intersection Observer for animations
- Debounced scroll events
- Keyboard accessibility

### Performance Optimizations
- CSS transforms for animations
- Efficient event listeners
- Minimal DOM queries
- Optimized images and assets

## 🚀 Deployment

### GitHub Pages
1. Push to GitHub repository
2. Go to Settings > Pages
3. Select main branch as source
4. Access at `https://username.github.io/repository`

### Netlify/Vercel
1. Connect GitHub repository
2. Deploy automatically
3. Custom domain support

### Traditional Hosting
1. Upload files to web server
2. Ensure HTTPS support
3. Test all functionality

## 📞 Contact Form

The contact form uses `mailto:` links to open the user's email client with pre-filled content. This approach:
- Works without backend/server
- Respects user privacy
- Allows customization of email content

## 🎯 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

---

**Built with ❤️ using modern web technologies**