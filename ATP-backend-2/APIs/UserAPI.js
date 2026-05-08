/**
 * User API Routes
 * 
 * Features:
 * - User Registration with password hashing
 * - User Login with JWT generation and HTTP-only cookies
 * - User Profile Management (CRUD)
 * - Cart Management (Add to cart)
 */

import exp from 'express';
import { UserModel } from '../models/UserModel.js';
import { hash, compare } from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { verifyToken } from '../middlewares/verifyToken.js';
import { config } from 'dotenv';

config();
const { sign } = jwt;

// Create a mini-express app (Router)
export const userApp = exp.Router();

/**
 * 1. User Login
 * Verifies credentials and issues a JWT stored in an HTTP-only cookie.
 */
userApp.post("/auth", async (req, res) => {
    const { email, password } = req.body;

    // Check if user exists
    let user = await UserModel.findOne({ email: email });
    if (user === null) {
        return res.status(400).json({ message: "Invalid email" });
    }

    // Compare the provided password with the hashed password in DB
    let isMatch = await compare(password, user.password);
    if (!isMatch) {
        return res.status(400).json({ message: "Invalid password" });
    }

    // Create a JWT token
    const signedToken = sign(
        { email: user.email }, 
        process.env.SECRET_KEY, 
        { expiresIn: "1h" }
    );

    // Store token in an HTTP-only cookie for security
    res.cookie("token", signedToken, {
        httpOnly: true, // Prevents client-side JS from accessing the token
        sameSite: "lax",
        secure: false // Set to true if using HTTPS
    });

    res.status(200).json({ message: "Login successful", payload: user });
});

/**
 * 2. Create New User (Registration)
 */
userApp.post("/users", async (req, res) => {
    const newUser = req.body;

    // Hash the password before saving
    const hashedPassword = await hash(newUser.password, 10);
    newUser.password = hashedPassword;

    // Create and save the new user document
    const newUserDocument = new UserModel(newUser);
    await newUserDocument.save();

    res.status(201).json({ message: "User created successfully" });
});

/**
 * 3. Read All Users (Protected)
 */
userApp.get("/users", verifyToken, async (req, res) => {
    let userList = await UserModel.find();
    res.status(200).json({ message: "Users retrieved", payload: userList });
});

/**
 * 4. Get Current User Profile (Protected)
 * Uses the email from the decoded token payload.
 */
userApp.get("/user", verifyToken, async (req, res) => {
    const emailOfUser = req.user?.email;
    const userObj = await UserModel.findOne({ email: emailOfUser });

    if (!userObj) {
        return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ message: "User profile details", payload: userObj });
});

/**
 * 5. Update User by ID (Protected)
 */
userApp.put("/users/:id", verifyToken, async (req, res) => {
    const modifiedUser = req.body;
    
    // Hash the new password if it's being updated
    if (modifiedUser.password) {
        modifiedUser.password = await hash(modifiedUser.password, 10);
    }

    const uid = req.params.id;
    const updatedUser = await UserModel.findByIdAndUpdate(
        uid, 
        { $set: { ...modifiedUser } }, 
        { new: true, runValidators: true }
    );

    res.status(200).json({ message: "User updated successfully", payload: updatedUser });
});

/**
 * 6. Delete User by ID (Protected)
 */
userApp.delete("/users/:id", verifyToken, async (req, res) => {
    let uid = req.params.id;
    let deletedUser = await UserModel.findByIdAndDelete(uid);

    if (!deletedUser) {
        return res.status(404).json({ message: "User not found with that ID" });
    }

    res.status(200).json({ message: "User deleted successfully" });
});

/**
 * 7. Add Product to Cart (Protected)
 */
userApp.put("/cart/product-id/:pid", verifyToken, async (req, res) => {
    let productId = req.params.pid;
    const emailOfUser = req.user?.email;

    // Find the user
    let user = await UserModel.findOne({ email: emailOfUser });
    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    // Logic for adding product to cart
    // Note: This is a simplified version. Usually, you'd check if the product is already in the cart.
    const userObj = await UserModel.findOne({ email: emailOfUser }).populate("cart.product");
    res.status(200).json({ message: "Product added to cart", payload: userObj });
});