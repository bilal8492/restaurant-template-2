#  TEMPLATE-2: CODE SAMPLES & REFERENCE

## Quick File Reference

###  index.html - Key Changes

**Added Google Fonts**:
```html
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=Montserrat:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```

**Enhanced Logo**:
```html
<div class="nav-logo" id="navLogo">
    <span class="logo-icon"></span>
    <span class="logo-text">Restaurant</span>
</div>
```

**Hero Section**:
```html
<div class="hero-badge">Welcome to</div>
<h1 id="heroTitle" class="hero-title">Restaurant Name</h1>
<p id="heroTagline" class="hero-tagline">Authentic Flavours, Made Fresh</p>
<div class="hero-buttons">
    <a href="#menu" class="cta-button primary">Explore Menu</a>
    <a href="#contact" class="cta-button secondary">Get in Touch</a>
</div>
```

**About Section**:
```html
<div class="image-frame">
    <img src="..." alt="About Us">
    <div class="image-overlay"></div>
</div>
<div class="about-highlights">
    <div class="highlight">
        <i class="fas fa-leaf"></i>
        <span>Fresh Ingredients</span>
    </div>
    <!-- More highlights -->
</div>
```

**Contact Cards**:
```html
<div class="contact-grid">
    <div class="contact-card">
        <div class="contact-icon">
            <i class="fas fa-map-marker-alt"></i>
        </div>
        <h3>Address</h3>
        <p id="contactAddress">Loading...</p>
    </div>
    <!-- More contact cards -->
</div>
```

---

##  style.css - Key Styles

### Color Variables
```css
/* Primary Colors */
#0a0e27  /* Very dark background */
#1a1f3a  /* Dark blue (cards) */
#d4af37  /* Luxurious gold */
#e5c158  /* Light gold */

/* Text Colors */
#e8e8e8  /* Light gray text */
#b0b0b0  /* Muted gray text */
```

### Font Stack
```css
body {
    font-family: 'Montserrat', sans-serif;
}

h1, h2, h3, .section-title {
    font-family: 'Playfair Display', serif;
}
```

### Navigation
```css
.navbar {
    background: #1a1f3a;
    border-bottom: 1px solid rgba(212, 175, 55, 0.2);
}

.nav-logo {
    color: #d4af37;
    font-family: 'Playfair Display', serif;
}

.nav-link::after {
    background: linear-gradient(90deg, #d4af37, #e5c158);
}
```

### CTA Buttons
```css
.cta-button.primary {
    background: linear-gradient(135deg, #d4af37 0%, #e5c158 100%);
    color: #0a0e27;
    box-shadow: 0 4px 20px rgba(212, 175, 55, 0.4);
}

.cta-button.secondary {
    background: transparent;
    border: 2px solid #d4af37;
    color: #d4af37;
}
```

### Menu Items
```css
.menu-item {
    background: #1a1f3a;
    border: 1px solid rgba(212, 175, 55, 0.1);
}

.menu-item:hover {
    transform: translateY(-8px);
    border-color: #d4af37;
    box-shadow: 0 10px 30px rgba(212, 175, 55, 0.2);
}

.menu-item-name {
    color: #d4af37;
    font-family: 'Playfair Display', serif;
}
```

### Contact Cards
```css
.contact-card {
    background: #1a1f3a;
    border: 1px solid rgba(212, 175, 55, 0.1);
}

.contact-icon {
    font-size: 2.5rem;
    color: #d4af37;
}

.contact-card:hover {
    transform: translateY(-5px);
    border-color: #d4af37;
}
```

### Social Icons
```css
.social-icon {
    background: #0a0e27;
    border: 2px solid #d4af37;
    color: #d4af37;
}

.social-icon:hover {
    background: #d4af37;
    color: #0a0e27;
    transform: scale(1.15) translateY(-5px);
}
```

---

##  JavaScript - No Changes

All JavaScript functionality remains intact:
- `script.js` is identical to original
- All selectors work with new HTML
- No modifications needed

Key JavaScript functions still available:
- `loadData()` - Loads from data.json
- `initializeMenu()` - Sets up menu
- `addToCart()` - Shopping cart
- `filterMenu()` - Category filtering
- `setupSearch()` - Search functionality
- `setupNavigation()` - Mobile menu
- `setupDarkMode()` - Theme toggle

---

##  HTML Structure Changes

### Before (Original)
```html
<h2 class="section-title">About Us</h2>
<div class="about-content">
    <div class="about-text">...</div>
    <div class="about-image">...</div>
</div>
```

