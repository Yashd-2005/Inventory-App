import React from 'react';
import ProductCard from './ProductCard';

const ProductList = ({ products, onDelete, sortBy, sortOrder, onSortChange }) => {
  // Safety check: ensure products is an array before trying to map
  if (!Array.isArray(products)) {
    return <p>No products available or invalid data format.</p>;
  }

  const handleSortChange = (e) => {
    const value = e.target.value;
    if (value === 'none') {
      onSortChange('', 'asc');
    } else {
      const [field, order] = value.split('-');
      onSortChange(field, order);
    }
  };

  const getSortValue = () => {
    if (!sortBy) return 'none';
    return `${sortBy}-${sortOrder}`;
  };

  return (
    <div className="product-list-section">
      <div className="product-list">
        <h2>Product Inventory</h2>

        <div className="list-controls">
          <div className="sort-controls">
            <label htmlFor="sort">Sort by:</label>
            <select
              id="sort"
              value={getSortValue()}
              onChange={handleSortChange}
            >
              <option value="none">Default</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="quantity-asc">Quantity: Low to High</option>
              <option value="quantity-desc">Quantity: High to Low</option>
            </select>
          </div>
        </div>

        {products.length === 0 ? (
          <div className="empty-state">
            <p>No products available.</p>
            <p style={{ fontSize: '0.9rem' }}>Add your first product using the form above!</p>
          </div>
        ) : (
          <ul className="products-grid">
            {products.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                onDelete={onDelete}
                lowStockThreshold={10}
              />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default ProductList;
