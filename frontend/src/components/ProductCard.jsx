import React, { useState } from 'react';
import './ProductCard.css';

const ProductCard = ({ product, onDelete, lowStockThreshold = 10 }) => {
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

    const isLowStock = product.quantity <= lowStockThreshold;

    const handleDeleteClick = () => {
        setShowDeleteConfirm(true);
    };

    const handleConfirmDelete = () => {
        onDelete(product._id);
        setShowDeleteConfirm(false);
    };

    const handleCancelDelete = () => {
        setShowDeleteConfirm(false);
    };

    const getCategoryColor = (category) => {
        const colors = {
            'Electronics': '#3b82f6',
            'Accessories': '#8b5cf6',
            'Office Supplies': '#f59e0b',
            'Furniture': '#ec4899',
            'General': '#6b7280'
        };
        return colors[category] || colors['General'];
    };

    return (
        <li className="product-card">
            <div className="card-header">
                <span
                    className="category-badge"
                    style={{ backgroundColor: getCategoryColor(product.category) }}
                >
                    {product.category}
                </span>
                {isLowStock && (
                    <span className="low-stock-badge">
                        Low Stock
                    </span>
                )}
            </div>

            <div className="card-content">
                <h3>{product.name}</h3>
                <div className="product-details">
                    <p className="price">
                        <span className="label">Price:</span>
                        <span className="value">₹{product.price.toLocaleString()}</span>
                    </p>
                    <p className={`quantity ${isLowStock ? 'low-stock-text' : ''}`}>
                        <span className="label">Quantity:</span>
                        <span className="value">{product.quantity} units</span>
                    </p>
                </div>
                {product.description && (
                    <p className="description">{product.description}</p>
                )}
            </div>

            <div className="card-actions">
                {!showDeleteConfirm ? (
                    <button
                        className="delete-button"
                        onClick={handleDeleteClick}
                    >
                        Delete
                    </button>
                ) : (
                    <div className="delete-confirm">
                        <p className="confirm-text">Are you sure?</p>
                        <div className="confirm-buttons">
                            <button
                                className="confirm-yes"
                                onClick={handleConfirmDelete}
                            >
                                Yes
                            </button>
                            <button
                                className="confirm-no"
                                onClick={handleCancelDelete}
                            >
                                No
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </li>
    );
};

export default ProductCard;
