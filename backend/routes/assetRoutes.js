import express from "express";

import Asset from "../models/Asset.js";
import Allocation from "../models/Allocation.js";
import ActivityLog from "../models/ActivityLog.js";

import { protect } from "../middleware/authMiddleware.js";
import adminOnly from "../middleware/adminMiddleware.js";

const router = express.Router();

// ==========================
// CREATE ACTIVITY HELPER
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
// CREATE ASSET
// ==========================
router.post(
  "/",
  protect,
  adminOnly,
  async (req, res) => {

    try {

      const {
        assetTag,
      } = req.body;

      // CHECK DUPLICATE TAG
      const existingAsset =
        await Asset.findOne({
          assetTag,
        });

      if (existingAsset) {

        return res.status(400).json({

          success: false,

          message:
            "Asset tag already exists",

        });
      }

      // CREATE ASSET
      const asset =
        await Asset.create({
          ...req.body,
        });

      // LOG
      await createLog({

        asset: asset._id,

        action:
          "Asset Created",

        performedBy:
          req.user._id,

        newStatus:
          asset.status,

        details:
          `${asset.assetName} created`,
      });

      res.status(201).json({

        success: true,

        message:
          "Asset created successfully",

        asset,

      });

    } catch (error) {

      console.log(
        "CREATE ASSET ERROR:",
        error
      );

      res.status(500).json({

        success: false,

        message:
          "Server error while creating asset",

      });
    }
  }
);

