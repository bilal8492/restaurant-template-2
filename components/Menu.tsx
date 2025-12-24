'use client';

import React, { useState, useEffect } from 'react';

interface MenuItem {
  name: string;
  price: string;
  image: string;
  description: string;
}

interface MenuCategory {
  category: string;
  items: MenuItem[];
}

interface RestaurantData {
  menu: MenuCategory[];
  restaurant: {
    isGSTEnabled: boolean;
  };
}

interface MenuProps {
  restaurantData: RestaurantData | null;
}

export const Menu: React.FC<MenuProps> = ({ restaurantData }) => {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [filteredItems, setFilteredItems] = useState<MenuItem[]>([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState<any[]>([]);

  useEffect(() => {
    if (restaurantData?.menu) {
      const allItems = restaurantData.menu.flatMap((cat) => cat.items);
      setMenuItems(allItems);
      setFilteredItems(allItems);
    }

    const savedCart = JSON.parse(localStorage.getItem('restaurantCart') || '[]');
    setCart(savedCart);
  }, [restaurantData]);

  useEffect(() => {
    let items = menuItems;

    if (activeCategory !== 'all') {
      const categoryData = restaurantData?.menu.find((cat) => cat.category === activeCategory);
      items = categoryData?.items || [];
    }

    if (searchTerm) {
      items = items.filter(
        (item) =>
          item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredItems(items);
  }, [activeCategory, searchTerm, restaurantData, menuItems]);

  const addToCart = (item: MenuItem) => {
    const existingItem = cart.find((cartItem) => cartItem.name === item.name);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ ...item, quantity: 1 });
    }

    localStorage.setItem('restaurantCart', JSON.stringify(cart));
    setCart([...cart]);
    window.dispatchEvent(new Event('cartUpdated'));
  };

  return (
    <section id="menu" className="menu">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Our Menu</h2>
          <div className="title-decoration"></div>
        </div>

        <div className="menu-search-section">
          <input
            type="text"
            className="menu-search-input"
            placeholder="Search menu items..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <i className="fas fa-search search-icon"></i>
        </div>

        <div className="menu-categories">
          <button
            className={`category-btn ${activeCategory === 'all' ? 'active' : ''}`}
            onClick={() => setActiveCategory('all')}
          >
            All
          </button>
          {restaurantData?.menu.map((cat) => (
            <button
              key={cat.category}
              className={`category-btn ${activeCategory === cat.category ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.category)}
            >
              {cat.category}
            </button>
          ))}
        </div>

        <div className="menu-grid">
          {filteredItems.length > 0 ? (
            filteredItems.map((item) => {
              const cartItem = cart.find((c) => c.name === item.name);
              return (
                <div key={item.name} className="menu-item">
                  <div className="menu-item-image">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="menu-item-content">
                    <h4 className="menu-item-name">{item.name}</h4>
                    <p className="menu-item-description">{item.description}</p>
                    <div className="menu-item-footer">
                      <span className="menu-item-price">{item.price}</span>
                      {cartItem ? (
                        <div className="menu-item-controls">
                          <div className="quantity-control">
                            <button
                              className="qty-btn"
                              onClick={() => {
                                if (cartItem.quantity > 1) {
                                  cartItem.quantity -= 1;
                                  localStorage.setItem('restaurantCart', JSON.stringify(cart));
                                  setCart([...cart]);
                                  window.dispatchEvent(new Event('cartUpdated'));
                                }
                              }}
                            >
                              −
                            </button>
                            <span className="qty-display">{cartItem.quantity}</span>
                            <button
                              className="qty-btn"
                              onClick={() => {
                                cartItem.quantity += 1;
                                localStorage.setItem('restaurantCart', JSON.stringify(cart));
                                setCart([...cart]);
                                window.dispatchEvent(new Event('cartUpdated'));
                              }}
                            >
                              +
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          className="add-to-cart-btn"
                          onClick={() => addToCart(item)}
                        >
                          Add
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '2rem' }}>
              <p>No items found. Try a different search.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
