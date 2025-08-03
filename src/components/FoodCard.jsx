
import React from "react";
import { useNavigate } from "react-router-dom";
import "../Styling/FoodCard.css";

function FoodCard({ item }) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/product/${item.id}`, { state: { product: item } });
  };

  return (
    <div className="food-card" onClick={handleClick} style={{ cursor: "pointer" }}>
      <img src={item.image} alt={item.name} />
      <h4>{item.name}</h4>
      <p>{item.category}</p>
      <div className="price">Rs. {item.price}</div>
    </div>
  );
}

export default FoodCard;

