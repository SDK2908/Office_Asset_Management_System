// backend/routes/dashboardRoutes.js

import express from "express";

import Asset from "../models/Asset.js";
import DamageRequest from "../models/DamageRequest.js";
import LostAsset from "../models/LostAsset.js";
import ExceptionRequest from "../models/ExceptionRequest.js";
import SupportTicket from "../models/SupportTicket.js";
import User from "../models/User.js";

import { protect } from "../middleware/authMiddleware.js";
import adminOnly from "../middleware/adminMiddleware.js";

const router = express.Router();

router.get(
  "/stats",
  protect,
  adminOnly,
  async (req, res) => {

    try {

      // =========================
      // COMMON FILTER
      // =========================
      const activeAssetsFilter = {

        $or: [

          {
            archived: false,
          },

          {
            archived: {
              $exists: false,
            },
          },

        ],
      };

      // =========================
      // ASSET COUNTS
      // =========================
      const totalAssets =
        await Asset.countDocuments(
          activeAssetsFilter
        );

      const availableAssets =
        await Asset.countDocuments({

          ...activeAssetsFilter,

          status: "Available",
        });

      const assignedAssets =
        await Asset.countDocuments({

          ...activeAssetsFilter,

          status: "Assigned",
        });

      const maintenanceAssets =
        await Asset.countDocuments({

          ...activeAssetsFilter,

          status: "Maintenance",
        });

      const lostAssets =
        await Asset.countDocuments({

          ...activeAssetsFilter,

          status: "Lost",
        });

      // =========================
      // TOTAL USERS
      // =========================
const totalUsers =
  await User.countDocuments({
    role: {
      $ne: "admin",
    },
  });

      // =========================
      // CATEGORY SUMMARY
      // =========================
      const categorySummary =
        await Asset.aggregate([

          {
            $match:
              activeAssetsFilter,
          },

          {
            $group: {

              _id: "$category",

              count: {
                $sum: 1,
              },
            },
          },

        ]);

      // =========================
      // UPCOMING RETURNS
      // =========================
      const today =
        new Date();

      const threeDaysLater =
        new Date();

      threeDaysLater.setDate(
        today.getDate() + 3
      );

      const upcomingReturns =
        await Asset.find({

          ...activeAssetsFilter,

          returnDate: {
            $gte: today,
            $lte: threeDaysLater,
          },
        });

      // =========================
      // DAMAGE REQUESTS
      // =========================
      const totalDamageRequests =
        await DamageRequest.countDocuments();

      const pendingDamageRequests =
        await DamageRequest.countDocuments({

          status: {
            $in: [
              "Pending",
              "DM Review",
            ],
          },

        });

      // =========================
      // LOST ASSETS
      // =========================
      const totalLostAssets =
        await LostAsset.countDocuments();

      const pendingLostAssets =
        await LostAsset.countDocuments({

          status: {
            $in: [
              "Pending",
              "Insurance Review",
            ],
          },

        });

      // =========================
      // EXCEPTION REQUESTS
      // =========================
      const totalExceptionRequests =
        await ExceptionRequest.countDocuments();

      const pendingExceptionRequests =
        await ExceptionRequest.countDocuments({

          status: {
            $in: [
              "Pending",
              "Manager Review",
            ],
          },

        });

      // =========================
      // SUPPORT TICKETS
      // =========================
      const totalSupportTickets =
        await SupportTicket.countDocuments();

      const openSupportTickets =
        await SupportTicket.countDocuments({

          status: {
            $ne: "Resolved",
          },

        });

      // =========================
      // RECENT DAMAGE
      // =========================
      const recentDamageRequests =
        await DamageRequest.find()

          .populate(
            "employee",
            "name"
          )

          .populate(
            "asset",
            "assetName assetTag"
          )

          .sort({
            createdAt: -1,
          })

          .limit(5);

      // =========================
      // RECENT LOST
      // =========================
      const recentLostAssets =
        await LostAsset.find()

          .populate(
            "employee",
            "name"
          )

          .populate(
            "asset",
            "assetName assetTag"
          )

          .sort({
            createdAt: -1,
          })

          .limit(5);

      // =========================
      // RECENT EXCEPTIONS
      // =========================
      const recentExceptionRequests =
        await ExceptionRequest.find()

          .populate(
            "employee",
            "name"
          )

          .sort({
            createdAt: -1,
          })

          .limit(5);

      // =========================
      // RECENT SUPPORT
      // =========================
      const recentSupportTickets =
        await SupportTicket.find()

          .populate(
            "employee",
            "name"
          )

          .populate(
            "asset",
            "assetName assetTag"
          )

          .sort({
            createdAt: -1,
          })

          .limit(5);

      // =========================
      // RESPONSE
      // =========================
      res.json({

        totalAssets,

        availableAssets,

        assignedAssets,

        maintenanceAssets,

        lostAssets,

        totalUsers,

        categorySummary,

        upcomingReturns,

        totalDamageRequests,

        pendingDamageRequests,

        totalLostAssets,

        pendingLostAssets,

        totalExceptionRequests,

        pendingExceptionRequests,

        totalSupportTickets,

        openSupportTickets,

        recentDamageRequests,

        recentLostAssets,

        recentExceptionRequests,

        recentSupportTickets,

        // =========================
        // SMART NOTIFICATIONS
        // =========================
        notifications: [

          // RETURN DEADLINES
          ...upcomingReturns.map(
            (item) => ({
              message:
                `${item.assetName} return deadline is near`,
            })
          ),

          // DAMAGE
          ...(pendingDamageRequests > 0

            ? [
                {
                  message:
                    `${pendingDamageRequests} pending damage requests`,
                },
              ]

            : []),

          // LOST
          ...(pendingLostAssets > 0

            ? [
                {
                  message:
                    `${pendingLostAssets} pending lost asset reports`,
                },
              ]

            : []),

          // EXCEPTIONS
          ...(pendingExceptionRequests > 0

            ? [
                {
                  message:
                    `${pendingExceptionRequests} pending exception approvals`,
                },
              ]

            : []),

          // SUPPORT
          ...(openSupportTickets > 0

            ? [
                {
                  message:
                    `${openSupportTickets} active support tickets`,
                },
              ]

            : []),

        ],

      });

    } catch (error) {

      console.log(error);

      res.status(500).json({

        success: false,

        message:
          "Dashboard stats fetch failed",
      });

    }

  }
);

export default router;