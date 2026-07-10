import mongoose from "mongoose";

const employeeMasterSchema = new mongoose.Schema(
  {
    employeeId: {
      type: String,
      required: true,
      unique: true,
    },

    employeeName: {
      type: String,
      required: true,
    },

    employeeEmail: {
      type: String,
      required: true,
      unique: true,
    },

    department: {
      type: String,
      default: "General",
    },

    isRegistered: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "EmployeeMaster",
  employeeMasterSchema
);