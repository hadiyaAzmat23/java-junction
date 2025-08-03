import React, { useState, useEffect } from 'react';

const MItemForm = ({ onSave, editItem }) => {
  const [item, setItem] = useState({
    name: '',
    category: '',
    price: '',
    image: ''
  });

  useEffect(() => {
    if (editItem) {
      setItem(editItem);
    } else {
      setItem({ name: '', category: '', price: '', image: '' });
    }
  }, [editItem]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setItem(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!item.name || !item.price) return;
    onSave(item);
    setItem({ name: '', category: '', price: '', image: '' });
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <input name="name" value={item.name} onChange={handleChange} placeholder="Item Name" required />
      <input name="category" value={item.category} onChange={handleChange} placeholder="Category" />
      <input name="price" value={item.price} onChange={handleChange} placeholder="Price" required />
      <input name="image" value={item.image} onChange={handleChange} placeholder="Image URL" />
      <button type="submit">{editItem ? 'Update' : 'Add'} Item</button>
    </form>
  );
};

export default MItemForm;
