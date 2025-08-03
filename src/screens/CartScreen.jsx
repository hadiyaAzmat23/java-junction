import React, { useContext, useState } from 'react';
import { CartContext } from '../components/CartContext';
import { UserContext } from '../components/UserContext';
import { useNavigate } from 'react-router-dom';
import '../Styling/CartScreen.css';

const CartScreen = () => {
  const { cartItems, removeFromCart, clearCart, addToCart } = useContext(CartContext);
  const { user } = useContext(UserContext);
  const navigate = useNavigate();
  const [orderPlaced, setOrderPlaced] = useState(false);

  const getTotal = () =>
    cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  const getTax = () =>
    cartItems.reduce((tax, item) => tax + ((item.taxPercent || 0) / 100) * item.price * item.quantity, 0);

  const handlePlaceOrder = () => {
    const total = getTotal();
    const tax = getTax();
    const orderDetails = {
      orderItems: cartItems,
      total: total + tax,
      tax,
      timestamp: new Date().toLocaleString(),
      customer: user || 'Guest',
    };

    const existingOrders = JSON.parse(localStorage.getItem('orders')) || [];
    const updatedOrders = [...existingOrders, orderDetails];
    localStorage.setItem('orders', JSON.stringify(updatedOrders));

    setOrderPlaced(true);
    setTimeout(() => {
      clearCart();
      navigate('/receipt');
    }, 1000);
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart-screen-modern">
        <h2>Your Cart</h2>
        <p className="empty-text">Cart is empty.</p>
      </div>
    );
  }


  return (
    <div className="cart-screen-modern">
      <h2>Your Cart</h2>

      <div className="cart-items-wrapper">
        {cartItems.map(item => (
  <div className="cart-item-modern" key={item.id}>
    <img src={item.image} alt={item.name} />
    <div className="cart-details">
      <h4>{item.name}</h4>
      <div className="quantity-controls">
        <button onClick={() => removeFromCart(item.id)}>-</button>
        <span>{item.quantity}</span>
        <button onClick={() => addToCart(item)}>+</button>
      </div>
      <div className="item-total">Rs. {item.price * item.quantity}
              <h3>Total: Rs. {(getTotal() + getTax()).toFixed(2)}</h3>
             
      <div className="btn-wrapper">
    <button className="modern-order-btn" onClick={handlePlaceOrder}>
      Place Order
    </button>
</div>
        
</div>
    </div>
  </div>
))}
      </div>

      {orderPlaced && (
        <div className="order-toast">🎉 Order placed successfully!</div>
      )}
    </div>
  );
};

export default CartScreen;

