import React, { useState, useContext } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { CartContext } from "../components/CartContext";
import "../Styling/ProductDetail.css";

const ProductDetail = () => {
  const { state } = useLocation();
  const { product } = state || {};
  const { addToCart } = useContext(CartContext);
  const [showNotification, setShowNotification] = useState(false);
  const navigate = useNavigate();

  if (!product) return <p>Product not found</p>;

  const handleAddToCart = () => {
    addToCart(product);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 1500);
  };

  const handleClose = () => {
    navigate("/"); // redirect to home
  };

  return (
    <div className="product-detail">
      <button className="close-btn" onClick={handleClose}>✖</button>

      <img src={product.image} alt={product.name} width={200} />
      <h2>{product.name}</h2>
      <p><strong>Category:</strong> {product.category}</p>
      <p><strong>Description:</strong> {product.description || "No description available."}</p>
      <p><strong>Price:</strong> Rs {product.price}</p>
      <button onClick={handleAddToCart}>Add to Cart</button>

      {/* Notification Toast */}
      {showNotification && (
        <div className="add-toast">
          ✅ {product.name} added to cart!
        </div>
      )}
    </div>
  );
};

export default ProductDetail;
