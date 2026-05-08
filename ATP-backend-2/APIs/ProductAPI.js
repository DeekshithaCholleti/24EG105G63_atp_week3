/**
 * Product API Routes
 * 
 * Features:
 * - Create a new product
 * - Get all products (Protected)
 * - Get a single product by ID (Protected)
 * - Update a product by ID (Protected)
 * - Delete a product by ID (Protected)
 */

import exp from "express";
import { ProductModel } from "../models/ProductModel.js";
import jwt from 'jsonwebtoken';
import { verifyToken } from '../middlewares/verifyToken.js';

export const productApp = exp.Router();

// 1. Create a new product
productApp.post('/products', async (req, res) => {
    const newProduct = req.body;
    // Create a new document instance using the Product Model
    const newProductDocument = new ProductModel(newProduct);
    // Save the document to the database
    const result = await newProductDocument.save();
    console.log(result);
    return res.status(201).json({ message: "Product created successfully" });
});

// 2. Read all products (Token verification required)
productApp.get('/products', verifyToken, async (req, res) => {
    // Retrieve all product documents from the collection
    let productList = await ProductModel.find();
    res.status(200).json({ message: "Products retrieved", payload: productList });
});

// 3. Read a product by productId (Token verification required)
productApp.get('/products/:productId', verifyToken, async (req, res) => {
    // Convert the URL parameter to a Number
    const proId = Number(req.params.productId);
    // Find a single product matching the productId
    const findPro = await ProductModel.findOne({ productId: proId });
    
    if (!findPro) {
        return res.status(404).json({ message: "Product not found" });
    }
    
    res.status(200).json({ message: "Product details", payload: findPro });
});

// 4. Update a product by productId (Token verification required)
productApp.put('/products/:productId', verifyToken, async (req, res) => {
    const updatedData = req.body;
    const proId = Number(req.params.productId);
    
    // Check if the product exists before updating
    const findPro = await ProductModel.findOne({ productId: proId });
    if (!findPro) {
        return res.status(404).json({ message: "Product not found" });
    }
    
    // Update the product document with new data
    await ProductModel.updateOne({ productId: proId }, { $set: updatedData });
    return res.status(200).json({ message: "Product updated successfully" });
});

// 5. Delete a product by productId (Token verification required)
productApp.delete('/products/:productId', verifyToken, async (req, res) => {
    const proId = Number(req.params.productId);
    
    // Check if the product exists before deleting
    const findPro = await ProductModel.findOne({ productId: proId });
    if (!findPro) {
        return res.status(404).json({ message: "Product not found" });
    }
    
    // Delete the product from the collection
    await ProductModel.deleteOne({ productId: proId });
    return res.status(200).json({ message: "Product deleted successfully" });
});