### After (Template-2)
```html
<div class="section-header">
    <h2 class="section-title">About Us</h2>
    <div class="title-decoration"></div>
</div>
<div class="about-content">
    <div class="about-image">
        <div class="image-frame">
            <img src="..." alt="About Us">
            <div class="image-overlay"></div>
        </div>
    </div>
    <div class="about-text">
        <h3>Our Story</h3>
        <p>...</p>
        <div class="about-highlights">
            <div class="highlight">...</div>
        </div>
    </div>
</div>
```

---

##  Visual Comparisons

### Navigation
| Element | Original | Template-2 |
|---------|----------|-----------|
| Background | Gradient blue | Solid dark blue |
| Logo | White | Gold |
| Link underline | Red | Gold gradient |
| Hover effect | Scale | Scale + glow |

### Hero Section
| Element | Original | Template-2 |
|---------|----------|-----------|
| Title color | White | White |
| Tagline color | White | Gold |
| Button primary | Red gradient | Gold gradient |
| Button secondary | Red | Gold outlined |

### Cards
| Element | Original | Template-2 |
|---------|----------|-----------|
| Background | Light | Dark |
| Border | None | Subtle gold |
| Text color | Dark | Light |
| Accent | Red | Gold |
| Hover | Subtle | Pronounced |

---

##  Performance Metrics

- **HTML**: 9.8 KB
- **CSS**: 21.7 KB
- **JavaScript**: 22.0 KB (unchanged)
- **Total**: ~53 KB (without images)

All files are minifiable for production:
- CSS can be minified to ~15 KB
- Total production: ~40 KB

---

##  Responsive Design Details

### Desktop (1200px+)
```css
.menu-grid {
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
}

.about-content {
    grid-template-columns: 1fr 1fr;
}
```

### Tablet (768px - 1024px)
```css
.menu-grid {
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
}

.about-content {
    grid-template-columns: 1fr;
}
```

### Mobile (480px - 768px)
```css
.nav-menu {
    position: absolute;
    left: -100%;
    flex-direction: column;
}

.hamburger {
    display: flex;
}

.menu-grid {
    grid-template-columns: 1fr;
}
```

### Extra Small (< 480px)
```css
.logo-text {
    display: none;  /* Show only icon */
}

section {
    padding: 2.5rem 0;  /* Reduced padding */
}
```

---

##  Customization Examples

### Change Gold to Silver
```css
/* Find all instances of: */
#d4af37  /* Gold */
#e5c158  /* Light gold */

/* Replace with: */
#c0c0c0  /* Silver */
#e0e0e0  /* Light silver */
```

### Make Dark Lighter
```css
/* Find: */
#0a0e27  /* Very dark */
#1a1f3a  /* Dark blue */

/* Replace with: */
#1a2555  /* Lighter dark blue */
#2a3570  /* Lighter secondary */
```

### Adjust Spacing
```css
/* Decrease padding: */
section {
    padding: 4rem 0;  /* Was 6rem */
}

/* Decrease gaps: */
.menu-grid {
    gap: 1.5rem;  /* Was 2.5rem */
}
```

---

##  Quality Metrics

-  100% Feature Parity with Original
-  Modern CSS Grid Layout
-  Flexbox Responsive Design
-  Mobile-First Approach
-  Premium Typography
-  Luxury Dark Theme
-  Gold Accent System
-  Enhanced Animations
-  Better Accessibility
-  Improved Contrast
-  No Breaking Changes
-  All Selectors Compatible

---

##  Next Steps for Deployment

1. **Test Locally**:
   ```powershell
   cd C:\Users\mbila\OneDrive\Desktop\Bilal\template-2
   python -m http.server 8000
   ```

2. **Customize data.json**:
   - Update restaurant name
   - Add your contact info
   - Update menu items
   - Add social links

3. **Add Images**:
   - Create `images/` folder
   - Add hero.jpg, about.jpg
   - Add menu item images
   - Add gallery images

4. **Deploy**:
   - Push to GitHub
   - Deploy to Netlify
   - Or use web host of choice

5. **Monitor**:
   - Check analytics
   - Track user engagement
   - Monitor performance

---

##  Support Resources

- **Customize Colors**: See CSS_CUSTOMIZATION_GUIDE.md
- **Image Setup**: See IMAGES_SETUP.md (in parent folder)
- **Deployment**: See DEPLOYMENT_GUIDE.md (in parent folder)
- **HTML Structure**: This document

Enjoy your premium dark-themed restaurant website!

