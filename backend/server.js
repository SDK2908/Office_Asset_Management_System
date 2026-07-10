import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import helmet from "helmet";

import connectDB from "./config/db.js";

import { errorHandler } from "./middleware/errorMiddleware.js";

import authRoutes from "./routes/authRoutes.js";
import assetRoutes from "./routes/assetRoutes.js";
import allocationRoutes from "./routes/allocationRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import damageRequestRoutes from "./routes/damageRequestRoutes.js";
import lostAssetRoutes from "./routes/lostAssetRoutes.js";
import exceptionRequestRoutes from "./routes/exceptionRequestRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";
import supportTicketRoutes from "./routes/supportTicketRoutes.js";
import verificationRoutes from "./routes/verificationRoutes.js";
import activityRoutes from "./routes/activityRoutes.js";

// ENV
dotenv.config();

// DB
connectDB();

const app = express();

// SECURITY
app.use(cors());
app.use(helmet());

// IMPORTANT:
// upload route BEFORE body parsers
app.use("/api/upload", uploadRoutes);

// BODY PARSERS
app.use(
  express.json({
    limit: "10mb",
  })
);

app.use(
  express.urlencoded({
    extended: true,
  })
);

// TEST
app.get("/", (req, res) => {
  res.send("Office Asset Management API Running");
});

// ROUTES
app.use("/api/auth", authRoutes);

app.use(
  "/api/verification",
  verificationRoutes
);

app.use("/api/assets", assetRoutes);

app.use(
  "/api/allocations",
  allocationRoutes
);

app.use("/api/users", userRoutes);

app.use(
  "/api/dashboard",
  dashboardRoutes
);

app.use(
  "/api/damage-requests",
  damageRequestRoutes
);

app.use(
  "/api/lost-assets",
  lostAssetRoutes
);

app.use(
  "/api/exception-requests",
  exceptionRequestRoutes
);

app.use(
  "/api/support-tickets",
  supportTicketRoutes
);

app.use(
  "/api/activity-logs",
  activityRoutes
);

// ERROR
app.use(errorHandler);

const PORT =
  process.env.PORT || 5009;

app.listen(PORT, () => {

  console.log(
    `Server running on port ${PORT}`
  );
});