import { useState, useEffect, useContext } from 'react';
import { UserContext } from '../components/UserContext';
import '../Styling/MonthlyOrders.css';

const months = ['All', 'January', 'February', 'March', 'April', 'May', 'June', 'July' , 'August', 'September', 'October', 'November' , 'December'];

const MonthlyOrders = () => {
  const [selectedMonth, setSelectedMonth] = useState('All');
  const [userOrders, setUserOrders] = useState([]);
  const { user } = useContext(UserContext);

  useEffect(() => {
    const allOrders = JSON.parse(localStorage.getItem('orders')) || [];
    const filtered = allOrders.filter(order => order.customer === user);
    setUserOrders(filtered);
  }, [user]);

  const filteredBills = userOrders.filter(bill => {
    if (selectedMonth === 'All') return true;
    const billMonth = new Date(bill.timestamp).toLocaleString('en-US', { month: 'long' });
    return billMonth === selectedMonth;
  });

  return (
    <div className="monthly-orders-wrapper">
      <h2 className="monthly-heading">My Orders</h2>

      <select
        value={selectedMonth}
        onChange={(e) => setSelectedMonth(e.target.value)}
        className="month-dropdown"
      >
        {months.map(month => (
          <option key={month} value={month}>
            {month}
          </option>
        ))}
      </select>

      <div className="bills-list">
        {filteredBills.length === 0 ? (
          <p>No orders found for this month.</p>
        ) : (
          filteredBills.map(bill => (
            <div key={bill.orderNo} className="bill-card">
              <p><strong>Date:</strong> {bill.timestamp}</p>
              <p><strong>Customer:</strong> {bill.customer}</p>
              <p><strong>Items:</strong> {bill.orderItems.map(i => i.name).join(', ')}</p>
              <p><strong>Total:</strong> Rs. {bill.total}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MonthlyOrders;
