import express from "express";

import User from "../models/User.js";

import {
  protect,
} from "../middleware/authMiddleware.js";

import adminOnly from "../middleware/adminMiddleware.js";

const router = express.Router();

// GET ALL USERS
router.get(
  "/",
  protect,
  adminOnly,
  async (req, res) => {
    try {
      const users =
        await User.find().select(
          "-password"
        );

      res.status(200).json(users);
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
);

// GET SINGLE USER
router.get(
  "/:id",
  protect,
  async (req, res) => {
    try {
      const user =
        await User.findById(
          req.params.id
        ).select("-password");

      if (!user) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }

      res.status(200).json(user);
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
);

// UPDATE USER
router.put(
  "/:id",
  protect,
  async (req, res) => {
    try {
      const user =
        await User.findById(
          req.params.id
        );

      if (!user) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }

      user.name =
        req.body.name ||
        user.name;

      user.email =
        req.body.email ||
        user.email;

      // ONLY ADMIN CAN CHANGE ROLE
      if (
        req.user.role === "admin" &&
        req.body.role
      ) {
        user.role =
          req.body.role;
      }

      // OPTIONAL PASSWORD UPDATE
      if (req.body.password) {
        user.password =
          req.body.password;
      }

      const updatedUser =
        await user.save();

      res.status(200).json({
        success: true,
        message:
          "User updated successfully",
        user: {
          _id: updatedUser._id,
          name: updatedUser.name,
          email: updatedUser.email,
          role: updatedUser.role,
        },
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
);

// DELETE USER
router.delete(
  "/:id",
  protect,
  adminOnly,
  async (req, res) => {
    try {
      const user =
        await User.findById(
          req.params.id
        );

      if (!user) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }

      await user.deleteOne();

      res.status(200).json({
        success: true,
        message:
          "User deleted successfully",
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
);

export default router;