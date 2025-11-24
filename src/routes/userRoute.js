import { Router } from "express";
import { submitLead, listLeads, notifyUser } from "../controllers/User/userController.js";
import validate from "../middlewares/validations.js";
import { comingSoonSchema } from "../helpers/validationSchema/userValidation.js";
import logger from "../utils/logger.js";

const router = Router();

// LOGGING MIDDLEWARE (optional)
router.use((req, res, next) => {
  logger.info(`Incoming Request → ${req.method} ${req.originalUrl}`);
  next();
});

router.post("/submit", validate(comingSoonSchema), (req, res, next) => {
  logger.info("Processing /submit request...");
  next();
}, submitLead);

router.post("/notify", validate(comingSoonSchema), (req, res, next) => {
  logger.info("Processing /notify request...");
  next();
}, notifyUser);

// router.get("/", listLeads); // optional

export default router;
