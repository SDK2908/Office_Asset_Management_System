import express from "express";

import LostAsset from "../models/LostAsset.js";
import User from "../models/User.js";
import Asset from "../models/Asset.js";

import sendEmail from "../utils/sendEmail.js";

const router = express.Router();

// CREATE LOST REQUEST
router.post("/", async (req, res) => {

  try {

    const request =
      await LostAsset.create({

        ...req.body,

        firId:
          req.body.firId || "",

        firCopy:
          req.body.firCopy || "",
      });

    // EMAIL
    const user =
      await User.findById(
        req.body.employee
      );

    const asset =
      await Asset.findById(
        req.body.asset
      );

    if (user && asset) {

      await sendEmail(

        user.email,

        "Lost Asset Request Submitted",

        `
        <h2>Lost Asset Request Submitted</h2>

        <p>Hello ${user.name},</p>

        <p>
          Your lost asset request has been submitted.
        </p>

        <ul>
          <li>
            <strong>Asset:</strong>
            ${asset.assetName}
          </li>

          <li>
            <strong>Status:</strong>
            Pending
          </li>
        </ul>
        `
      );
    }

    res.status(201).json({
      success: true,
      message:
        "Lost asset request submitted successfully",
      request,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message:
        error.message,
    });
  }
});

// GET ALL
router.get("/", async (req, res) => {

  try {

    const requests =
      await LostAsset.find()

        .populate(
          "employee",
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
      requests,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message:
        error.message,
    });
  }
});

// MY REQUESTS
router.get(
  "/my/:userId",

  async (req, res) => {

    try {

      const requests =
        await LostAsset.find({
          employee:
            req.params.userId,
        })

          .populate(
            "asset",
            "assetName assetTag"
          )

          .sort({
            createdAt: -1,
          });

      res.json({
        success: true,
        requests,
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

// UPDATE STATUS
router.put(
  "/:id",

  async (req, res) => {

    try {

      const updatedRequest =
        await LostAsset.findByIdAndUpdate(
          req.params.id,
          req.body,
          {
            new: true,
          }
        )

          .populate(
            "employee",
            "name email"
          )

          .populate(
            "asset",
            "assetName assetTag"
          );

      if (!updatedRequest) {

        return res.status(404).json({
          success: false,
          message:
            "Lost asset request not found",
        });
      }

      // EMAIL
      await sendEmail(

        updatedRequest.employee.email,

        "Lost Asset Request Status Updated",

        `
        <h2>Lost Asset Request Updated</h2>

        <p>Hello ${updatedRequest.employee.name},</p>

        <p>
          Your lost asset request has been updated.
        </p>

        <ul>
          <li>
            <strong>Asset:</strong>
            ${updatedRequest.asset.assetName}
          </li>

          <li>
            <strong>Status:</strong>
            ${updatedRequest.status}
          </li>
        </ul>
        `
      );

      res.json({
        success: true,
        message:
          "Lost asset request updated successfully",
        updatedRequest,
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