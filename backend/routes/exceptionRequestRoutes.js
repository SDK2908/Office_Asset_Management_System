import express from "express";

import ExceptionRequest from "../models/ExceptionRequest.js";
import User from "../models/User.js";

import sendEmail from "../utils/sendEmail.js";

const router = express.Router();

// CREATE REQUEST
router.post("/", async (req, res) => {

  try {

    const request =
      await ExceptionRequest.create(
        req.body
      );

    const user =
      await User.findById(
        req.body.employee
      );

    if (user) {

      await sendEmail(

        user.email,

        "Exception Request Submitted",

        `
        <h2>Exception Request Submitted</h2>

        <p>Hello ${user.name},</p>

        <p>
          Your exception request has been submitted successfully.
        </p>

        <ul>
          <li>
            <strong>Type:</strong>
            ${request.exceptionType}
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
        "Exception request submitted successfully",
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
      await ExceptionRequest.find()

        .populate(
          "employee",
          "name email"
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
        await ExceptionRequest.find({
          employee:
            req.params.userId,
        })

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
        await ExceptionRequest.findByIdAndUpdate(
          req.params.id,
          req.body,
          {
            new: true,
          }
        )

          .populate(
            "employee",
            "name email"
          );

      if (!updatedRequest) {

        return res.status(404).json({
          success: false,
          message:
            "Exception request not found",
        });
      }

      // EMAIL
      await sendEmail(

        updatedRequest.employee.email,

        "Exception Request Status Updated",

        `
        <h2>Exception Request Updated</h2>

        <p>Hello ${updatedRequest.employee.name},</p>

        <p>
          Your exception request status has been updated.
        </p>

        <ul>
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
          "Exception request updated successfully",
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