import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../Styling/ReceiptScreen.css';

const ReceiptScreen = () => {
  const [lastOrder, setLastOrder] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    if (orders.length > 0) {
      setLastOrder(orders[orders.length - 1]); // Get most recent order
    }
  }, []);

  if (!lastOrder) {
    return (
      <div className="receipt-container">
        <h2>No recent order found</h2>
        <button onClick={() => navigate('/')}>Go Back</button>
      </div>
    );
  }

  return (
    <div className="receipt-container">
      <h2>🧾 E-Receipt</h2>
      <p><strong>Customer:</strong> {lastOrder.customer}</p>
      <p><strong>Order Time:</strong> {lastOrder.timestamp}</p>

      <div className="receipt-items">
        {lastOrder.orderItems.map(item => (
          <div key={item.id} className="receipt-item">
            <span>{item.name} x {item.quantity}</span>
            <span>Rs. {item.price * item.quantity}</span>
          </div>
        ))}
      </div>

      <hr />
      <p><strong>Tax:</strong> Rs. {lastOrder.tax.toFixed(2)}</p>
      <h3>Total: Rs. {lastOrder.total.toFixed(2)}</h3>

      <button className="order-again-btn" onClick={() => navigate('/')}>
        Order Again
      </button>
    </div>
  );
};

export default ReceiptScreen;
