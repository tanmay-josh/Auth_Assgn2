import jwtUtils from "../utils/jwt.util.js";

const authenticate = (req, res, next) => {
  try {
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        error: "Access denied. No token provided.",
      });
    }

    const decoded = jwtUtils.verifyToken(token);
    console.log("Decoded JWT payload:", decoded);
    req.user = decoded;
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        success: false,
        error: "Token has expired.",
      });
    }

    return res.status(403).json({
      success: false,
      error: "Invalid token.",
    });
  }
};

const authorize = (roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        error: "Access denied.  Insufficient permissions.",
      });
    }
    next();
  };
};

export { authenticate, authorize };
