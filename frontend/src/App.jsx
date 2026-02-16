import React, { useState, useEffect, useCallback } from 'react';
import './App.css';
import ProductForm from './components/ProductForm';
import ProductList from './components/ProductList';
import SearchBar from './components/SearchBar';
import useProductFilters from './hooks/useProductFilters';

function App() {
  // State management
  const [productList, setProductList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter and sort state
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('');
  const [sortOrder, setSortOrder] = useState('asc');

  // Use custom hook for filtering and sorting
  const filteredProducts = useProductFilters(productList, searchQuery, sortBy, sortOrder);

  // Fetch products from backend API
  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/products');
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }
      const data = await response.json();

      if (Array.isArray(data)) {
        setProductList(data);
        setError(null);
      } else {
        throw new Error('Invalid data format received from server');
      }
    } catch (error) {
      console.error('Error fetching products:', error);
      setError('Failed to load products. Please ensure the backend server is running on port 5000.');
      setProductList([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch products on component mount
  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Handle product deletion
  const handleDelete = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/products/${id}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        // Refresh the product list
        fetchProducts();
      } else {
        const errorData = await response.json();
        alert(`Failed to delete product: ${errorData.message || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Error deleting product:', error);
      alert('Network error while deleting product. Please check your connection.');
    }
  };

  // Handle search
  const handleSearch = useCallback((query) => {
    setSearchQuery(query);
  }, []);

  // Handle sorting
  const handleSortChange = (field, order) => {
    setSortBy(field);
    setSortOrder(order);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Inventory Management</h1>
      </header>

      <main>
        {/* Product Form */}
        <ProductForm onProductAdded={fetchProducts} />

        {/* Search Bar */}
        <div className="search-section">
          <SearchBar
            onSearch={handleSearch}
            placeholder="Search products by name..."
          />
        </div>

        {/* Loading State */}
        {loading && <p className="loading-message">Loading products...</p>}

        {/* Error State */}
        {error && <div className="error-message">{error}</div>}

        {/* Product List */}
        {!loading && !error && (
          <ProductList
            products={filteredProducts}
            onDelete={handleDelete}
            sortBy={sortBy}
            sortOrder={sortOrder}
            onSortChange={handleSortChange}
          />
        )}
      </main>
    </div>
  );
}

export default App;
