import { useEffect, useState } from "react";

import axios from "axios";

import Navbar from "../components/Navbar";

import {
  Laptop,
  Users,
  ShieldCheck,
} from "lucide-react";

import toast from "react-hot-toast";

const AssignAsset = () => {

  const [availableAssets, setAvailableAssets] =
    useState([]);

  const [users, setUsers] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

  const [formData, setFormData] =
    useState({

      assetId: "",
      employeeId: "",
      returnDate: "",
    });

  // =====================
  // FETCH ASSETS
  // =====================

  const fetchAssets =
    async () => {

      try {

        const { data } =
          await axios.get(

            "http://localhost:5009/api/assets",

            {
              headers: {
                Authorization:
                  `Bearer ${localStorage.getItem("token")}`,
              },
            }

          );

        const available =
          data.filter(
            (asset) =>
              asset.status ===
              "Available"
          );

        setAvailableAssets(
          available
        );

      } catch (error) {

        console.log(error);

        toast.error(
          "Failed to fetch assets"
        );

      }

    };

  // =====================
  // FETCH USERS
  // =====================

  const fetchUsers =
    async () => {

      try {

        const { data } =
          await axios.get(

            "http://localhost:5009/api/users",

            {
              headers: {
                Authorization:
                  `Bearer ${localStorage.getItem("token")}`,
              },
            }

          );

        const employees =
          data.filter(
            (user) =>
              user.role !==
              "admin"
          );

        setUsers(employees);

      } catch (error) {

        console.log(error);

        toast.error(
          "Failed to fetch users"
        );

      }

    };

  // =====================
  // ASSIGN ASSET
  // =====================

  const handleAssign =
    async (e) => {

      e.preventDefault();

      if (
        !formData.assetId ||
        !formData.employeeId ||
        !formData.returnDate
      ) {

        toast.error(
          "Please fill all fields"
        );

        return;
      }

      try {

        setLoading(true);

        await axios.put(

          `http://localhost:5009/api/assets/assign/${formData.assetId}`,

          {
            employeeId:
              formData.employeeId,

            returnDate:
              formData.returnDate,
          },

          {
            headers: {
              Authorization:
                `Bearer ${localStorage.getItem("token")}`,
            },
          }

        );

        toast.success(
          "Asset assigned successfully"
        );

        setFormData({

          assetId: "",
          employeeId: "",
          returnDate: "",
        });

        fetchAssets();

      } catch (error) {

        console.log(error);

        toast.error(

          error.response?.data
            ?.message ||

          "Failed to assign asset"

        );

      } finally {

        setLoading(false);

      }

    };

  // =====================
  // USE EFFECT
  // =====================

  useEffect(() => {

    fetchAssets();

    fetchUsers();

  }, []);

  return (

    <div className="min-h-screen bg-gray-100">

      <Navbar />

      <div className="p-6">

        {/* PAGE HEADER */}
        <div className="mb-6">

          <h1 className="text-3xl font-bold text-gray-900">

            Assign Assets

          </h1>

          <p className="text-gray-500 mt-1">

            Allocate office assets to employees

          </p>

        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">

          {/* AVAILABLE */}
          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-gray-500">

                  Available Assets

                </p>

                <h2 className="text-3xl font-bold text-blue-600 mt-2">

                  {availableAssets.length}

                </h2>

              </div>

              <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center">

                <Laptop
                  className="text-blue-600"
                  size={28}
                />

              </div>

            </div>

          </div>

          {/* EMPLOYEES */}
          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-gray-500">

                  Employees

                </p>

                <h2 className="text-3xl font-bold text-indigo-600 mt-2">

                  {users.length}

                </h2>

              </div>

              <div className="w-14 h-14 rounded-2xl bg-indigo-100 flex items-center justify-center">

                <Users
                  className="text-indigo-600"
                  size={28}
                />

              </div>

            </div>

          </div>

          {/* STATUS */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-5 text-white shadow-lg">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-blue-100">

                  System Status

                </p>

                <h2 className="text-xl font-semibold mt-2">

                  Asset Allocation Active

                </h2>

              </div>

              <ShieldCheck
                size={34}
              />

            </div>

          </div>

        </div>

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* LEFT FORM */}
          <div className="lg:col-span-2 bg-white rounded-3xl border border-gray-100 shadow-sm p-6">

            <form
              onSubmit={
                handleAssign
              }
              className="space-y-5"
            >

              {/* ASSET */}
              <div>

                <label className="block text-sm font-medium text-gray-700 mb-2">

                  Select Asset

                </label>

                <select
                  value={
                    formData.assetId
                  }
                  onChange={(e) =>
                    setFormData({
                      ...formData,

                      assetId:
                        e.target
                          .value,
                    })
                  }
                  className="w-full h-11 px-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
                >

                  <option value="">
                    Choose Asset
                  </option>

                  {availableAssets.map(
                    (asset) => (

                      <option
                        key={
                          asset._id
                        }
                        value={
                          asset._id
                        }
                      >

                        {
                          asset.assetName
                        }
                        {" — "}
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

                <label className="block text-sm font-medium text-gray-700 mb-2">

                  Select Employee

                </label>

                <select
                  value={
                    formData.employeeId
                  }
                  onChange={(e) =>
                    setFormData({
                      ...formData,

                      employeeId:
                        e.target
                          .value,
                    })
                  }
                  className="w-full h-11 px-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
                >

                  <option value="">
                    Choose Employee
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

                      </option>

                    )
                  )}

                </select>

              </div>

              {/* RETURN DATE */}
              <div>

                <label className="block text-sm font-medium text-gray-700 mb-2">

                  Return Deadline

                </label>

                <input
                  type="date"
                  value={
                    formData.returnDate
                  }
                  onChange={(e) =>
                    setFormData({
                      ...formData,

                      returnDate:
                        e.target
                          .value,
                    })
                  }
                  className="w-full h-11 px-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
                />

              </div>

              {/* BUTTON */}
              <button
                type="submit"
                disabled={loading}
                className="w-full h-11 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium transition disabled:opacity-50"
              >

                {loading
                  ? "Assigning..."
                  : "Assign Asset"}

              </button>

            </form>

          </div>

          {/* RIGHT SIDE */}
          <div className="space-y-5">

            {/* TIPS */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5">

              <h3 className="text-lg font-semibold text-gray-900 mb-4">

                Assignment Tips

              </h3>

              <div className="space-y-3 text-sm text-gray-600">

                <div className="p-3 rounded-xl bg-blue-50 border border-blue-100">

                  Ensure employees are active before assigning assets.

                </div>

                <div className="p-3 rounded-xl bg-indigo-50 border border-indigo-100">

                  Track return deadlines carefully to avoid overdue devices.

                </div>

                <div className="p-3 rounded-xl bg-green-50 border border-green-100">

                  QR-enabled assets can be scanned instantly for faster allocation.

                </div>

              </div>

            </div>

            {/* QUICK PANEL */}
            <div className="bg-gradient-to-br from-gray-900 to-black rounded-3xl p-6 text-white shadow-lg">

              <p className="text-sm text-gray-400">

                Asset Operations

              </p>

              <h2 className="text-5xl font-bold mt-3">

                {
                  availableAssets.length
                }

              </h2>

              <p className="text-gray-400 mt-3 text-sm leading-relaxed">

                Assets currently available for employee allocation in the system.

              </p>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

};

export default AssignAsset;