// ==========================
// GET ASSETS
// ==========================
router.get(
  "/",
  async (req, res) => {

    try {

      const {
        search,
        status,
        category,
        page = 1,
        limit = 10,
      } = req.query;

      // ==========================
      // FILTER
      // ==========================

      let filter = {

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

      // ==========================
      // SEARCH
      // ==========================

      if (search) {

        filter.$and = [

          {
            $or: [

              {
                assetName: {
                  $regex: search,
                  $options: "i",
                },
              },

              {
                assetTag: {
                  $regex: search,
                  $options: "i",
                },
              },

              {
                serialNumber: {
                  $regex: search,
                  $options: "i",
                },
              },

              {
                brand: {
                  $regex: search,
                  $options: "i",
                },
              },

              {
                department: {
                  $regex: search,
                  $options: "i",
                },
              },

            ],
          },

        ];
      }

      // ==========================
      // STATUS FILTER
      // ==========================

      if (status) {

        filter.status =
          status;
      }

      // ==========================
      // CATEGORY FILTER
      // ==========================

      if (category) {

        filter.category =
          category;
      }

      // ==========================
      // PAGINATION
      // ==========================

      const skip =
        (page - 1) * limit;

      // ==========================
      // TOTAL COUNT
      // ==========================

      const totalAssets =
        await Asset.countDocuments(
          filter
        );

      // ==========================
      // FETCH ASSETS
      // ==========================

      const assets =
        await Asset.find(filter)

          .populate(
            "assignedTo",
            "name employeeId"
          )

          .sort({
            createdAt: -1,
          })

          .skip(skip)

          .limit(
            Number(limit)
          );

      // ==========================
      // RESPONSE
      // ==========================

      res.status(200).json({

        success: true,

        assets,

        currentPage:
          Number(page),

        totalPages:
          Math.ceil(
            totalAssets / limit
          ),

        totalAssets,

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
// MOVE TO MAINTENANCE
// ==========================
router.put(
  "/maintenance/:id",
  protect,
  adminOnly,
  async (req, res) => {

    try {

      const asset =
        await Asset.findById(
          req.params.id
        );

      if (!asset) {

        return res.status(404).json({

          message:
            "Asset not found",

        });
      }

      const oldStatus =
        asset.status;

      asset.status =
        "Maintenance";

      asset.assignedTo =
        null;

      asset.returnDate =
        null;

      await asset.save();

      // CLOSE ACTIVE ALLOCATION
      const activeAllocation =
        await Allocation.findOne({

          asset: asset._id,

          status: "Active",

        });

      if (
        activeAllocation
      ) {

        activeAllocation.status =
          "Returned";

        activeAllocation.returnedDate =
          new Date();

        await activeAllocation.save();
      }

      // LOG
      await createLog({

        asset: asset._id,

        action:
          "Moved to Maintenance",

        performedBy:
          req.user._id,

        oldStatus,

        newStatus:
          "Maintenance",

        details:
          `${asset.assetName} moved to maintenance`,
      });

      res.json({

        success: true,

        message:
          "Asset moved to maintenance",

        asset,

      });

    } catch (error) {

      res.status(500).json({

        message:
          error.message,

      });
    }
  }
);

// ==========================
// COMPLETE MAINTENANCE
// ==========================
router.put(
  "/complete-maintenance/:id",
  protect,
  adminOnly,
  async (req, res) => {

    try {

      const asset =
        await Asset.findById(
          req.params.id
        );

      if (!asset) {

        return res.status(404).json({

          success: false,

          message:
            "Asset not found",

        });
      }

      const oldStatus =
        asset.status;

      asset.status =
        "Available";

      await asset.save();

      // LOG
      await createLog({

        asset: asset._id,

        action:
          "Maintenance Completed",

        performedBy:
          req.user._id,

        oldStatus,

        newStatus:
          "Available",

        details:
          `${asset.assetName} maintenance completed`,
      });

      res.json({

        success: true,

        message:
          "Maintenance completed",

        asset,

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
// MOVE TO PENDING REPAIR
// ==========================
router.put(
  "/pending-repair/:id",
  protect,
  adminOnly,
  async (req, res) => {

    try {

      const asset =
        await Asset.findById(
          req.params.id
        );

      if (!asset) {

        return res.status(404).json({

          success: false,

          message:
            "Asset not found",

        });
      }

      const oldStatus =
        asset.status;

      asset.status =
        "Pending Repair";

      await asset.save();

      // LOG
      await createLog({

        asset: asset._id,

        action:
          "Moved to Pending Repair",

        performedBy:
          req.user._id,

        oldStatus,

        newStatus:
          "Pending Repair",

        details:
          `${asset.assetName} moved to pending repair`,
      });

      res.status(200).json({

        success: true,

        message:
          "Asset moved to pending repair",

        asset,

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
// COMPLETE REPAIR
// ==========================
router.put(
  "/complete-repair/:id",
  protect,
  adminOnly,
  async (req, res) => {

    try {

      const asset =
        await Asset.findById(
          req.params.id
        );

      if (!asset) {

        return res.status(404).json({

          success: false,

          message:
            "Asset not found",

        });
      }

      const oldStatus =
        asset.status;

      asset.status =
        "Available";

      await asset.save();

      // LOG
      await createLog({

        asset: asset._id,

        action:
          "Repair Completed",

        performedBy:
          req.user._id,

        oldStatus,

        newStatus:
          "Available",

        details:
          `${asset.assetName} repair completed`,
      });

      res.status(200).json({

        success: true,

        message:
          "Repair completed successfully",

        asset,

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
// MARK AS LOST
// ==========================
router.put(
  "/lost/:id",
  protect,
  adminOnly,
  async (req, res) => {

    try {

      const asset =
        await Asset.findById(
          req.params.id
        );

      if (!asset) {

        return res.status(404).json({

          success: false,

          message:
            "Asset not found",

        });
      }

      const oldStatus =
        asset.status;

      asset.status =
        "Lost";

      asset.assignedTo =
        null;

      asset.returnDate =
        null;

      await asset.save();

      // CLOSE ACTIVE ALLOCATION
      const activeAllocation =
        await Allocation.findOne({

          asset: asset._id,

          status: "Active",

        });

      if (
        activeAllocation
      ) {

        activeAllocation.status =
          "Returned";

        activeAllocation.returnedDate =
          new Date();

        await activeAllocation.save();
      }

      // LOG
      await createLog({

        asset: asset._id,

        action:
          "Asset Marked Lost",

        performedBy:
          req.user._id,

        oldStatus,

        newStatus:
          "Lost",

        details:
          `${asset.assetName} marked as lost`,
      });

      res.status(200).json({

        success: true,

        message:
          "Asset marked as lost",

        asset,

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
// RETIRE ASSET
// ==========================
router.put(
  "/retire/:id",
  protect,
  adminOnly,
  async (req, res) => {

    try {

      const asset =
        await Asset.findById(
          req.params.id
        );

      if (!asset) {

        return res.status(404).json({

          success: false,

          message:
            "Asset not found",

        });
      }

      const oldStatus =
        asset.status;

      asset.status =
        "Retired";

      asset.assignedTo =
        null;

      asset.returnDate =
        null;

      await asset.save();

      // CLOSE ACTIVE ALLOCATION
      const activeAllocation =
        await Allocation.findOne({

          asset: asset._id,

          status: "Active",

        });

      if (
        activeAllocation
      ) {

        activeAllocation.status =
          "Returned";

        activeAllocation.returnedDate =
          new Date();

        await activeAllocation.save();
      }

      // LOG
      await createLog({

        asset: asset._id,

        action:
          "Asset Retired",

        performedBy:
          req.user._id,

        oldStatus,

        newStatus:
          "Retired",

        details:
          `${asset.assetName} retired`,
      });

      res.status(200).json({

        success: true,

        message:
          "Asset retired successfully",

        asset,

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
// UPDATE ASSET
// ==========================
router.put(
  "/:id",
  protect,
  adminOnly,
  async (req, res) => {

    try {

      const oldAsset =
        await Asset.findById(
          req.params.id
        );

      const updatedAsset =
        await Asset.findByIdAndUpdate(

          req.params.id,

          req.body,

          {
            new: true,
          }
        );

      if (
        !updatedAsset
      ) {

        return res.status(404).json({

          success: false,

          message:
            "Asset not found",

        });
      }

      // LOG
      await createLog({

        asset:
          updatedAsset._id,

        action:
          "Asset Updated",

        performedBy:
          req.user._id,

        oldStatus:
          oldAsset.status,

        newStatus:
          updatedAsset.status,

        details:
          `${updatedAsset.assetName} details updated`,
      });

      res.status(200).json({

        success: true,

        message:
          "Asset updated successfully",

        updatedAsset,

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
// DELETE ASSET
// ==========================
router.delete(
  "/:id",
  protect,
  adminOnly,
  async (req, res) => {

    try {

      const asset =
        await Asset.findByIdAndUpdate(

          req.params.id,

          {
            archived: true,
          },

          {
            new: true,
          }
        );

      if (!asset) {

        return res.status(404).json({

          success: false,

          message:
            "Asset not found",

        });
      }

      // LOG
      await createLog({

        asset:
          asset._id,

        action:
          "Asset Archived",

        performedBy:
          req.user._id,

        oldStatus:
          asset.status,

        newStatus:
          "Archived",

        details:
          `${asset.assetName} archived`,
      });

      res.status(200).json({

        success: true,

        message:
          "Asset archived successfully",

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