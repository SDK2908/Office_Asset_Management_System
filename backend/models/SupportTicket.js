import mongoose from "mongoose";

const supportTicketSchema =
  new mongoose.Schema(
    {
      employee: {
        type:
          mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },

      asset: {
        type:
          mongoose.Schema.Types.ObjectId,
        ref: "Asset",
        required: true,
      },

      issueType: {
        type: String,
        required: true,
      },

      priority: {
        type: String,
        enum: [
          "Low",
          "Medium",
          "High",
          "Critical",
        ],
        default: "Medium",
      },

      description: {
        type: String,
        required: true,
      },

      attachments: [
        {
          type: String,
        },
      ],

      status: {
        type: String,
        enum: [
          "Open",
          "In Progress",
          "Waiting for Parts",
          "Resolved",
          "Rejected",
        ],
        default: "Open",
      },

      assignedTechnician: {
        type: String,
      },

      resolutionNotes: {
        type: String,
      },

      resolvedAt: {
        type: Date,
      },
    },

    {
      timestamps: true,
    }
  );

const SupportTicket =
  mongoose.model(
    "SupportTicket",
    supportTicketSchema
  );

export default SupportTicket;