import mongoose from "mongoose";

const exceptionRequestSchema =
  new mongoose.Schema(
    {

      // EMPLOYEE
      employee: {
        type:
          mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },

      // APPROVER
      approver: {
        type: String,
        required: true,
      },

      // EXCEPTION TYPE
      exceptionType: {
        type: String,
        required: true,
      },

      // OTHER EXCEPTION
      otherException: {
        type: String,
        default: "",
      },

      // ACCESS DAYS
      accessDays: {
        type: Number,
        required: true,
        min: 1,
      },

      // REASON
      reason: {
        type: String,
        required: true,
      },

      // BUSINESS JUSTIFICATION
      businessJustification: {
        type: String,
        required: true,
      },

      // STATUS
      status: {
        type: String,
        enum: [
          "Pending",
          "Manager Review",
          "Approved",
          "Rejected",
          "Expired",
        ],
        default: "Pending",
      },

      // COMMENTS
      reviewerComments: {
        type: String,
        default: "",
      },

    },

    {
      timestamps: true,
    }
  );

const ExceptionRequest =
  mongoose.model(
    "ExceptionRequest",
    exceptionRequestSchema
  ); 

export default ExceptionRequest;