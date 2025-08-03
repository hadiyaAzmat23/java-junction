
import React, { useContext, useState } from 'react';
import { CartContext } from '../components/CartContext';
import '../Styling/CartSummary.css';
import { useNavigate } from 'react-router-dom';


  

const CartSummary = () => {
  const { cartItems, removeFromCart, clearCart, addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  const handleReview = () => {
    navigate('/cart');
  };

  const getTotal = () =>
    cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  const getTax = () =>
    cartItems.reduce((tax, item) => tax + ((item.taxPercent || 0) / 100) * item.price * item.quantity, 0);

  

  if (cartItems.length === 0) {
    return (
      <div className="cart-container">
        <h4>Your Cart</h4>
        <p className="empty-text">Cart is empty.</p>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h4>Your Cart</h4>
      <div className="cart-items-scroll">
        {cartItems.map((item) => (
          <div key={item.id} className="cart-item">
            <img src={item.image} alt={item.name} width={40} />
            <div className="cart-details">
              <p>{item.name}</p>
              <div className="quantity-controls">
                <button onClick={() => removeFromCart(item.id)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => addToCart(item)}>+</button>
              </div>
              <p className="item-total">Rs. {item.price * item.quantity}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <p><strong>Total:</strong> Rs. {(getTotal() + getTax()).toFixed(2)}</p>
        <small>Tax: Rs. {getTax().toFixed(2)}</small>
        <button className="place-order-btn" onClick={handleReview}>
          Review Order
        </button>
      </div>

      
    </div>
  );
};

export default CartSummary;
