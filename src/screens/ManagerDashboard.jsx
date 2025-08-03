import { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // 🔹 Import this
import foodItems from '../Data/FoodItems';
import MFoodCard from '../Components/MFoodCard';
import MItemForm from '../components/MItemForm';
import '../Styling/ManagerDashboard.css';

const ManagerDashboard = () => {
  const [items, setItems] = useState(foodItems);
  const [editItem, setEditItem] = useState(null);
  const [notification, setNotification] = useState('');
  const navigate = useNavigate(); // 🔹 Initialize navigator

  const handleEdit = (item) => {
    setEditItem(item);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSave = (newItem) => {
    if (editItem) {
      const updated = items.map(item =>
        item.id === editItem.id ? { ...newItem, id: editItem.id } : item
      );
      setItems(updated);
      setEditItem(null);
      showNotification("✅ Product updated successfully!");
    } else {
      const newId = Date.now();
      setItems([...items, { ...newItem, id: newId }]);
      showNotification("✅ Product added successfully!");
    }
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this item?");
    if (confirmDelete) {
      setItems(items.filter(item => item.id !== id));
      alert("Item deleted successfully!");
    }
  };

  const showNotification = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(''), 3000); 
  };

  const handleLogout = () => {
    navigate("/login"); 
  };

  return (
    <div className="dashboard-wrapper">
      <div className="admin-dashboard">

        <div className="dashboard-header">
          <h1 className="dashboard-title">Welcome Manager</h1>
          <button className="logout-button" onClick={handleLogout}>Logout</button> {/* 🔹 Logout Button */}
        </div>

        {/* Notification */}
        {notification && <div className="notification-banner">{notification}</div>}

        <div className="form-section">
          <MItemForm onSave={handleSave} editItem={editItem} />
        </div>

        <h2 className="section-title">Food Items</h2>
        <div className="cards-grid">
          {items.map(item => (
            <MFoodCard
              key={item.id}
              item={item}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ManagerDashboard;
