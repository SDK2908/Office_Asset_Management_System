import express from "express";

import {
  registerUser,
  loginUser,
  verifyEmployee,
} from "../controllers/authController.js";

const router = express.Router();

// VERIFY EMPLOYEE
router.post(
  "/verify-employee",
  verifyEmployee
);

// REGISTER
router.post(
  "/register",
  registerUser
);

// LOGIN
router.post(
  "/login",
  loginUser
);

export default router;