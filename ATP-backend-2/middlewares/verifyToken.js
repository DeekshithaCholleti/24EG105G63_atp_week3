import jwt from 'jsonwebtoken';
const { verify } = jwt;

/**
 * Middleware to verify JWT Token
 * This function checks for a 'token' in the request cookies.
 * If valid, it attaches the decoded user data to 'req.user' and proceeds to the next handler.
 */
export function verifyToken(req, res, next) {
    // 1. Extract token from cookies
    // Requires cookie-parser middleware to be registered in server.js
    const token = req.cookies?.token;

    // 2. If token is missing, the user is unauthorized
    if (!token) {
        return res.status(401).json({ message: "Access denied. Please login first." });
    }

    try {
        // 3. Verify the token using the secret key
        // In a real app, 'abcdef' should be stored in process.env.SECRET_KEY
        const decodedToken = verify(token, 'abcdef');
        
        // 4. Attach decoded payload to the request object for use in subsequent routes
        req.user = decodedToken;

        // 5. Move to the next middleware or route handler
        next();
    } catch (err) {
        // 6. Handle expired or invalid tokens
        res.status(401).json({ message: "Session expired or invalid token. Please login again." });
    }
}