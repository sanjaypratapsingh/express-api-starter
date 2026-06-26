import { Router } from "express";
import { API_PREFIX } from "../config/constants.js";
import healthRoutes from "./health.route.js";
import userRoutes from "./user.route.js";

const router = Router();

router.use(API_PREFIX, healthRoutes);
router.use(API_PREFIX, userRoutes);

export default router;
