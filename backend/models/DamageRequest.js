import mongoose from "mongoose";

const damageRequestSchema =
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

      // SELF / OTHERS
      roleType: {
        type: String,
        enum: [
          "SELF",
          "OTHERS",
        ],
        default: "SELF",
      },

      // LOCATION
      location: {
        type: String,
        required: true,
      },

      // HARDWARE TYPE
      assetType: {
        type: String,
        enum: [
          "DESKT",
          "DTMAC",
          "LAPTP",
          "LTMAC",
          "MONIT",
          "TABLT",
          "IPAAD",
          "IPLPH",
        ],
        required: true,
      },

      // SPARE PARTS
      spareParts: [
        {
          type: String,
        },
      ],

      // DAMAGE DESCRIPTION
      damageDescription: {
        type: String,
        required: true,
        minlength: 30,
      },

      // INCIDENT DESCRIPTION
      incidentDescription: {
        type: String,
        required: true,
        minlength: 30,
      },

      // INCIDENT LOCATION
      incidentLocation: {
        type: String,
        required: true,
        minlength: 30,
      },

      // FILES
      attachments: [
        {
          type: String,
        },
      ],

      // PAYROLL DECLARATION
      payrollDeclaration: {
        type: Boolean,
        required: true,
      },

      // REQUEST STATUS
      status: {
        type: String,
        enum: [
          "Pending",
          "DM Review",
          "Approved",
          "Rejected",
          "Repair In Progress",
          "Completed",
        ],
        default: "Pending",
      },

      // MANAGER COMMENTS
      managerComments: {
        type: String,
        default: "",
      },

      // REPAIR COST
      repairCost: {
        type: Number,
        default: 0,
      },

    },

    {
      timestamps: true,
    }
  );

const DamageRequest =
  mongoose.model(
    "DamageRequest",
    damageRequestSchema
  );

export default DamageRequest;