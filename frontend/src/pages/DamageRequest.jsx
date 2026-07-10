import { useEffect, useState } from "react";

import axios from "axios";

import Navbar from "../components/Navbar";

import {
  UploadCloud,
  ShieldAlert,
  CheckCircle2,
  FileImage,
  Laptop,
  MapPin,
  FileText,
  AlertTriangle,
} from "lucide-react";

const DamageRequest = () => {

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const userId = user?._id;

  const [allocations, setAllocations] =
    useState([]);

  const [uploadedFiles, setUploadedFiles] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

  const [formData, setFormData] =
    useState({
      asset: "",
      assetType: "",
      incidentLocation: "",
      damageDescription: "",
      incidentDescription: "",
      payrollDeclaration: false,
    });

  const [message, setMessage] =
    useState("");

  const [error, setError] =
    useState("");

  // =========================
  // FETCH MY ASSETS
  // =========================
  const fetchMyAssets =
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

        setAllocations(
          data.allocations
        );

      } catch (error) {

        console.log(error);
      }
    };

  useEffect(() => {

    fetchMyAssets();

  }, []);

  // =========================
  // HANDLE CHANGE
  // =========================
  const handleChange =
    (e) => {

      const {
        name,
        value,
        type,
        checked,
      } = e.target;

      setFormData({
        ...formData,

        [name]:
          type === "checkbox"
            ? checked
            : value,
      });
    };

  // =========================
  // FILE UPLOAD
  // =========================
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

  // =========================
  // SUBMIT
  // =========================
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
            "http://localhost:5009/api/damage-requests",
            {
              employee:
                userId,

              asset:
                formData.asset,

              roleType:
                "SELF",

              location:
                formData.incidentLocation,

              assetType:
                formData.assetType,

              spareParts: [],

              damageDescription:
                formData.damageDescription,

              incidentDescription:
                formData.incidentDescription,

              incidentLocation:
                formData.incidentLocation,

              payrollDeclaration:
                formData.payrollDeclaration,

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

        setUploadedFiles([]);

        setFormData({
          asset: "",
          assetType: "",
          incidentLocation: "",
          damageDescription: "",
          incidentDescription: "",
          payrollDeclaration: false,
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

          <div className="w-16 h-16 rounded-3xl bg-red-100 text-red-600 flex items-center justify-center shadow-sm">

            <ShieldAlert size={30} />

          </div>

          <div>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">

              Damage Asset Request

            </h1>

            <p className="text-gray-500 mt-1">

              Submit damaged company hardware reports

            </p>

          </div>

        </div>

    
  

      </div>

      {/* FORM CARD */}
      <div className="bg-white border border-gray-200 rounded-[32px] shadow-sm p-6 md:p-8 max-w-5xl">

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

          {/* GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

            {/* ASSET */}
            <div>

              <label className="mb-3 text-sm font-semibold text-gray-800 flex items-center gap-2">

                <Laptop size={17} />

                Select Assigned Asset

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
                className="w-full border border-gray-200 bg-gray-50 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-red-500 transition"
              >

                <option value="">
                  Choose Asset
                </option>

                {allocations.map(
                  (
                    allocation
                  ) => (

                    <option
                      key={
                        allocation._id
                      }
                      value={
                        allocation.asset?._id
                      }
                    >

                      {
                        allocation.asset?.assetTag
                      }

                      {" — "}

                      {
                        allocation.asset?.assetName
                      }

                    </option>
                  )
                )}

              </select>

            </div>

            {/* ASSET TYPE */}
            <div>

              <label className="mb-3 text-sm font-semibold text-gray-800 flex items-center gap-2">

                <FileText size={17} />

                Asset Type

              </label>

              <select
                name="assetType"
                value={
                  formData.assetType
                }
                onChange={
                  handleChange
                }
                required
                className="w-full border border-gray-200 bg-gray-50 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-red-500 transition"
              >

                <option value="">
                  Select Type
                </option>

                <option value="LAPTP">
                  Laptop
                </option>

                <option value="MONIT">
                  Monitor
                </option>

                <option value="DESKT">
                  Desktop
                </option>

                <option value="IPLPH">
                  Mobile Phone
                </option>

              </select>

            </div>

          </div>

          {/* LOCATION */}
          <div>

            <label className="mb-3 text-sm font-semibold text-gray-800 flex items-center gap-2">

              <MapPin size={17} />

              Incident Location

            </label>

            <input
              type="text"
              name="incidentLocation"
              value={
                formData.incidentLocation
              }
              onChange={
                handleChange
              }
              required
              placeholder="Example: Chennai Office Floor 3"
              className="w-full border border-gray-200 bg-gray-50 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-red-500 transition"
            />

          </div>

          {/* DAMAGE DESCRIPTION */}
          <div>

            <label className="mb-3 text-sm font-semibold text-gray-800">

              Damage Description

            </label>

            <textarea
              name="damageDescription"
              value={
                formData.damageDescription
              }
              onChange={
                handleChange
              }
              rows="4"
              required
              placeholder="Describe the damage clearly"
              className="w-full border border-gray-200 bg-gray-50 rounded-2xl px-5 py-4 resize-none focus:outline-none focus:ring-2 focus:ring-red-500 transition"
            />

          </div>

          {/* INCIDENT DETAILS */}
          <div>

            <label className="mb-3 text-sm font-semibold text-gray-800">

              Incident Details

            </label>

            <textarea
              name="incidentDescription"
              value={
                formData.incidentDescription
              }
              onChange={
                handleChange
              }
              rows="5"
              required
              placeholder="Explain what happened"
              className="w-full border border-gray-200 bg-gray-50 rounded-2xl px-5 py-4 resize-none focus:outline-none focus:ring-2 focus:ring-red-500 transition"
            />

          </div>

          {/* WARNING */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-3xl p-5 flex gap-4">

            <ShieldAlert
              className="text-yellow-600 mt-1"
              size={24}
            />

            <div>

              <h3 className="font-bold text-yellow-800 mb-1">

                Important Notice

              </h3>

              <p className="text-yellow-700 leading-relaxed text-sm">

                Damage caused due to negligence may result in recovery charges or disciplinary action.

              </p>

            </div>

          </div>

          {/* FILE UPLOAD */}
          <div>

            <label className="block mb-4 font-semibold text-gray-800">

              Upload Evidence

            </label>

            <label className="border-2 border-dashed border-gray-300 bg-gray-50 hover:bg-gray-100 rounded-3xl p-10 flex flex-col items-center justify-center cursor-pointer transition">

              <UploadCloud
                size={42}
                className="text-gray-400 mb-4"
              />

              <p className="font-semibold text-gray-700">

                Upload photos or supporting documents

              </p>

              <p className="text-sm text-gray-500 mt-2">

                PNG, JPG or PDF supported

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

            {/* FILES */}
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
                        className="text-red-500"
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

          {/* DECLARATION */}
          <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 flex items-start gap-4">

            <input
              type="checkbox"
              name="payrollDeclaration"
              checked={
                formData.payrollDeclaration
              }
              onChange={
                handleChange
              }
              className="mt-1 w-4 h-4"
              required
            />

            <p className="text-sm text-gray-700 leading-relaxed">

              I understand recovery charges may apply based on the investigation outcome and company policy.

            </p>

          </div>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-200"
          >

            {loading
              ? "Submitting..."
              : "Submit Damage Request"}

          </button>

        </form>

      </div>

    </div>

  );
};

export default DamageRequest;