import jwt from "jsonwebtoken";
import config from "../config/config.js";

class JWTUtils {
  static generateToken(payload) {
    console.log("Config JWT Secret:", config);
    console.log("Config JWT Expires In:", config.jwtExpiresIn);
    console.log("Generating token with payload:", payload);
    const token = jwt.sign(payload, config.jwtSecret, {
      expiresIn: config.jwtExpiresIn,
    });
    console.log("Generated token:", token);
    const decodedToken = jwt.decode(token, config.jwtSecret);
    console.log("Decoded token for verification:", decodedToken);
    return token;
  }

  static verifyToken(token) {
    try {
      console.log("Verifying token:", token);
      return jwt.decode(token, config.jwtSecret);
    } catch (error) {
      throw error;
    }
  }
}

export default JWTUtils;
