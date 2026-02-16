import React, { useState } from 'react';

const CATEGORIES = ['Electronics', 'Accessories', 'Office Supplies', 'Furniture', 'General'];

const ProductForm = ({ onProductAdded }) => {
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        quantity: '',
        description: '',
        category: 'General'
    });

    const [errors, setErrors] = useState({});
    const [successMessage, setSuccessMessage] = useState('');

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name || formData.name.trim().length < 2) {
            newErrors.name = 'Product name must be at least 2 characters';
        }

        if (!formData.price || parseFloat(formData.price) <= 0) {
            newErrors.price = 'Price must be greater than 0';
        }

        if (formData.quantity === '' || parseFloat(formData.quantity) < 0) {
            newErrors.quantity = 'Quantity cannot be negative';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        // Clear error for this field when user starts typing
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        try {
            const response = await fetch('http://localhost:5000/products', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    name: formData.name.trim(),
                    price: parseFloat(formData.price),
                    quantity: parseInt(formData.quantity),
                    description: formData.description.trim(),
                    category: formData.category
                })
            });

            if (response.ok) {
                // Reset form
                setFormData({
                    name: '',
                    price: '',
                    quantity: '',
                    description: '',
                    category: 'General'
                });
                setErrors({});

                // Show success message
                setSuccessMessage('Product added successfully!');
                setTimeout(() => setSuccessMessage(''), 3000);

                // Refresh product list
                onProductAdded();
            } else {
                const errorData = await response.json();
                if (errorData.errors) {
                    setErrors(errorData.errors);
                } else {
                    setErrors({ submit: errorData.message || 'Failed to add product' });
                }
            }
        } catch (error) {
            console.error('Error:', error);
            setErrors({
                submit: 'Network error. Please ensure the backend server is running.'
            });
        }
    };

    return (
        <div className="product-form-container">
            <div className="product-form">
                <h2>Add New Product</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="name">Product Name *</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            placeholder="Enter product name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                        {errors.name && <span className="error-text">⚠ {errors.name}</span>}
                    </div>

                    <div className="form-group">
                        <label htmlFor="category">Category</label>
                        <select
                            id="category"
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                        >
                            {CATEGORIES.map(cat => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="price">Price (₹) *</label>
                        <input
                            type="number"
                            id="price"
                            name="price"
                            placeholder="0.00"
                            value={formData.price}
                            onChange={handleChange}
                            step="0.01"
                            min="0"
                            required
                        />
                        {errors.price && <span className="error-text">⚠ {errors.price}</span>}
                    </div>

                    <div className="form-group">
                        <label htmlFor="quantity">Quantity *</label>
                        <input
                            type="number"
                            id="quantity"
                            name="quantity"
                            placeholder="0"
                            value={formData.quantity}
                            onChange={handleChange}
                            min="0"
                            required
                        />
                        {errors.quantity && <span className="error-text">⚠ {errors.quantity}</span>}
                    </div>

                    <div className="form-group">
                        <label htmlFor="description">Description</label>
                        <textarea
                            id="description"
                            name="description"
                            placeholder="Enter product description (optional)"
                            value={formData.description}
                            onChange={handleChange}
                        />
                    </div>

                    {errors.submit && (
                        <div className="error-message">
                            {errors.submit}
                        </div>
                    )}

                    {successMessage && (
                        <div className="success-message">
                            ✓ {successMessage}
                        </div>
                    )}

                    <button type="submit">Add Product</button>
                </form>
            </div>
        </div>
    );
};

export default ProductForm;
