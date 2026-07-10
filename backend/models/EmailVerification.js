import mongoose from "mongoose";

const emailVerificationSchema =
  new mongoose.Schema(
    {
      employeeId: {
        type: String,
        required: true,
      },

      email: {
        type: String,
        required: true,
      },

      token: {
        type: String,
        required: true,
      },

      expiresAt: {
        type: Date,
        required: true,
      },

      verified: {
        type: Boolean,
        default: false,
      },
    },
    {
      timestamps: true,
    }
  );

export default mongoose.model(
  "EmailVerification",
  emailVerificationSchema
);