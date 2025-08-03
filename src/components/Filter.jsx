// // import React from "react";
// // import "../Styling/Filter.css";

// // function Filter({ categories, selectedCategory, setSelectedCategory }) {
// //   return (
// //     <div className="filter-card">
// //       <h3 className="heading">Filter by Category</h3>
// //       <ul>
// //         {categories.map((cat, index) => (
// //           <li
// //             key={index}
// //             onClick={() => setSelectedCategory(cat)}
// //             style={{
// //               cursor: "pointer",
// //               fontWeight: selectedCategory === cat ? "bold" : "normal",
// //             }}
// //           >
// //             {cat}
// //           </li>
// //         ))}
// //       </ul>
// //     </div>
// //   );
// // }

// // export default Filter;


// import React from "react";
// import "../Styling/Filter.css";

// function Filter({ categories, selectedCategory, setSelectedCategory }) {
//   return (
//     <div className="filter-card">
//       <h3 className="filter-heading">Filter by Category</h3>
//       <ul className="filter-list">
//         {categories.map((cat, index) => (
//           <li
//             key={index}
//             className={`filter-item ${selectedCategory === cat ? "selected" : ""}`}
//             onClick={() => setSelectedCategory(cat)}
//           >
//             {cat}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default Filter;

// Components/FilterSummary.js
import React from "react";
import "../Styling/Filter.css";

function Filter({ categories, selectedCategory }) {
  return (
    <div className="summary-box">
      <h3>Categories</h3>
      <ul>
        {categories.map((cat, index) => (
          <li key={index}>{cat}</li>
        ))}
      </ul>
      <p>
        <strong>You selected:</strong> {selectedCategory}
      </p>
    </div>
  );
}

export default Filter;

