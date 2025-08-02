require("dotenv").config();
const jwt = require("jsonwebtoken");

exports.auth = (allowedRoles = []) => {
    return (req, res, next) => {
        const authHeader = req.headers.authorization;
        console.log("Auth Header:", authHeader);
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ message: "No or invalid token provided" });
        }

        const token = authHeader.split(" ")[1];

        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            console.log("Decoded token:", decoded); 

            req.user = {
                _id: decoded._id,
                name: decoded.firstname + " " + decoded.lastname,
                GPA: decoded.GPA,
                code: decoded.code,
                role: decoded.role,
                dep: decoded.dep,
                year: decoded.year
            };

            if (allowedRoles.length && !allowedRoles.includes(decoded.role)) {
                return res.status(403).json({ message: "Access denied: insufficient role" });
            }

            next();
        } catch (err) {
            console.error("Token verification error:", err.message);
            return res.status(401).json({ message: "Invalid or expired token" });
        }
    };
};
