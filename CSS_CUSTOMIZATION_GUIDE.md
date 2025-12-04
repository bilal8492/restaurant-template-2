# TEMPLATE-2: KEY CSS CHANGES & COLOR REFERENCE

##  COLOR PALETTE

```css
/* Dark Theme Colors */
--color-dark-primary: #0a0e27;    /* Very dark background */
--color-dark-secondary: #1a1f3a;  /* Cards and sections */
--color-gold: #d4af37;            /* Primary accent */
--color-gold-light: #e5c158;      /* Lighter gold */
--color-text-light: #e8e8e8;      /* Primary text */
--color-text-muted: #b0b0b0;      /* Secondary text */
```

##  TYPOGRAPHY

**Fonts Used**:
- Display/Headings: Playfair Display (serif)
- Body/UI: Montserrat (sans-serif)

**Import (already in index.html)**:
```html
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=Montserrat:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```

##  KEY CSS SECTIONS

### Navigation Bar
- Background: #1a1f3a with gold border
- Logo color: #d4af37 (gold)
- Icons: Gold with hover glow effect
- Hover effects: Scale + shadow

### Hero Section
- Overlay: Dark gradient
- Text: White with gold tagline
- Badge: "Welcome to" in gold
- Buttons: Primary (gold) + Secondary (outlined)

### About Section
- Image frame: Dark background with overlay
- Highlights: Icons with gold color
- Cards: Dark with hover animation

### Menu Section
- Cards: #1a1f3a background
- Prices: Gold text
- Buttons: Gold gradient
- Hover: Scale up with shadow

### Gallery
- Grid: Responsive layout
- Borders: Gold on hover
- Images: Zoom effect on hover

### Contact
- Cards: 4-grid layout
- Icons: Large and gold
- Backgrounds: Dark theme

### Footer
- Multiple sections
- Gold headings
- Light text for body

##  RESPONSIVE BREAKPOINTS

```css
/* Desktop: 1200px+ */
/* Tablet: 768px - 1024px */
/* Mobile: 480px - 768px */
/* Extra Small: < 480px */
```

##  ANIMATIONS USED

1. **fadeIn** - Modal and overlay appearance
2. **fadeInUp** - Hero content entry
3. **cartBounce** - Shopping cart count
4. **slideInUp** - Scroll animation
5. **transitions** - Hover effects (0.3s smooth)

##  CUSTOMIZATION QUICK GUIDE

### Change Accent Color
Find and replace:
- #d4af37 (gold primary)
- #e5c158 (gold light)

Example alternatives:
- Rose Gold: #d98880 + #e8b5b5
- Silver: #c0c0c0 + #e0e0e0
- Copper: #b87333 + #d4a574
- Emerald: #50c878 + #6fdc8c

### Change Background Darkness
Find and replace:
- #0a0e27 (primary dark)
- #1a1f3a (secondary dark)

Slightly lighter:
- #0f1535 + #1f2847

More blue tone:
- #0a1028 + #1a2035

### Adjust Font Sizes
Look for:
- .hero-title: 4.5rem (hero heading)
- .section-title: 3rem (section headings)
- .menu-item-name: 1.3rem (menu item names)
- body: 1rem (default text)

##  MOBILE OPTIMIZATIONS

- Hamburger menu: Active on tablets (< 1024px)
- Single column: Grids convert to 1fr below 768px
- Reduced padding: 2.5rem on mobile vs 6rem desktop
- Responsive images: 100% width with max-width
- Touch targets: Minimum 44px for buttons

##  BROWSER COMPATIBILITY

- Modern browsers (Chrome, Firefox, Safari, Edge)
- CSS Grid: Full support
- Flexbox: Full support
- Gradient: Full support
- Animation: Full support
- Google Fonts: Loaded from CDN

##  PERFORMANCE

- CSS: ~22KB (unminified)
- Images: From external URLs
- Fonts: Google Fonts CDN
- JavaScript: Vanilla JS, no framework overhead
- Loading: Fast and lightweight

