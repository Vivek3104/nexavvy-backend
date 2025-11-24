import { Router } from "express";
import comingSoonRoutes from "./userRoute.js";
import app from "../app.js";


const router = Router();

router.use("/coming-soon", comingSoonRoutes);

export default router;
