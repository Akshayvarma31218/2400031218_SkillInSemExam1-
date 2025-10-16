import React, { useState, useMemo } from 'react';

// Product Data and Categories defined outside the component for clarity
const initialProducts = [
  { id: 1, name: 'Notebook', price: 50, category: 'Stationery' },
  { id: 2, name: 'Pen Set', price: 20, category: 'Stationery' },
  { id: 3, name: 'Science Book', price: 300, category: 'Books' },
  { id: 4, name: 'Novel', price: 150, category: 'Books' },
  { id: 5, name: 'Laptop Charger', price: 1200, category: 'Electronics' },
  { id: 6, name: 'Mouse', price: 550, category: 'Electronics' },
  { id: 7, name: 'Eraser', price: 5, category: 'Stationery' },
  { id: 8, name: 'Programming Guide', price: 450, category: 'Books' },
];

const categories = ['All', 'Stationery', 'Books', 'Electronics'];

function ProductFilter() {
  // 1. Use useState to manage the selected category
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Function to handle category change (for both dropdown and buttons)
  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  // 2. Filter the product list based on the selected category
  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'All') {
      return initialProducts;
    }
    return initialProducts.filter(product => product.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div style={{ padding: '20px' }}>
      <h1>Product Listing Page 🛍️</h1>

      {/* --- Dropdown Filter --- */}
      <h2>Filter by Dropdown</h2>
      <select 
        value={selectedCategory} 
        onChange={(e) => handleCategoryChange(e.target.value)}
        style={{ padding: '10px', marginRight: '20px' }}
      >
        {categories.map(category => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>

      {/* --- Button Filter --- */}
      <h2>Filter by Buttons</h2>
      <div style={{ marginBottom: '20px' }}>
        {categories.map(category => (
          <button 
            key={category} 
            onClick={() => handleCategoryChange(category)}
            // Highlight the selected category button
            style={{ 
              marginRight: '10px', 
              padding: '8px 15px', 
              cursor: 'pointer',
              backgroundColor: selectedCategory === category ? '#007bff' : '#f0f0f0',
              color: selectedCategory === category ? 'white' : 'black',
              border: '1px solid #ccc',
              borderRadius: '5px'
            }}
          >
            {category}
          </button>
        ))}
      </div>

      {/* --- Display the Filtered List of Products using map() --- */}
      <hr />
      <h2>Products in '{selectedCategory}' ({filteredProducts.length} items)</h2>

      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {filteredProducts.map(product => (
          <li 
            key={product.id} 
            style={{ 
              border: '1px solid #eee', 
              padding: '10px', 
              marginBottom: '10px',
              borderRadius: '5px',
              backgroundColor: '#fafafa'
            }}
          >
            <p><strong>Name:</strong> {product.name}</p>
            <p><strong>Price:</strong> ${product.price}</p>
            <p><strong>Category:</strong> {product.category}</p>
          </li>
        ))}
        {filteredProducts.length === 0 && <p>No products found in this category.</p>}
      </ul>
    </div>
  );
}

export default ProductFilter;