import { Router } from "express";
import documentRoutes from "./document.route.js";
import authRoutes from "./auth.route.js";
import { authenticate } from "../middlewares/auth.middleware.js";

const router = Router();

router.use("/auth", authRoutes);
router.use("/docs", authenticate, documentRoutes);

export default router;
