import mongoose from "mongoose";

const lostAssetSchema =
  new mongoose.Schema(
    {

      // EMPLOYEE
      employee: {
        type:
          mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },

      // ASSET
      asset: {
        type:
          mongoose.Schema.Types.ObjectId,
        ref: "Asset",
        required: true,
      },

      // INSIDE / OUTSIDE
      scope: {
        type: String,
        enum: [
          "Inside Campus",
          "Outside Campus",
        ],
        required: true,
      },

      // FIR ID
      firId: {
        type: String,
        default: "",
      },

      // FIR COPY
      firCopy: {
        type: String,
        default: "",
      },

      // LOST DESCRIPTION
      lostDescription: {
        type: String,
        required: true,
        minlength: 20,
      },

      // INCIDENT DETAILS
      incidentTime: {
        type: String,
        required: true,
        minlength: 20,
      },

      // ATTACHMENTS
      attachments: [
        {
          type: String,
        },
      ],

      // DECLARATION
      confirmation: {
        type: Boolean,
        required: true,
      },

      // STATUS
      status: {
        type: String,
        enum: [
          "Pending",
          "Insurance Review",
          "Approved",
          "Rejected",
          "Recovered",
        ],
        default: "Pending",
      },

      // COMMENTS
      insuranceComments: {
        type: String,
        default: "",
      },

    },

    {
      timestamps: true,
    }
  );

const LostAsset =
  mongoose.model(
    "LostAsset",
    lostAssetSchema
  );

export default LostAsset;