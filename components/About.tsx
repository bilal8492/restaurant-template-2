'use client';

import React from 'react';

interface RestaurantData {
  restaurant: {
    about: string;
  };
}

interface AboutProps {
  restaurantData: RestaurantData | null;
}

export const About: React.FC<AboutProps> = ({ restaurantData }) => {
  const aboutImage = 'https://www.shutterstock.com/image-photo/new-york-ny-july-21-600nw-1781096567.jpg';

  return (
    <section id="about" className="about">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">About Us</h2>
          <div className="title-decoration"></div>
        </div>
        <div className="about-content">
          <div className="about-image">
            <div className="image-frame">
              <img src={aboutImage} alt="About Us" />
              <div className="image-overlay"></div>
            </div>
          </div>
          <div className="about-text">
            <h3>Our Story</h3>
            <p>{restaurantData?.restaurant.about || 'Loading...'}</p>
            <div className="about-highlights">
              <div className="highlight">
                <i className="fas fa-leaf"></i>
                <span>Fresh Ingredients</span>
              </div>
              <div className="highlight">
                <i className="fas fa-fire"></i>
                <span>Traditional Recipes</span>
              </div>
              <div className="highlight">
                <i className="fas fa-heart"></i>
                <span>Made with Love</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
