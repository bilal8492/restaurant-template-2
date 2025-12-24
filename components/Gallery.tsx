'use client';

import React, { useState, useEffect } from 'react';

interface RestaurantData {
  menu: Array<{
    category: string;
    items: Array<{
      image: string;
      name: string;
    }>;
  }>;
}

interface GalleryProps {
  restaurantData: RestaurantData | null;
}

export const Gallery: React.FC<GalleryProps> = ({ restaurantData }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const galleryImages = restaurantData?.menu
    .flatMap((cat) => cat.items.map((item) => ({ image: item.image, name: item.name })))
    .slice(0, 12) || [];

  return (
    <>
      <section id="gallery" className="gallery">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Gallery</h2>
            <div className="title-decoration"></div>
          </div>
          <div className="gallery-grid">
            {galleryImages.map((img, index) => (
              <div
                key={index}
                className="gallery-item"
                onClick={() => setSelectedImage(img.image)}
              >
                <img src={img.image} alt={img.name} />
                <div className="gallery-overlay">
                  <i className="fas fa-search-plus"></i>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {selectedImage && (
        <div
          className="modal"
          onClick={() => setSelectedImage(null)}
        >
          <span
            className="close"
            onClick={() => setSelectedImage(null)}
          >
            &times;
          </span>
          <img className="modal-content" src={selectedImage} alt="Gallery" />
        </div>
      )}
    </>
  );
};
