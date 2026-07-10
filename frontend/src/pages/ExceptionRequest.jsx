import { useState } from "react";

import axios from "axios";

import Navbar from "../components/Navbar";

import {
  ClipboardList,
  CheckCircle2,
  ShieldAlert,
  ShieldCheck,
  CalendarDays,
  UserRound,
  Sparkles,
} from "lucide-react";

const ExceptionRequest = () => {

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const userId = user?._id;

  const [loading, setLoading] =
    useState(false);

  const [message, setMessage] =
    useState("");

  const [error, setError] =
    useState("");

  const [formData, setFormData] =
    useState({
      approver: "",
      exceptionType: "",
      otherException: "",
      accessDays: 1,
      reason: "",
      businessJustification: "",
    });

  // HANDLE CHANGE
  const handleChange =
    (e) => {

      const {
        name,
        value,
      } = e.target;

      setFormData({
        ...formData,
        [name]: value,
      });
    };

  // SUBMIT
  const handleSubmit =
    async (e) => {

      e.preventDefault();

      setLoading(true);

      setError("");
      setMessage("");

      try {

        const token =
          localStorage.getItem(
            "token"
          );

        const { data } =
          await axios.post(
            "http://localhost:5009/api/exception-requests",
            {
              employee:
                userId,

              approver:
                formData.approver,

              exceptionType:
                formData.exceptionType,

              otherException:
                formData.otherException,

              accessDays:
                Number(
                  formData.accessDays
                ),

              reason:
                formData.reason,

              businessJustification:
                formData.businessJustification,
            },
            {
              headers: {
                Authorization:
                  `Bearer ${token}`,
              },
            }
          );

        setMessage(
          data.message
        );

        setFormData({
          approver: "",
          exceptionType: "",
          otherException: "",
          accessDays: 1,
          reason: "",
          businessJustification: "",
        });

      } catch (error) {

        console.log(error);

        setError(
          error.response?.data?.message ||
          "Failed to submit request"
        );

      } finally {

        setLoading(false);
      }
    };

  return (

    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-gray-50 to-gray-100 p-4 md:p-6">

      <Navbar notifications={[]} />

      {/* HEADER */}
      <div className="mb-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

        <div className="flex items-center gap-4">

          <div className="w-16 h-16 rounded-3xl bg-purple-100 text-purple-600 flex items-center justify-center shadow-sm">

            <ClipboardList size={30} />

          </div>

          <div>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">

              Exception Access Request

            </h1>

            <p className="text-gray-500 mt-1">

              Request temporary policy or access exceptions

            </p>

          </div>

        </div>

        

      </div>

      {/* FORM */}
      <div className="bg-white rounded-[32px] border border-gray-200 shadow-sm p-6 md:p-8 max-w-5xl">

        {/* SUCCESS */}
        {message && (

          <div className="mb-6 bg-green-50 border border-green-200 text-green-700 p-5 rounded-2xl flex items-center gap-3">

            <CheckCircle2 size={22} />

            {message}

          </div>

        )}

        {/* ERROR */}
        {error && (

          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 p-5 rounded-2xl">

            {error}

          </div>

        )}

        <form
          onSubmit={
            handleSubmit
          }
          className="space-y-7"
        >

          {/* TOP GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

            {/* APPROVER */}
            <div>

              <label className="mb-3 text-sm font-semibold text-gray-800 flex items-center gap-2">

                <UserRound size={17} />

                Manager / Approver

              </label>

              <input
                type="text"
                name="approver"
                value={
                  formData.approver
                }
                onChange={
                  handleChange
                }
                required
                placeholder="Enter approver name"
                className="w-full border border-gray-200 bg-gray-50 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
              />

            </div>

            {/* TYPE */}
            <div>

              <label className="mb-3 text-sm font-semibold text-gray-800 flex items-center gap-2">

                <ShieldCheck size={17} />

                Exception Type

              </label>

              <select
                name="exceptionType"
                value={
                  formData.exceptionType
                }
                onChange={
                  handleChange
                }
                required
                className="w-full border border-gray-200 bg-gray-50 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
              >

                <option value="">
                  Select Exception Type
                </option>

                <option value="Admin Access">
                  Admin Access
                </option>

                <option value="USB Access">
                  USB Access
                </option>

                <option value="Remote Access">
                  Remote Access
                </option>

                <option value="Software Exception">
                  Software Exception
                </option>

                <option value="Encryption Exception">
                  Encryption Exception
                </option>

                <option value="Camera Access">
                  Camera Access
                </option>

                <option value="WiFi Access">
                  WiFi Access
                </option>

                <option value="Others">
                  Others
                </option>

              </select>

            </div>

          </div>

          {/* OTHER EXCEPTION */}
          {formData.exceptionType ===
            "Others" && (

            <div>

              <label className="mb-3 text-sm font-semibold text-gray-800">

                Specify Exception Type

              </label>

              <textarea
                name="otherException"
                value={
                  formData.otherException
                }
                onChange={
                  handleChange
                }
                rows="4"
                required
                placeholder="Describe your custom exception request"
                className="w-full border border-gray-200 bg-gray-50 rounded-2xl px-5 py-4 resize-none focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
              />

            </div>
          )}

          {/* ACCESS DAYS */}
          <div>

            <label className="mb-3 text-sm font-semibold text-gray-800 flex items-center gap-2">

              <CalendarDays size={17} />

              Access Duration (Days)

            </label>

            <input
              type="number"
              min="1"
              name="accessDays"
              value={
                formData.accessDays
              }
              onChange={
                handleChange
              }
              required
              className="w-full border border-gray-200 bg-gray-50 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
            />

          </div>

          {/* REASON */}
          <div>

            <label className="mb-3 text-sm font-semibold text-gray-800">

              Reason

            </label>

            <textarea
              name="reason"
              value={
                formData.reason
              }
              onChange={
                handleChange
              }
              rows="5"
              required
              placeholder="Explain why this exception is needed"
              className="w-full border border-gray-200 bg-gray-50 rounded-2xl px-5 py-4 resize-none focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
            />

          </div>

          {/* BUSINESS JUSTIFICATION */}
          <div>

            <label className="mb-3 text-sm font-semibold text-gray-800">

              Business Justification

            </label>

            <textarea
              name="businessJustification"
              value={
                formData.businessJustification
              }
              onChange={
                handleChange
              }
              rows="5"
              required
              placeholder="Describe the business impact and justification"
              className="w-full border border-gray-200 bg-gray-50 rounded-2xl px-5 py-4 resize-none focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
            />

          </div>

          {/* NOTICE */}
          <div className="bg-purple-50 border border-purple-200 rounded-3xl p-5 flex gap-4">

            <ShieldAlert
              className="text-purple-600 mt-1"
              size={24}
            />

            <div>

              <h3 className="font-bold text-purple-800 mb-1">

                Approval Required

              </h3>

              <p className="text-purple-700 text-sm leading-relaxed">

                All exception requests are reviewed by administrators before approval. Additional verification may be requested for high-risk access types.

              </p>

            </div>

          </div>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-200 flex items-center gap-3"
          >

            <ClipboardList size={20} />

            {loading
              ? "Submitting..."
              : "Submit Exception Request"}

          </button>

        </form>

      </div>

    </div>
  );
};

export default ExceptionRequest;