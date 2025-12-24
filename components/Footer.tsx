'use client';

import React from 'react';

interface RestaurantData {
  restaurant: {
    name: string;
    hours: {
      monFri: string;
      satSun: string;
    };
  };
}

interface FooterProps {
  restaurantData: RestaurantData | null;
}

export const Footer: React.FC<FooterProps> = ({ restaurantData }) => {
  const { restaurant } = restaurantData || {};

  const smoothScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const href = e.currentTarget.getAttribute('href');
    if (href?.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h4>{restaurant?.name || 'Restaurant Name'}</h4>
            <p>Bringing authentic flavors to your table since 2015.</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li>
                <a href="#hero" onClick={smoothScroll}>
                  Home
                </a>
              </li>
              <li>
                <a href="#menu" onClick={smoothScroll}>
                  Menu
                </a>
              </li>
              <li>
                <a href="#gallery" onClick={smoothScroll}>
                  Gallery
                </a>
              </li>
              <li>
                <a href="#contact" onClick={smoothScroll}>
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Hours</h4>
            <p>
              Mon-Fri: {restaurant?.hours?.monFri || 'Loading...'}
              <br />
              Sat-Sun: {restaurant?.hours?.satSun || 'Loading...'}
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 {restaurant?.name || 'Restaurant'}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
