import crypto from "crypto";

import EmployeeMaster from "../models/EmployeeMaster.js";
import EmailVerification from "../models/EmailVerification.js";

import sendEmail from "../utils/sendEmail.js";

// =========================
// SEND VERIFICATION EMAIL
// =========================
export const sendVerificationEmail =
  async (req, res) => {

    try {

      const {
        employeeId,
        email,
      } = req.body;

      // CREATE TOKEN
      const token =
        crypto
          .randomBytes(32)
          .toString("hex");

      // EXPIRE IN 10 MINUTES
      const expiresAt =
        new Date(
          Date.now() +
            10 * 60 * 1000
        );

      // REMOVE OLD TOKENS
      await EmailVerification.deleteMany({
        email,
      });

      // SAVE TOKEN
      await EmailVerification.create({
        employeeId,
        email,
        token,
        expiresAt,
      });

      // FRONTEND LINK
      const verificationLink =
        `${process.env.FRONTEND_URL}/verify-email/${token}`;

      // SEND MAIL
      await sendEmail(
        email,
        "Verify Your Email",
        `
        <h2>Email Verification</h2>

        <p>
          Click the button below to verify your email.
        </p>

        <a
          href="${verificationLink}"
          style="
            background:black;
            color:white;
            padding:12px 20px;
            border-radius:8px;
            text-decoration:none;
            display:inline-block;
            margin-top:10px;
          "
        >
          Verify Email
        </a>

        <p style="margin-top:20px;">
          This link expires in 10 minutes.
        </p>
        `
      );

      res.status(200).json({
        success: true,
        message:
          "Verification email sent successfully",
      });

    } catch (error) {

      console.log(error);

      res.status(500).json({
        success: false,
        message:
          "Failed to send verification email",
      });
    }
  };

// =========================
// VERIFY TOKEN
// =========================
export const verifyEmailToken =
  async (req, res) => {

    try {

      const { token } =
        req.params;

      // FIND TOKEN
      const verification =
        await EmailVerification.findOne({
          token,
        });

      // INVALID
      if (!verification) {

        return res.status(400).json({
          success: false,
          message:
            "Invalid verification link",
        });
      }

      // EXPIRED
      if (
        verification.expiresAt <
        new Date()
      ) {

        return res.status(400).json({
          success: false,
          message:
            "Verification link expired",
        });
      }

      // VERIFIED
      verification.verified = true;

      await verification.save();

      // GET EMPLOYEE DETAILS
      const employee =
        await EmployeeMaster.findOne({
          employeeId:
            verification.employeeId,
        });

      res.status(200).json({
        success: true,

        message:
          "Email verified successfully",

        employeeId:
          verification.employeeId,

        email:
          verification.email,

        name:
          employee?.employeeName ||
          "",
      });

    } catch (error) {

      console.log(error);

      res.status(500).json({
        success: false,
        message:
          "Verification failed",
      });
    }
  };