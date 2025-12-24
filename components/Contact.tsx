'use client';

import React from 'react';

interface RestaurantData {
  restaurant: {
    name: string;
    address: string;
    phone: string;
    email: string;
    hours: {
      monFri: string;
      satSun: string;
    };
  };
}

interface ContactProps {
  restaurantData: RestaurantData | null;
}

export const Contact: React.FC<ContactProps> = ({ restaurantData }) => {
  const { restaurant } = restaurantData || {};

  const getMapEmbedUrl = () => {
    if (!restaurant?.address) return '';
    const encodedAddress = encodeURIComponent(restaurant.address);
    return `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.7669891571893!2d72.82649!3d19.07649!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c9254d4f0001%3A0x1234567890abc!2s${encodedAddress}!5e0!3m2!1sen!2sin!4v1234567890`;
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Get In Touch</h2>
          <div className="title-decoration"></div>
        </div>
        <div className="contact-content">
          <div className="contact-grid">
            <div className="contact-card">
              <div className="contact-icon">
                <i className="fas fa-map-marker-alt"></i>
              </div>
              <h3>Address</h3>
              <p>{restaurant?.address || 'Loading...'}</p>
            </div>
            <div className="contact-card">
              <div className="contact-icon">
                <i className="fas fa-phone"></i>
              </div>
              <h3>Phone</h3>
              <p>{restaurant?.phone || 'Loading...'}</p>
            </div>
            <div className="contact-card">
              <div className="contact-icon">
                <i className="fas fa-envelope"></i>
              </div>
              <h3>Email</h3>
              <p>{restaurant?.email || 'Loading...'}</p>
            </div>
            <div className="contact-card">
              <div className="contact-icon">
                <i className="fas fa-clock"></i>
              </div>
              <h3>Hours</h3>
              <p>
                Mon-Fri: {restaurant?.hours?.monFri || 'Loading...'}
                <br />
                Sat-Sun: {restaurant?.hours?.satSun || 'Loading...'}
              </p>
            </div>
          </div>
          <div className="contact-map">
            <iframe
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              src={getMapEmbedUrl()}
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};
