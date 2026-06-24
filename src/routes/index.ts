import { Router } from "express";
import { API_PREFIX } from "../config/constants.js";
import healthRoutes from "./health.route.js";

const router = Router();

router.use(API_PREFIX, healthRoutes);

export default router;
