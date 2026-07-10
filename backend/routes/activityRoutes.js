import express from "express";

import ActivityLog from "../models/ActivityLog.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// ==========================
// GET ASSET ACTIVITY
// ==========================
router.get(
  "/:assetId",
  protect,
  async (req, res) => {

    try {

      const logs =
        await ActivityLog.find({
          asset:
            req.params.assetId,
        })

          .populate(
            "performedBy",
            "name email"
          )

          .populate(
            "asset",
            "assetName assetTag"
          )

          .sort({
            createdAt: -1,
          });

      res.json({
        success: true,
        logs,
      });

    } catch (error) {

      res.status(500).json({
        success: false,
        message:
          error.message,
      });
    }
  }
);

// ==========================
// GET RECENT ACTIVITIES
// ==========================
router.get(
  "/",
  protect,
  async (req, res) => {

    try {

      const logs =
        await ActivityLog.find()

          .populate(
            "performedBy",
            "name"
          )

          .populate(
            "asset",
            "assetName assetTag"
          )

          .sort({
            createdAt: -1,
          })

          .limit(10);

      res.json({
        success: true,
        logs,
      });

    } catch (error) {

      res.status(500).json({
        success: false,
        message:
          error.message,
      });
    }
  }
);

export default router;