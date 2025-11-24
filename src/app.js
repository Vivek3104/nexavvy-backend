import express from "express";
import cors from "cors";
import helmet from "helmet";
import User from "./routes/userRoute.js";
import connectDB from "./utils/mongooseConfig.js";
import logger from "./utils/logger.js";

const app = express();

// DB
connectDB();

// Middlewares
app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/user/create", User);

// Error Handler
app.use((err, req, res, next) => {
  logger.error(`ERROR → ${err.message}`);
  res.status(500).json({
    success: false,
    message: err.message || "Internal Server Error"
  });
});
export default app;
