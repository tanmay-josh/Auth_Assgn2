import UserModel from "../models/user.model.js";
import JWTUtils from "../utils/jwt.util.js";
class AuthController {
  static async register(req, res) {
    try {
      const { username, password, email, role } = req.body;

      if (!username || !password) {
        return res.status(400).json({
          success: false,
          message: "Username and password are required",
        });
      }

      if (password.length < 6) {
        return res.status(400).json({
          success: false,
          message: "Password must be at least 6 characters long",
        });
      }

      const user = await UserModel.create({ username, password, email, role });

      return res.status(201).json({
        success: true,
        message: "User registered successfully",
        data: user,
      });
    } catch (error) {
      if (error.message === "Username already exists") {
        return res.status(400).json({
          success: false,
          error: error.message,
        });
      }

      res.status(500).json({
        success: false,
        error: "Server error during registration.",
      });
    }
  }

  static async login(req, res) {
    try {
      console.log("Login request body:", req.body);
      const { username, password } = req.body;

      if (!username || !password) {
        return res.status(400).json({
          success: false,
          message: "Username and password are required",
        });
      }

      const user = await UserModel.findByUsername(username);

      if (!user) {
        return res.status(401).json({
          success: false,
          message: "Invalid username or password",
        });
      }

      console.log("Found user:", user);

      const isPasswordValid = await UserModel.validatePassword(
        username,
        password
      );

      if (!isPasswordValid) {
        return res.status(401).json({
          success: false,
          message: "Invalid username or password",
        });
      }

      console.log("Password is valid for user:", username);

      const token = JWTUtils.generateToken({
        id: user.id,
        username: user.username,
        role: user.role,
      });

      console.log("Generated JWT token:", token);

      res.setHeader("Authorization", `Bearer ${token}`);

      const { password: _, ...userData } = user;

      return res.status(200).json({
        success: true,
        message: "Login successful",
        data: userData,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: "Server error during login.",
      });
    }
  }
  static verifyToken(req, res) {
    res.json({
      success: true,
      message: "Token is valid",
      data: { user: req.user },
    });
  }
}

export default AuthController;
