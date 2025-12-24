'use client';

import React from 'react';

interface RestaurantData {
  restaurant: {
    social: {
      instagram: string;
      whatsapp: string;
      facebook: string;
    };
  };
}

interface SocialMediaProps {
  restaurantData: RestaurantData | null;
}

export const SocialMedia: React.FC<SocialMediaProps> = ({ restaurantData }) => {
  const socialLinks = restaurantData?.restaurant.social || {};

  return (
    <section className="social-media">
      <div className="container">
        <h3>Follow Our Journey</h3>
        <div className="social-links">
          {socialLinks.instagram && (
            <a
              href={socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
              title="Instagram"
            >
              <i className="fab fa-instagram"></i>
            </a>
          )}
          {socialLinks.whatsapp && (
            <a
              href={socialLinks.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
              title="WhatsApp"
            >
              <i className="fab fa-whatsapp"></i>
            </a>
          )}
          {socialLinks.facebook && (
            <a
              href={socialLinks.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
              title="Facebook"
            >
              <i className="fab fa-facebook"></i>
            </a>
          )}
        </div>
      </div>
    </section>
  );
};
