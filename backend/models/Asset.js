import mongoose from "mongoose";

const assetSchema = new mongoose.Schema(
  {
    assetName: {
      type: String,
      required: true,
      trim: true,
    },

    assetTag: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    category: {
      type: String,
      enum: [
        "Laptop",
        "Monitor",
        "Keyboard",
        "Mouse",
        "Phone",
        "Desktop",
        "Other",
      ],
      default: "Other",
    },

    brand: {
      type: String,
      default: "",
    },

    serialNumber: {
      type: String,
      default: "",
    },

    purchaseDate: {
      type: Date,
    },

    stock: {
      type: Number,
      default: 1,
    },

    status: {
  type: String,
  enum: [
    "Available",
    "Assigned",
    "Maintenance",
    "Pending Repair",
    "Lost",
    "Retired",
  ],
  default: "Available",
},

    // EMPLOYEE
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    department: {
      type: String,
      default: "",
    },

    returnDate: {
      type: Date,
      default: null,
    },

    notes: {
      type: String,
      default: "",
    },

    archived: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const Asset = mongoose.model(
  "Asset",
  assetSchema
);

export default Asset;