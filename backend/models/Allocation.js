import mongoose from "mongoose";

const allocationSchema = new mongoose.Schema(
  {
    asset: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Asset",
      required: true,
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    allocatedDate: {
      type: Date,
      default: Date.now,
    },

    returnDeadline: {
      type: Date,
      required: true,
    },

    returnedDate: {
      type: Date,
    },

    status: {
      type: String,
      enum: ["Active", "Returned"],
      default: "Active",
    },
  },
  { timestamps: true }
);

const Allocation = mongoose.model(
  "Allocation",
  allocationSchema
);

export default Allocation;