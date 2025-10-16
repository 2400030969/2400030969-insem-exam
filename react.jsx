import React, { useState } from 'react';

const products = [
  { name: 'Notebook', price: 2.99, category: 'Stationery' },
  { name: 'Backpack', price: 29.99, category: 'Bags' },
  { name: 'Pen', price: 1.49, category: 'Stationery' },
  { name: 'Laptop', price: 799.99, category: 'Electronics' },
  { name: 'Headphones', price: 49.99, category: 'Electronics' },
  { name: 'Tote Bag', price: 15.99, category: 'Bags' },
];

const categories = ['All', 'Stationery', 'Bags', 'Electronics'];

function ProductListing() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProducts =
    selectedCategory === 'All'
      ? products
      : products.filter(product => product.category === selectedCategory);

  return (
    <div>
      <h2>Product Listing</h2>
      <div>
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            style={{
              margin: '5px',
              padding: '8px 12px',
              backgroundColor: selectedCategory === category ? '#007bff' : '#eee',
              color: selectedCategory === category ? '#fff' : '#000',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
            }}
          >
            {category}
          </button>
        ))}
      </div>
      <ul style={{ marginTop: '20px' }}>
        {filteredProducts.map((product, index) => (
          <li key={index}>
            <strong>{product.name}</strong> - ${product.price.toFixed(2)} ({product.category})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProductListing;