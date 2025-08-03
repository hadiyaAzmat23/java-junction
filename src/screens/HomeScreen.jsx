import { useState } from "react";
import foodItems from "../Data/FoodItems";
import FoodCard from "../Components/FoodCard";
import Filter from "../Components/Filter";
import SearchBar from '../components/SearchBar';
import "../Styling/HomeScreen.css";
import CartSummary from "./CartSummary";


function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", ...new Set(foodItems.map((i) => i.category))];

  const filteredByCategory =
    selectedCategory === "All"
      ? foodItems
      : foodItems.filter((item) => item.category === selectedCategory);

  const filteredBySearch = filteredByCategory.filter(item => {
    const query = searchQuery.toLowerCase();
    return (
      item.name.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query)
    );
  });

  return (
    <>
      <div className="App">
        <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

        <div className="top-bar">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="dropdown"
          >
            {categories.map((cat, index) => (
              <option key={index} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <div className="item-count">Total: {filteredBySearch.length} items</div>
        </div>

        <div className="main-content">
          {/* Grid */}
          <div className="food-grid">
            {filteredBySearch.length > 0 ? (
              filteredBySearch.map((item, index) => (
                <FoodCard key={index} item={item} />
              ))
            ) : (
              <p className="no-result">No items found for this search.</p>
            )}
          </div>

          {/* Right Sidebar */}
          <div className="sidebar">
            <Filter
              categories={categories}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
            />
              <CartSummary />
          </div>
        </div>
      </div>
    </>
  );
}

export default HomeScreen;
