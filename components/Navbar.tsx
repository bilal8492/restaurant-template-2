'use client';

import React, { useState, useEffect } from 'react';

interface RestaurantData {
  restaurant: {
    name: string;
  };
}

interface NavbarProps {
  restaurantData: RestaurantData | null;
}

export const Navbar: React.FC<NavbarProps> = ({ restaurantData }) => {
  const [darkMode, setDarkMode] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const savedDarkMode = localStorage.getItem('darkMode') === 'false' ? false : true;
    setDarkMode(savedDarkMode);
    if (!savedDarkMode) {
      document.body.classList.remove('dark-mode');
    } else {
      document.body.classList.add('dark-mode');
    }

    const updateCartCount = () => {
      const cart = JSON.parse(localStorage.getItem('restaurantCart') || '[]');
      const total = cart.reduce((sum: number, item: any) => sum + item.quantity, 0);
      setCartCount(total);
    };

    updateCartCount();
    window.addEventListener('cartUpdated', updateCartCount);

    return () => {
      window.removeEventListener('cartUpdated', updateCartCount);
    };
  }, []);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem('darkMode', String(newMode));
    if (!newMode) {
      document.body.classList.remove('dark-mode');
    } else {
      document.body.classList.add('dark-mode');
    }
  };

  const toggleCart = () => {
    const event = new CustomEvent('toggleCart');
    window.dispatchEvent(event);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const smoothScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const href = e.currentTarget.getAttribute('href');
    if (href?.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        closeMobileMenu();
      }
    }
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <span className="logo-icon">🍽️</span>
          <span className="logo-text">{restaurantData?.restaurant.name || 'Restaurant'}</span>
        </div>

        <ul className={`nav-menu ${mobileMenuOpen ? 'active' : ''}`}>
          <li className="nav-item">
            <a href="#hero" className="nav-link" onClick={smoothScroll}>
              Home
            </a>
          </li>
          <li className="nav-item">
            <a href="#about" className="nav-link" onClick={smoothScroll}>
              About
            </a>
          </li>
          <li className="nav-item">
            <a href="#menu" className="nav-link" onClick={smoothScroll}>
              Menu
            </a>
          </li>
          <li className="nav-item">
            <a href="#gallery" className="nav-link" onClick={smoothScroll}>
              Gallery
            </a>
          </li>
          <li className="nav-item">
            <a href="#contact" className="nav-link" onClick={smoothScroll}>
              Contact
            </a>
          </li>
        </ul>

        <div className="nav-icons">
          <button
            className="theme-toggle"
            onClick={toggleDarkMode}
            title="Toggle Dark/Light Mode"
          >
            <i className={`fas fa-${darkMode ? 'sun' : 'moon'}`}></i>
          </button>
          <button
            className="cart-icon"
            onClick={toggleCart}
            title="Shopping Cart"
          >
            <i className="fas fa-shopping-bag"></i>
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </button>
        </div>

        <div 
          className={`hamburger ${mobileMenuOpen ? 'active' : ''}`}
          onClick={toggleMobileMenu}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );
};
