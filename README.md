# Week 3: Backend Development with Express & MongoDB

This week focuses on building a robust RESTful backend using Node.js, Express, and Mongoose. We've implemented user authentication, product management, and cart functionality.

## Project Structure (ATP-backend-2)

- **server.js**: Entry point for the application. Sets up Express, connects to MongoDB, and registers routes.
- **APIs/**: Contains the route handlers for Users and Products.
- **models/**: Defines the Mongoose schemas and models for the database.
- **middlewares/**: Custom middleware for token verification and authentication.
- **auth/**: Logic for handling user sessions and logins.

## Key Features

1. **User Authentication**: Secure registration and login using JWT (JSON Web Tokens) stored in HTTP-only cookies.
2. **Product Management**: Full CRUD operations for products (Create, Read, Update, Delete).
3. **Cart System**: Users can add products to their shopping cart.
4. **Data Validation**: Mongoose schemas ensure data integrity with built-in and custom validators.
5. **Security**: Password hashing using `bcryptjs` and route protection with JWT.

## How to Run

1. Navigate to the `ATP-backend-2` folder.
2. Install dependencies: `npm install`
3. Set up your `.env` file with `PORT`, `DB_URL`, and `SECRET_KEY`.
4. Start the server: `npm run dev` (if using nodemon) or `node server.js`.

The server will be running on [http://localhost:4000](http://localhost:4000).
