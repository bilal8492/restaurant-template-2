'use client';

import React, { useState, useEffect } from 'react';

interface CartItem {
  name: string;
  price: string;
  quantity: number;
}

interface RestaurantData {
  restaurant: {
    phone: string;
    name: string;
    isGSTEnabled: boolean;
  };
}

interface CartPanelProps {
  restaurantData: RestaurantData | null;
}

export const CartPanel: React.FC<CartPanelProps> = ({ restaurantData }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [deliveryType, setDeliveryType] = useState('dineIn');
  const [address, setAddress] = useState('');
  const [addressError, setAddressError] = useState('');

  useEffect(() => {
    const loadCart = () => {
      const savedCart = JSON.parse(localStorage.getItem('restaurantCart') || '[]');
      setCart(savedCart);
    };

    const savedDeliveryType = localStorage.getItem('deliveryType') || 'dineIn';
    const savedAddress = localStorage.getItem('userAddress') || '';
    setDeliveryType(savedDeliveryType);
    setAddress(savedAddress);

    loadCart();
    
    const handleToggleCart = () => {
      setIsOpen((prev) => !prev);
    };

    window.addEventListener('cartUpdated', loadCart);
    window.addEventListener('toggleCart', handleToggleCart);

    return () => {
      window.removeEventListener('cartUpdated', loadCart);
      window.removeEventListener('toggleCart', handleToggleCart);
    };
  }, []);

  const getPriceValue = (priceString: string): number => {
    return parseFloat(priceString.replace(/[^\d.-]/g, ''));
  };

  const calculateSubtotal = (): number => {
    return cart.reduce((sum, item) => sum + getPriceValue(item.price) * item.quantity, 0);
  };

  const calculateGST = (subtotal: number): number => {
    return restaurantData?.restaurant.isGSTEnabled ? subtotal * 0.05 : 0;
  };

  const subtotal = calculateSubtotal();
  const gst = calculateGST(subtotal);
  const total = subtotal + gst;

  const removeFromCart = (itemName: string) => {
    const updatedCart = cart.filter((item) => item.name !== itemName);
    setCart(updatedCart);
    localStorage.setItem('restaurantCart', JSON.stringify(updatedCart));
    window.dispatchEvent(new Event('cartUpdated'));
  };

  const updateQuantity = (itemName: string, change: number) => {
    const item = cart.find((c) => c.name === itemName);
    if (item) {
      item.quantity = Math.max(1, item.quantity + change);
      setCart([...cart]);
      localStorage.setItem('restaurantCart', JSON.stringify(cart));
      window.dispatchEvent(new Event('cartUpdated'));
    }
  };

  const sendOrderToWhatsApp = () => {
    if (cart.length === 0) {
      alert('Cart is empty');
      return;
    }

    if (deliveryType === 'homeDelivery' && !address.trim()) {
      setAddressError('Please enter your delivery address');
      return;
    }

    localStorage.setItem('deliveryType', deliveryType);
    if (address) {
      localStorage.setItem('userAddress', address);
    }

    const restaurantPhone = restaurantData?.restaurant.phone.replace(/[^\d]/g, '') || '';

    let message = `*Order from ${restaurantData?.restaurant.name}*\n\n`;
    message += `*Delivery Type:* ${deliveryType === 'dineIn' ? 'Dine In' : 'Home Delivery'}\n`;

    if (deliveryType === 'homeDelivery' && address) {
      message += `*Delivery Address:* ${address}\n\n`;
    }

    message += `*Items Ordered:*\n`;

    cart.forEach((item) => {
      const itemTotal = (getPriceValue(item.price) * item.quantity).toFixed(2);
      message += `${item.name} x${item.quantity} = ${item.price} (${itemTotal})\n`;
    });

    message += `\n*Bill Summary:*\n`;
    message += `Subtotal: ₹${subtotal.toFixed(2)}\n`;

    if (restaurantData?.restaurant.isGSTEnabled) {
      message += `GST (5%): ₹${gst.toFixed(2)}\n`;
    }

    message += `*Total Amount: ₹${total.toFixed(2)}*\n\n`;
    message += `Thank you for your order! We look forward to serving you.`;

    const whatsappURL = `https://wa.me/${restaurantPhone}?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');

    // Clear cart
    setCart([]);
    localStorage.removeItem('restaurantCart');
    window.dispatchEvent(new Event('cartUpdated'));
    setIsOpen(false);
  };

  return (
    <>
      <div className={`cart-panel ${isOpen ? 'open' : ''}`}>
        <div className="cart-panel-header">
          <h2>Your Order</h2>
          <button
            className="cart-panel-close"
            onClick={() => setIsOpen(false)}
          >
            &times;
          </button>
        </div>

        <div className="cart-panel-body">
          <div className="cart-items">
            {cart.length === 0 ? (
              <p style={{ textAlign: 'center', color: '#b0b0b0' }}>
                Your cart is empty. Add items from the menu!
              </p>
            ) : (
              cart.map((item) => (
                <div key={item.name} className="cart-item">
                  <div className="cart-item-info">
                    <div className="cart-item-name">{item.name}</div>
                    <div className="cart-item-details">
                      <span>{item.price}</span>
                    </div>
                  </div>
                  <div className="cart-item-actions">
                    <button
                      onClick={() => updateQuantity(item.name, -1)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#d4af37',
                        cursor: 'pointer',
                        fontSize: '1.2rem',
                      }}
                    >
                      −
                    </button>
                    <span style={{ margin: '0 0.5rem' }}>{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.name, 1)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#d4af37',
                        cursor: 'pointer',
                        fontSize: '1.2rem',
                      }}
                    >
                      +
                    </button>
                  </div>
                  <div className="cart-item-total">
                    ₹{(getPriceValue(item.price) * item.quantity).toFixed(2)}
                  </div>
                  <button
                    className="cart-item-remove"
                    onClick={() => removeFromCart(item.name)}
                  >
                    <i className="fas fa-trash"></i>
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="bill-breakdown">
            <div className="bill-line">
              <span>Subtotal:</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>
            {restaurantData?.restaurant.isGSTEnabled && (
              <div className="bill-line gst-line">
                <span>GST (5%):</span>
                <span>₹{gst.toFixed(2)}</span>
              </div>
            )}
            <div className="bill-line bill-total">
              <span>Total:</span>
              <span>₹{total.toFixed(2)}</span>
            </div>
          </div>

          <div className="delivery-options">
            <label className="delivery-option">
              <input
                type="radio"
                name="deliveryType"
                value="dineIn"
                checked={deliveryType === 'dineIn'}
                onChange={(e) => {
                  setDeliveryType(e.target.value);
                  setAddressError('');
                }}
              />
              <span className="radio-label">
                <i className="fas fa-utensils"></i>
                Dine In
              </span>
            </label>
            <label className="delivery-option">
              <input
                type="radio"
                name="deliveryType"
                value="homeDelivery"
                checked={deliveryType === 'homeDelivery'}
                onChange={(e) => {
                  setDeliveryType(e.target.value);
                  setAddressError('');
                }}
              />
              <span className="radio-label">
                <i className="fas fa-motorcycle"></i>
                Home Delivery
              </span>
            </label>
          </div>

          {deliveryType === 'homeDelivery' && (
            <div className="address-section" style={{ display: 'block' }}>
              <label htmlFor="deliveryAddress">Delivery Address *</label>
              <textarea
                id="deliveryAddress"
                className="address-input"
                placeholder="Enter your delivery address (e.g., Apt. 123, Main Street, City, Zip)"
                rows={3}
                value={address}
                onChange={(e) => {
                  setAddress(e.target.value);
                  setAddressError('');
                }}
              ></textarea>
              {addressError && (
                <small
                  style={{
                    color: '#ff6b6b',
                    display: 'block',
                    marginTop: '0.5rem',
                  }}
                >
                  {addressError}
                </small>
              )}
            </div>
          )}
        </div>

        <div className="cart-panel-footer">
          <button
            className="checkout-btn"
            onClick={sendOrderToWhatsApp}
            disabled={cart.length === 0}
          >
            Proceed to Order on WhatsApp
          </button>
        </div>
      </div>

      <div
        className={`cart-panel-overlay ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(false)}
      ></div>
    </>
  );
};
