'use client';

import React from 'react';

interface RestaurantData {
  restaurant: {
    name: string;
    tagline: string;
    heroImage?: string;
  };
}

interface HeroProps {
  restaurantData: RestaurantData | null;
}

export const Hero: React.FC<HeroProps> = ({ restaurantData }) => {
  const heroImage = restaurantData?.restaurant.heroImage ||
    'https://plus.unsplash.com/premium_photo-1673108852141-e8c3c22a4a22?w=1200&auto=format&fit=crop&q=80';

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
    <section
      id="hero"
      className="hero"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <div className="hero-badge">Welcome to</div>
        <h1 className="hero-title">{restaurantData?.restaurant.name || 'Restaurant Name'}</h1>
        <p className="hero-tagline">
          {restaurantData?.restaurant.tagline || 'Authentic Flavours, Made Fresh'}
        </p>
        <div className="hero-buttons">
          <a href="#menu" className="cta-button primary" onClick={smoothScroll}>
            Explore Menu
          </a>
          <a href="#contact" className="cta-button secondary" onClick={smoothScroll}>
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
};
