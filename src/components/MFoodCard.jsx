import React from 'react';
import '../Styling/MFoodCard.css';

const MFoodCard = ({ item, onEdit, onDelete }) => {
  return (
    <div className="card">
      <img src={item.image} alt={item.name} className="card-image" />
      <div className="card-info">
        <h3 className="card-name">{item.name}</h3>
        <p>{item.category}</p>
        <p>Rs. {item.price}</p>
        <div className="card-actions">
          <button onClick={() => onEdit(item)}>Edit</button>
          <button onClick={() => onDelete(item.id)} className="delete-btn">Delete</button>
        </div>
      </div>
    </div>
  );
};

export default MFoodCard;
