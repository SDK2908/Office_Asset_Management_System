import express from "express";

import DamageRequest from "../models/DamageRequest.js";
import User from "../models/User.js";
import Asset from "../models/Asset.js";

import sendEmail from "../utils/sendEmail.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// ==========================
// CREATE DAMAGE REQUEST
// ==========================
router.post(
  "/",
  protect,
  async (req, res) => {

    try {

      const {
        employee,
        asset,
        roleType,
        location,
        assetType,
        spareParts,
        damageDescription,
        incidentDescription,
        incidentLocation,
        attachments,
        payrollDeclaration,
      } = req.body;

      const damageRequest =
        await DamageRequest.create({

          employee,
          asset,

          roleType:
            roleType || "SELF",

          location,

          assetType,

          spareParts:
            spareParts || [],

          damageDescription,

          incidentDescription,

          incidentLocation,

          attachments:
            attachments || [],

          payrollDeclaration,

        });

      // EMAIL
      const user =
        await User.findById(employee);

      const assetData =
        await Asset.findById(asset);

      if (user && assetData) {

        await sendEmail(

          user.email,

          "Damage Request Submitted",

          `
          <h2>Damage Request Submitted</h2>

          <p>Hello ${user.name},</p>

          <p>
            Your damage request has been submitted successfully.
          </p>

          <ul>
            <li>
              <strong>Asset:</strong>
              ${assetData.assetName}
            </li>

            <li>
              <strong>Asset Tag:</strong>
              ${assetData.assetTag}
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
          "Damage request submitted successfully",

        damageRequest,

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
// GET ALL
// ==========================
router.get(
  "/",
  protect,
  async (req, res) => {

    try {

      const requests =
        await DamageRequest.find()

          .populate(
            "employee",
            "name email employeeId"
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

// ==========================
// MY REQUESTS
// ==========================
router.get(
  "/my/:userId",
  protect,
  async (req, res) => {

    try {

      const requests =
        await DamageRequest.find({
          employee:
            req.params.userId,
        })

          .populate(
            "asset",
            "assetName assetTag category"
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

// ==========================
// UPDATE STATUS
// ==========================
router.put(
  "/:id",
  protect,
  async (req, res) => {

    try {

      const updatedRequest =
        await DamageRequest.findByIdAndUpdate(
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
            "Damage request not found",
        });
      }

      // EMAIL
      await sendEmail(

        updatedRequest.employee.email,

        "Damage Request Status Updated",

        `
        <h2>Damage Request Update</h2>

        <p>Hello ${updatedRequest.employee.name},</p>

        <p>
          Your damage request status has been updated.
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
          "Damage request updated successfully",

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