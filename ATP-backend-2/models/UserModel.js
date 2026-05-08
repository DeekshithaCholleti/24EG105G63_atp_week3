import { Schema, model, Types } from "mongoose";

/**
 * Cart Sub-Schema
 * Represents a product and its quantity in a user's cart.
 */
const cartSchema = new Schema({
    product: {
        type: Types.ObjectId,
        ref: "product" // Reference to the Product model
    },
    count: {
        type: Number,
        default: 1
    }
});

/**
 * User Schema Definition
 * Defines the structure for each user document.
 */
const userSchema = new Schema({
    // Username with validation
    username: {
        type: String,
        required: [true, "Username is required"],
        minLength: [4, "Username must be at least 4 characters long"],
        maxLength: [10, "Username cannot exceed 10 characters"]
    },
    // Password (stored as a hash)
    password: {
        type: String,
        required: [true, "Password is required"]
    },
    // Email with uniqueness constraint
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true
    },
    // Age of the user
    age: {
        type: Number
    },
    // Cart - an array of cart items following the cartSchema
    cart: [cartSchema]
}, {
    versionKey: false, // Disables the '__v' field
    timestamps: true   // Automatically adds 'createdAt' and 'updatedAt' fields
});

// Create and export the User model
// Mongoose will create a collection named 'users' (pluralized automatically)
export const UserModel = model("user", userSchema);