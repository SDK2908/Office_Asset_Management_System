import express from "express";

import Allocation from "../models/Allocation.js";
import Asset from "../models/Asset.js";
import User from "../models/User.js";
import ActivityLog from "../models/ActivityLog.js";

import sendEmail from "../utils/sendEmail.js";

import {
  protect,
} from "../middleware/authMiddleware.js";

import adminOnly from "../middleware/adminMiddleware.js";

const router = express.Router();

// ==========================
// CREATE ACTIVITY LOG
// ==========================
const createLog = async ({
  asset,
  action,
  performedBy,
  details = "",
  oldStatus = "",
  newStatus = "",
}) => {

  await ActivityLog.create({

    asset,

    action,

    performedBy,

    details,

    oldStatus,

    newStatus,

  });
};

// ==========================
// ASSIGN ASSET
// ==========================
router.post(
  "/",
  protect,
  adminOnly,
  async (req, res) => {

    try {

      const {
        assetId,
        userId,
        returnDeadline,
      } = req.body;

      // CHECK EXISTING
      const existingAllocation =
        await Allocation.findOne({

          asset: assetId,

          status: "Active",

        });

      if (existingAllocation) {

        return res.status(400).json({

          success: false,

          message:
            "Asset already assigned",

        });
      }

      // CREATE ALLOCATION
      const allocation =
        await Allocation.create({

          asset: assetId,

          user: userId,

          returnDeadline,

          status: "Active",

        });

      // UPDATE ASSET
      const updatedAsset =
        await Asset.findByIdAndUpdate(

          assetId,

          {
            status: "Assigned",

            assignedTo: userId,

            returnDate:
              returnDeadline || null,
          },

          {
            new: true,
          }
        );

      // GET USER
      const assignedUser =
        await User.findById(
          userId
        );

      // ==========================
      // ACTIVITY LOG
      // ==========================
      await createLog({

        asset:
          updatedAsset._id,

        action:
          "Asset Assigned",

        performedBy:
          req.user._id,

        oldStatus:
          "Available",

        newStatus:
          "Assigned",

        details:
          `${updatedAsset.assetName} assigned to ${assignedUser?.name}`,

      });

      // SEND EMAIL
      if (assignedUser) {

        await sendEmail(

          assignedUser.email,

          "New Asset Assigned",

          `
          <h2>Asset Assigned</h2>

          <p>Hello ${assignedUser.name},</p>

          <p>
            A company asset has been assigned to you.
          </p>

          <ul>
            <li>
              <strong>Asset:</strong>
              ${updatedAsset.assetName}
            </li>

            <li>
              <strong>Asset Tag:</strong>
              ${updatedAsset.assetTag}
            </li>

            <li>
              <strong>Return Deadline:</strong>
              ${
                returnDeadline
                  ? new Date(returnDeadline).toDateString()
                  : "Not specified"
              }
            </li>
          </ul>
          `
        );
      }

      res.status(201).json({

        success: true,

        message:
          "Asset assigned successfully",

        allocation,

        updatedAsset,

      });

    } catch (error) {

      console.log(error);

      res.status(500).json({

        success: false,

        message:
          error.message,

      });
    }
  }
);

// ==========================
// RETURN ASSET
// ==========================
router.put(
  "/:id",
  protect,
  adminOnly,
  async (req, res) => {

    try {

      const allocation =
        await Allocation.findById(
          req.params.id
        );

      if (!allocation) {

        return res.status(404).json({

          success: false,

          message:
            "Allocation not found",

        });
      }

      allocation.status =
        "Returned";

      allocation.returnedDate =
        new Date();

      await allocation.save();

      // FIND ASSET
      const asset =
        await Asset.findById(
          allocation.asset
        );

      // UPDATE ASSET
      asset.status =
        "Available";

      asset.assignedTo =
        null;

      asset.returnDate =
        null;

      await asset.save();

      // ==========================
      // ACTIVITY LOG
      // ==========================
      await createLog({

        asset:
          asset._id,

        action:
          "Asset Returned",

        performedBy:
          req.user._id,

        oldStatus:
          "Assigned",

        newStatus:
          "Available",

        details:
          `${asset.assetName} returned successfully`,

      });

      // GET USER
      const user =
        await User.findById(
          allocation.user
        );

      // SEND EMAIL
      if (user && asset) {

        await sendEmail(

          user.email,

          "Asset Returned Successfully",

          `
          <h2>Asset Return Confirmation</h2>

          <p>Hello ${user.name},</p>

          <p>
            The following asset has been marked as returned:
          </p>

          <ul>
            <li>
              ${asset.assetName}
            </li>

            <li>
              ${asset.assetTag}
            </li>
          </ul>
          `
        );
      }

      res.json({

        success: true,

        message:
          "Asset returned successfully",

      });

    } catch (error) {

      console.log(error);

      res.status(500).json({

        success: false,

        message:
          error.message,

      });
    }
  }
);

// ==========================
// GET MY ALLOCATIONS
// ==========================
router.get(
  "/my/:userId",
  protect,
  async (req, res) => {

    try {

      const allocations =
        await Allocation.find({

          user: req.params.userId,

          status: "Active",

        })

          .populate("asset")

          .sort({
            createdAt: -1,
          });

      res.json({

        success: true,

        allocations,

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
// ADMIN VIEW ALL ALLOCATIONS
// ==========================
router.get(
  "/",
  protect,
  adminOnly,
  async (req, res) => {

    try {

      const allocations =
        await Allocation.find({

          status: "Active",

        })

          .populate(
            "user",
            "name email employeeId role"
          )

          .populate(
            "asset",
            "assetName assetTag category"
          )

          .sort({
            createdAt: -1,
          });

      res.json({

        success: true,

        allocations,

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