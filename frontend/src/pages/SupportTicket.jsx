import { useEffect, useState } from "react";

import axios from "axios";

import Navbar from "../components/Navbar";

import {
  Wrench,
  CheckCircle2,
  AlertCircle,
  UploadCloud,
  FileImage,
  Laptop,
  ShieldCheck,
  Activity,
  Sparkles,
} from "lucide-react";

const SupportTicket = () => {

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const userId = user?._id;

  const [assets, setAssets] =
    useState([]);

  const [uploadedFiles, setUploadedFiles] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

  const [message, setMessage] =
    useState("");

  const [error, setError] =
    useState("");

  const [formData, setFormData] =
    useState({
      asset: "",
      issueType: "",
      priority: "Medium",
      description: "",
    });

  // FETCH ASSIGNED ASSETS
  const fetchAssets =
    async () => {

      try {

        const token =
          localStorage.getItem(
            "token"
          );

        const { data } =
          await axios.get(
            `http://localhost:5009/api/allocations/my/${userId}`,
            {
              headers: {
                Authorization:
                  `Bearer ${token}`,
              },
            }
          );

        const assignedAssets =
          data.allocations.map(
            (
              allocation
            ) =>
              allocation.asset
          );

        setAssets(
          assignedAssets
        );

      } catch (error) {

        console.log(error);
      }
    };

  useEffect(() => {

    fetchAssets();

  }, []);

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

  // FILE UPLOAD
  const handleFileUpload =
    async (e) => {

      try {

        const files =
          Array.from(
            e.target.files
          );

        const uploadedUrls =
          [];

        for (const file of files) {

          const uploadData =
            new FormData();

          uploadData.append(
            "file",
            file
          );

          const response =
            await fetch(
              "http://localhost:5009/api/upload",
              {
                method: "POST",
                body: uploadData,
              }
            );

          const data =
            await response.json();

          uploadedUrls.push({

            name: file.name,

            url:
              data.fileUrl,

          });
        }

        setUploadedFiles(
          uploadedUrls
        );

      } catch (error) {

        console.log(error);

        setError(
          "File upload failed"
        );
      }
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
            "http://localhost:5009/api/support-tickets",
            {
              employee:
                userId,

              asset:
                formData.asset,

              issueType:
                formData.issueType,

              priority:
                formData.priority,

              description:
                formData.description,

              attachments:
                uploadedFiles.map(
                  (
                    file
                  ) => file.url
                ),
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
          asset: "",
          issueType: "",
          priority: "Medium",
          description: "",
        });

        setUploadedFiles([]);

      } catch (error) {

        console.log(error);

        setError(
          error.response?.data?.message ||
          "Failed to submit support ticket"
        );

      } finally {

        setLoading(false);
      }
    };

  // PRIORITY COLOR
  const getPriorityColor =
    () => {

      switch (
        formData.priority
      ) {

        case "Critical":
          return "bg-red-100 text-red-700";

        case "High":
          return "bg-orange-100 text-orange-700";

        case "Medium":
          return "bg-yellow-100 text-yellow-700";

        default:
          return "bg-green-100 text-green-700";
      }
    };

  return (

    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-gray-50 to-gray-100 p-4 md:p-6">

      <Navbar notifications={[]} />

      {/* HEADER */}
      <div className="mb-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

        <div className="flex items-center gap-4">

          <div className="w-16 h-16 rounded-3xl bg-blue-100 text-blue-600 flex items-center justify-center shadow-sm">

            <Wrench size={30} />

          </div>

          <div>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">

              Support Ticket

            </h1>

            <p className="text-gray-500 mt-1">

              Report technical issues with assigned assets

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

            {/* ASSET */}
            <div>

              <label className="mb-3 text-sm font-semibold text-gray-800 flex items-center gap-2">

                <Laptop size={17} />

                Select Asset

              </label>

              <select
                name="asset"
                value={
                  formData.asset
                }
                onChange={
                  handleChange
                }
                required
                className="w-full border border-gray-200 bg-gray-50 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              >

                <option value="">
                  Choose Asset
                </option>

                {assets.map(
                  (asset) => (

                    <option
                      key={
                        asset?._id
                      }
                      value={
                        asset?._id
                      }
                    >

                      {
                        asset?.assetTag
                      }

                      {" — "}

                      {
                        asset?.assetName
                      }

                    </option>
                  )
                )}

              </select>

            </div>

            {/* ISSUE TYPE */}
            <div>

              <label className="mb-3 text-sm font-semibold text-gray-800 flex items-center gap-2">

                <Activity size={17} />

                Issue Type

              </label>

              <select
                name="issueType"
                value={
                  formData.issueType
                }
                onChange={
                  handleChange
                }
                required
                className="w-full border border-gray-200 bg-gray-50 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              >

                <option value="">
                  Select Issue Type
                </option>

                <option value="Hardware Failure">
                  Hardware Failure
                </option>

                <option value="Software Issue">
                  Software Issue
                </option>

                <option value="Battery Problem">
                  Battery Problem
                </option>

                <option value="Screen Damage">
                  Screen Damage
                </option>

                <option value="Keyboard Issue">
                  Keyboard Issue
                </option>

                <option value="Network Issue">
                  Network Issue
                </option>

                <option value="Device Slow">
                  Device Slow
                </option>

                <option value="Other">
                  Other
                </option>

              </select>

            </div>

          </div>

          {/* PRIORITY */}
          <div>

            <label className="mb-3 text-sm font-semibold text-gray-800 flex items-center gap-2">

              <ShieldCheck size={17} />

              Priority

            </label>

            <select
              name="priority"
              value={
                formData.priority
              }
              onChange={
                handleChange
              }
              required
              className="w-full border border-gray-200 bg-gray-50 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            >

              <option value="Low">
                Low
              </option>

              <option value="Medium">
                Medium
              </option>

              <option value="High">
                High
              </option>

              <option value="Critical">
                Critical
              </option>

            </select>

          </div>

          {/* DESCRIPTION */}
          <div>

            <label className="mb-3 text-sm font-semibold text-gray-800">

              Issue Description

            </label>

            <textarea
              name="description"
              value={
                formData.description
              }
              onChange={
                handleChange
              }
              rows="6"
              required
              placeholder="Explain the issue in detail"
              className="w-full border border-gray-200 bg-gray-50 rounded-2xl px-5 py-4 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />

          </div>

          {/* ALERT */}
          <div className="bg-blue-50 border border-blue-200 rounded-3xl p-5 flex gap-4">

            <AlertCircle
              className="text-blue-600 mt-1"
              size={24}
            />

            <div>

              <h3 className="font-bold text-blue-800 mb-1">

                Technical Review Required

              </h3>

              <p className="text-blue-700 text-sm leading-relaxed">

                The IT support team will review and resolve your issue based on the selected priority level.

              </p>

            </div>

          </div>

          {/* FILE UPLOAD */}
          <div>

            <label className="block mb-4 font-semibold text-gray-800">

              Upload Supporting Files

            </label>

            <label className="border-2 border-dashed border-gray-300 bg-gray-50 hover:bg-gray-100 rounded-3xl p-10 flex flex-col items-center justify-center cursor-pointer transition">

              <UploadCloud
                size={42}
                className="text-gray-400 mb-4"
              />

              <p className="font-semibold text-gray-700">

                Upload screenshots or issue evidence

              </p>

              <p className="text-sm text-gray-500 mt-2">

                JPG, PNG or PDF supported

              </p>

              <input
                type="file"
                multiple
                onChange={
                  handleFileUpload
                }
                className="hidden"
              />

            </label>

            {/* FILE PREVIEW */}
            {uploadedFiles.length >
              0 && (

              <div className="mt-5 grid gap-3">

                {uploadedFiles.map(
                  (
                    file,
                    index
                  ) => (

                    <div
                      key={index}
                      className="flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-2xl p-4"
                    >

                      <FileImage
                        size={20}
                        className="text-blue-500"
                      />

                      <p className="text-sm font-medium text-gray-700 truncate">

                        {file.name}

                      </p>

                    </div>
                  )
                )}

              </div>
            )}

          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-200 flex items-center gap-3"
          >

            <Wrench size={20} />

            {loading
              ? "Submitting..."
              : "Submit Support Ticket"}

          </button>

        </form>

      </div>

    </div>
  );
};

export default SupportTicket;