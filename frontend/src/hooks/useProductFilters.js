import { useMemo } from 'react';

/**
 * Custom hook to filter and sort products
 * @param {Array} products - Array of product objects
 * @param {string} searchQuery - Search term to filter by name
 * @param {string} sortBy - Field to sort by ('price' or 'quantity')
 * @param {string} sortOrder - Sort direction ('asc' or 'desc')
 * @returns {Array} Filtered and sorted products
 */
const useProductFilters = (products, searchQuery, sortBy, sortOrder) => {
    const filteredAndSortedProducts = useMemo(() => {
        if (!Array.isArray(products)) {
            return [];
        }

        let result = [...products];

        // Filter by search query
        if (searchQuery && searchQuery.trim()) {
            const query = searchQuery.toLowerCase().trim();
            result = result.filter(product =>
                product.name.toLowerCase().includes(query)
            );
        }

        // Sort products
        if (sortBy && ['price', 'quantity'].includes(sortBy)) {
            result.sort((a, b) => {
                const valueA = a[sortBy];
                const valueB = b[sortBy];

                if (sortOrder === 'desc') {
                    return valueB - valueA;
                }
                return valueA - valueB;
            });
        }

        return result;
    }, [products, searchQuery, sortBy, sortOrder]);

    return filteredAndSortedProducts;
};

export default useProductFilters;
