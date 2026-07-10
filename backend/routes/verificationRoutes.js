import express from "express";

import {
  sendVerificationEmail,
  verifyEmailToken,
} from "../controllers/verificationController.js";

const router = express.Router();

// SEND EMAIL
router.post(
  "/send-email",
  sendVerificationEmail
);

// VERIFY TOKEN
router.get(
  "/:token",
  verifyEmailToken
);

export default router;