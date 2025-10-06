const jwt = require("jsonwebtoken");

// Middleware to check if user is authenticated
const isAuth = (req, res, next) => {
    const headerObj = req.headers;
    const token = headerObj?.authorization?.split(' ')[1];
    // verify the token 
    const verifyToken = jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        // console.log(decoded);
        if (err) {
            return false;
        }
        else {
            return decoded;
        }
    });

    if (verifyToken) {
        // Save the user req obj 
        req.user = verifyToken.id;
        next();
    }
    else {
        res.status(401).json({ message: "Token expired, login again" });
    }
}

module.exports = isAuth;