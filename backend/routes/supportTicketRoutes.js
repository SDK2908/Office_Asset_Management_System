import express from "express";

import SupportTicket from "../models/SupportTicket.js";
import User from "../models/User.js";

import sendEmail from "../utils/sendEmail.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// ==========================
// CREATE SUPPORT TICKET
// ==========================
router.post(
  "/",
  protect,
  async (req, res) => {

    try {

      const {
        employee,
        asset,
        issueType,
        priority,
        description,
        attachments,
      } = req.body;

      const ticket =
        await SupportTicket.create({

          employee,

          asset,

          issueType,

          priority,

          description,

          attachments,

        });

      // EMAIL
      const user =
        await User.findById(employee);

      if (user) {

        await sendEmail(

          user.email,

          "Support Ticket Created",

          `
          <h2>Support Ticket Submitted</h2>

          <p>Hello ${user.name},</p>

          <p>
            Your support request has been submitted successfully.
          </p>

          <ul>
            <li>
              <strong>Issue Type:</strong>
              ${issueType}
            </li>

            <li>
              <strong>Priority:</strong>
              ${priority}
            </li>

            <li>
              <strong>Status:</strong>
              Open
            </li>
          </ul>
          `
        );
      }

      res.status(201).json({

        success: true,

        message:
          "Support ticket submitted successfully",

        ticket,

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
// GET ALL TICKETS
// ==========================
router.get(
  "/",
  protect,
  async (req, res) => {

    try {

      const tickets =
        await SupportTicket.find()

          .populate(
            "employee",
            "name email employeeId"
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

        tickets,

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
// MY TICKETS
// ==========================
router.get(
  "/my/:userId",
  protect,
  async (req, res) => {

    try {

      const tickets =
        await SupportTicket.find({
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

        tickets,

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

      const updatedTicket =
        await SupportTicket.findByIdAndUpdate(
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

      if (!updatedTicket) {

        return res.status(404).json({

          success: false,

          message:
            "Support ticket not found",

        });
      }

      // EMAIL
      await sendEmail(

        updatedTicket.employee.email,

        "Support Ticket Status Updated",

        `
        <h2>Support Ticket Updated</h2>

        <p>Hello ${updatedTicket.employee.name},</p>

        <p>
          Your support request status has been updated.
        </p>

        <ul>
          <li>
            <strong>Status:</strong>
            ${updatedTicket.status}
          </li>
        </ul>
        `
      );

      res.json({

        success: true,

        message:
          "Support ticket updated successfully",

        updatedTicket,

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