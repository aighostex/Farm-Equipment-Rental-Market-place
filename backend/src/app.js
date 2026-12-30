import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

//routes
import authRoutes from "./routes/authRoutes.js";

const app = express();

// Security and middleware
app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(morgan("dev"));


app.use('/api/v1/auth', authRoutes)
// Root endpoint
app.get("/", (req, res) => {
  res.json({
    message: "Farm Equipment Rental Marketplace API",
    version: "1.0.0",
    status: "running"
  });
});

// Health check
app.get("/api/v1/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API is healthy"
  });
});

export default app;
