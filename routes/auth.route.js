import express from "express";
import AuthController from "../controllers/auth.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";

const router = express.Router();

// Public routes
router.post("/register", AuthController.register);
router.post("/login", AuthController.login);

// Protected route
router.get("/verify", authenticate, AuthController.verifyToken);

export default router;
