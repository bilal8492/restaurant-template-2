'use client';

import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Menu } from '@/components/Menu';
import { Gallery } from '@/components/Gallery';
import { Contact } from '@/components/Contact';
import { SocialMedia } from '@/components/SocialMedia';
import { Footer } from '@/components/Footer';
import { CartPanel } from '@/components/CartPanel';
import { ImageModal } from '@/components/ImageModal';
import { useEffect, useState } from 'react';

export default function Home() {
  const [restaurantData, setRestaurantData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await fetch('/data.json');
        const data = await response.json();
        setRestaurantData(data);
        document.title = data.restaurant.name;
      } catch (error) {
        console.error('Error loading restaurant data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <Navbar restaurantData={restaurantData} />
      <Hero restaurantData={restaurantData} />
      <About restaurantData={restaurantData} />
      <Menu restaurantData={restaurantData} />
      <Gallery restaurantData={restaurantData} />
      <Contact restaurantData={restaurantData} />
      <SocialMedia restaurantData={restaurantData} />
      <Footer restaurantData={restaurantData} />
      <CartPanel restaurantData={restaurantData} />
      <ImageModal />
    </>
  );
}
