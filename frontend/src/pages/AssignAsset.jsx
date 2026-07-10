// src/pages/AssignAsset.jsx

import { useEffect, useState } from "react";

import axios from "axios";

import Navbar from "../components/Navbar";

import {
  ClipboardCheck,
  CalendarDays,
  Laptop,
  UserRound,
  CheckCircle2,
} from "lucide-react";

const AssignAsset = () => {

  const [assets, setAssets] =
    useState([]);

  const [users, setUsers] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [formData, setFormData] =
    useState({
      assetId: "",
      employeeId: "",
      returnDate: "",
    });

  const [message, setMessage] =
    useState("");

  const [success, setSuccess] =
    useState(false);

  // =========================
  // FETCH ASSETS
  // =========================
  const fetchAssets =
    async () => {

      try {

        const token =
          localStorage.getItem(
            "token"
          );

        const { data } =
          await axios.get(
            "http://localhost:5009/api/assets",
            {
              headers: {
                Authorization:
                  `Bearer ${token}`,
              },
            }
          );

        setAssets(

          data.assets.filter(
            (asset) =>
              asset.status ===
              "Available"
          )

        );

      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);
      }
    };

  // =========================
  // FETCH USERS
  // =========================
  const fetchUsers =
    async () => {

      try {

        const token =
          localStorage.getItem(
            "token"
          );

        const { data } =
          await axios.get(
            "http://localhost:5009/api/users",
            {
              headers: {
                Authorization:
                  `Bearer ${token}`,
              },
            }
          );

        setUsers(
          data.filter(
            (user) =>
              user.role ===
              "employee"
          )
        );

      } catch (error) {

        console.log(error);
      }
    };

  useEffect(() => {

    fetchAssets();

    fetchUsers();

  }, []);

  // =========================
  // HANDLE CHANGE
  // =========================
  const handleChange =
    (e) => {

      setFormData({
        ...formData,

        [e.target.name]:
          e.target.value,
      });
    };

  // =========================
  // ASSIGN ASSET
  // =========================
  const handleSubmit =
    async (e) => {

      e.preventDefault();

      try {

        const token =
          localStorage.getItem(
            "token"
          );

        const { data } =
          await axios.post(
            "http://localhost:5009/api/allocations",
            {
              assetId:
                formData.assetId,

              userId:
                formData.employeeId,

              returnDeadline:
                formData.returnDate,
            },
            {
              headers: {
                Authorization:
                  `Bearer ${token}`,
              },
            }
          );

        setSuccess(true);

        setMessage(
          data.message
        );

        fetchAssets();

        setFormData({
          assetId: "",
          employeeId: "",
          returnDate: "",
        });

      } catch (error) {

        console.log(error);

        setSuccess(false);

        setMessage(
          error.response?.data
            ?.message ||
            "Failed to assign asset"
        );
      }
    };

  return (

    <div className="min-h-screen bg-gray-100 p-6">

      {/* NAVBAR */}
      <Navbar notifications={[]} />

      {/* HEADER */}
      <div className="mb-8 flex items-center justify-between flex-wrap gap-4">

        <div>

          <div className="flex items-center gap-3">

            <div className="w-14 h-14 rounded-3xl bg-green-100 text-green-600 flex items-center justify-center">

              <ClipboardCheck
                size={28}
              />

            </div>

            <div>

              <h1 className="text-3xl font-bold text-gray-900">

                Assign Assets

              </h1>

              <p className="text-gray-500 mt-1">

                Allocate office assets to employees

              </p>

            </div>

          </div>

        </div>

        {/* STATS */}
        <div className="flex gap-4">

          <div className="bg-white border border-gray-200 rounded-2xl px-5 py-4 min-w-[140px]">

            <p className="text-sm text-gray-500">

              Available Assets

            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-1">

              {assets.length}

            </h2>

          </div>

          <div className="bg-white border border-gray-200 rounded-2xl px-5 py-4 min-w-[140px]">

            <p className="text-sm text-gray-500">

              Employees

            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-1">

              {users.length}

            </h2>

          </div>

        </div>

      </div>

      {/* MAIN CARD */}
      <div className="bg-white border border-gray-200 rounded-[32px] shadow-sm p-8 max-w-4xl">

        {/* MESSAGE */}
        {message && (

          <div
            className={`mb-6 rounded-2xl p-4 flex items-center gap-3 ${
              success
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >

            <CheckCircle2
              size={20}
            />

            {message}

          </div>

        )}

        {/* LOADING */}
        {loading ? (

          <div className="text-center py-10 text-gray-500">

            Loading assets...

          </div>

        ) : (

          <form
            onSubmit={
              handleSubmit
            }
            className="space-y-7"
          >

            {/* ASSET */}
            <div>

              <label className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">

                <Laptop
                  size={17}
                />

                Select Asset

              </label>

              <select
                name="assetId"
                value={
                  formData.assetId
                }
                onChange={
                  handleChange
                }
                required
                className="w-full border border-gray-300 bg-gray-50 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-green-500 transition"
              >

                <option value="">
                  Choose an asset
                </option>

                {assets.map(
                  (asset) => (

                    <option
                      key={
                        asset._id
                      }
                      value={
                        asset._id
                      }
                    >

                      {asset.assetName}
                      {" "}
                      •
                      {" "}
                      {
                        asset.assetTag
                      }

                    </option>

                  )
                )}

              </select>

            </div>

            {/* EMPLOYEE */}
            <div>

              <label className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">

                <UserRound
                  size={17}
                />

                Select Employee

              </label>

              <select
                name="employeeId"
                value={
                  formData.employeeId
                }
                onChange={
                  handleChange
                }
                required
                className="w-full border border-gray-300 bg-gray-50 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-green-500 transition"
              >

                <option value="">
                  Choose employee
                </option>

                {users.map(
                  (user) => (

                    <option
                      key={
                        user._id
                      }
                      value={
                        user._id
                      }
                    >

                      {user.name}
                      {" "}
                      •
                      {" "}
                      {
                        user.employeeId
                      }

                    </option>

                  )
                )}

              </select>

            </div>

            {/* DATE */}
            <div>

              <label className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">

                <CalendarDays
                  size={17}
                />

                Return Deadline

              </label>

              <input
                type="date"
                name="returnDate"
                value={
                  formData.returnDate
                }
                onChange={
                  handleChange
                }
                required
                className="w-full border border-gray-300 bg-gray-50 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-green-500 transition"
              />

            </div>

            {/* BUTTON */}
            <button
              type="submit"
              className="w-full bg-black hover:bg-gray-800 text-white py-4 rounded-2xl font-semibold transition"
            >

              Assign Asset

            </button>

          </form>

        )}

      </div>

    </div>
  );
};

export default AssignAsset;