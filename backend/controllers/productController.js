const Product = require('../models/Product');

// Controller function to get all products with optional filtering and sorting
exports.getAllProducts = async (req, res) => {
  try {
    const { search, category, sortBy, sortOrder } = req.query;

    // Build query filter object
    let filter = {};

    // Add search filter (case-insensitive partial match on name)
    if (search) {
      filter.name = { $regex: search, $options: 'i' };
    }

    // Add category filter (exact match)
    if (category) {
      filter.category = category;
    }

    // Build sort object
    let sort = {};
    if (sortBy && ['price', 'quantity'].includes(sortBy)) {
      const order = sortOrder === 'desc' ? -1 : 1;
      sort[sortBy] = order;
    }

    // Fetch products with filters and sorting
    const products = await Product.find(filter).sort(sort);

    // Return the list of products as JSON
    res.json(products);
  } catch (err) {
    // Handle specific errors (e.g., database connection issues)
    res.status(500).json({
      message: 'Error fetching products',
      error: err.message
    });
  }
};

// Controller function to add a new product
exports.createProduct = async (req, res) => {
  // Create a new Product instance with data from the request body
  const product = new Product({
    name: req.body.name,
    price: req.body.price,
    quantity: req.body.quantity,
    description: req.body.description,
    category: req.body.category || 'General'
  });

  try {
    // Save the new product to the database
    const newProduct = await product.save();
    // Return the saved product with a 201 Created status
    res.status(201).json(newProduct);
  } catch (err) {
    // Handle validation errors with specific field messages
    if (err.name === 'ValidationError') {
      const errors = {};
      Object.keys(err.errors).forEach((key) => {
        errors[key] = err.errors[key].message;
      });
      return res.status(400).json({
        message: 'Validation failed',
        errors
      });
    }
    // Handle other errors
    res.status(400).json({
      message: 'Error creating product',
      error: err.message
    });
  }
};

// Controller function to delete a product by ID
exports.deleteProduct = async (req, res) => {
  try {
    // Find the product by its ID and remove it from the database
    const product = await Product.findByIdAndDelete(req.params.id);

    // If product not found, return 404
    if (!product) {
      return res.status(404).json({
        message: 'Product not found'
      });
    }

    res.json({
      message: 'Product deleted successfully',
      deletedProduct: product
    });
  } catch (err) {
    res.status(500).json({
      message: 'Error deleting product',
      error: err.message
    });
  }
};
