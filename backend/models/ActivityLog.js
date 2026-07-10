import mongoose from "mongoose";

const activityLogSchema =
  new mongoose.Schema(
    {
      asset: {
        type:
          mongoose.Schema.Types.ObjectId,
        ref: "Asset",
        required: true,
      },

      action: {
        type: String,
        required: true,
      },

      performedBy: {
        type:
          mongoose.Schema.Types.ObjectId,
        ref: "User",
      },

      details: {
        type: String,
        default: "",
      },

      oldStatus: {
        type: String,
        default: "",
      },

      newStatus: {
        type: String,
        default: "",
      },
    },
    {
      timestamps: true,
    }
  );

const ActivityLog =
  mongoose.model(
    "ActivityLog",
    activityLogSchema
  );

export default ActivityLog;