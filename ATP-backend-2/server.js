// Import required modules
import exp from 'express'; // Express framework for creating the server
import { connect } from 'mongoose'; // Mongoose for MongoDB connection
import { userApp } from './APIs/UserAPI.js'; // User API routes
import { productApp } from './APIs/ProductAPI.js'; // Product API routes
import cookieParser from 'cookie-parser'; // Middleware to parse cookies
import { config } from 'dotenv'; // For environment variables

// Load environment variables from .env file
config();

const app = exp(); // Create the Express application instance

// Middleware setup
app.use(exp.json()); // Parse incoming JSON requests
app.use(cookieParser()); // Enable cookie parsing for handling JWTs in cookies

// Route handlers
app.use("/user-api", userApp); // Forward requests starting with /user-api to UserAPI
app.use("/product-api", productApp); // Forward requests starting with /product-api to ProductAPI

// Define the port for the server
const port = process.env.PORT || 4000;

/**
 * Function to connect to MongoDB and start the server.
 * The server only starts if the database connection is successful.
 */
async function connectDB() {
    try {
        // Connect to MongoDB using the URL from environment variables
        await connect(process.env.DB_URL);
        console.log("DB connected successfully");

        // Start the HTTP server
        app.listen(port, () => console.log(`Server started on port ${port}`));
    } catch (err) {
        console.log("Error in DB connection:", err);
    }
}

// Initialize database connection
connectDB();

/**
 * Global Error Handling Middleware
 * This catches all errors and sends a clean JSON response instead of a HTML error page.
 */
app.use((err, req, res, next) => {
    // Handle Mongoose Validation Errors
    if (err.name === "ValidationError") {
        return res.status(400).json({ message: "Validation Error", error: err.message });
    }

    // Handle Mongoose Cast Errors (e.g., invalid ID format)
    if (err.name === "CastError") {
        return res.status(400).json({ message: "Cast Error", error: err.message });
    }

    // Default server error
    return res.status(500).json({ message: "Server-side error", error: "Internal Server Error" });
});