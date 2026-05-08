import { Schema, model } from "mongoose";

/**
 * Product Schema Definition
 * 
 * Defines the structure for each product document in the 'products' collection.
 */
const productSchema = new Schema({
    // Unique identifier for the product
    productId: {
        type: Number,
        required: [true, "Product ID is required"],
        unique: [true, "Product ID must be unique"]
    },
    // Name of the product
    productName: {
        type: String,
        required: [true, "Product Name is required"]
    },
    // Price with min and max validation
    price: {
        type: Number,
        min: [10000, "Price should be at least 10,000"],
        max: [50000, "Price should not exceed 50,000"],
        required: [true, "Price is required"]
    },
    // Brand name
    brand: {
        type: String,
        required: [true, "Brand is required"]
    }
}, {
    versionKey: false, // Disables the '__v' field
    timestamps: true   // Automatically adds 'createdAt' and 'updatedAt' fields
});

// Create and export the Product model
export const ProductModel = model("product", productSchema);