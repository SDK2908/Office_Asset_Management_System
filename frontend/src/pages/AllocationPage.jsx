import { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "../components/Navbar";

import {
  Laptop,
  Users,
  CalendarDays,
  CheckCircle2,
  PackageSearch,
} from "lucide-react";

const AllocationPage = () => {
  const [assets, setAssets] =
    useState([]);

  const [users, setUsers] =
    useState([]);

  const [assetId, setAssetId] =
    useState("");

  const [userId, setUserId] =
    useState("");

  const [
    returnDeadline,
    setReturnDeadline,
  ] = useState("");

  const token =
    localStorage.getItem(
      "token"
    );

  useEffect(() => {
    fetchAssets();
    fetchUsers();
  }, []);

  // FETCH ASSETS
  const fetchAssets =
    async () => {
      try {
        const res =
          await axios.get(
            "http://localhost:5009/api/assets"
          );

        setAssets(
          res.data.assets.filter(
            (asset) =>
              asset.status ===
              "Available"
          )
        );
      } catch (error) {
        console.log(error);
      }
    };

  // FETCH USERS
  const fetchUsers =
    async () => {
      try {
        const res =
          await axios.get(
            "http://localhost:5009/api/users",
            {
              headers: {
                Authorization:
                  `Bearer ${token}`,
              },
            }
          );

        setUsers(res.data);
      } catch (error) {
        console.log(error);
      }
    };

  // SUBMIT
  const handleSubmit =
    async (e) => {
      e.preventDefault();

      try {
        await axios.post(
          "http://localhost:5009/api/allocations",
          {
            assetId,
            userId,
            returnDeadline,
          },
          {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }
        );

        alert(
          "Asset assigned successfully ✨"
        );

        fetchAssets();

        setAssetId("");
        setUserId("");
        setReturnDeadline("");
      } catch (error) {
        console.log(error);

        alert(
          error.response?.data
            ?.message ||
            "Something went wrong"
        );
      }
    };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar notifications={[]} />

      <div className="max-w-6xl mx-auto p-4 md:p-6">
        {/* HEADER */}
        <div className="mb-8 flex items-center gap-3">
          <div className="bg-blue-100 p-3 rounded-2xl">
            <PackageSearch className="w-6 h-6 text-blue-700" />
          </div>

          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              Assign Asset
            </h1>

            <p className="text-sm text-gray-500 mt-1">
              Allocate office assets to employees
            </p>
          </div>
        </div>

        {/* MAIN CARD */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="grid lg:grid-cols-2">
            {/* LEFT PANEL */}
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-8 text-white flex flex-col justify-between">
              <div>
                <div className="bg-white/20 w-fit p-3 rounded-2xl mb-6">
                  <Laptop className="w-7 h-7" />
                </div>

                <h2 className="text-3xl font-bold leading-tight">
                  Smart Asset
                  Allocation
                </h2>

                <p className="mt-4 text-blue-100 text-sm leading-relaxed">
                  Assign laptops,
                  monitors, and
                  office equipment
                  to employees with
                  return tracking.
                </p>
              </div>

              <div className="mt-10 space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5" />

                  <p className="text-sm">
                    Live asset
                    availability
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5" />

                  <p className="text-sm">
                    Employee asset
                    tracking
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5" />

                  <p className="text-sm">
                    Return deadline
                    management
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT PANEL */}
            <div className="p-6 md:p-8">
              <form
                onSubmit={
                  handleSubmit
                }
                className="space-y-5"
              >
                {/* ASSET */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                    <Laptop className="w-4 h-4 text-blue-600" />
                    Select Asset
                  </label>

                  <select
                    value={assetId}
                    onChange={(
                      e
                    ) =>
                      setAssetId(
                        e.target
                          .value
                      )
                    }
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 focus:ring-2 focus:ring-blue-500 focus:outline-none bg-gray-50"
                    required
                  >
                    <option value="">
                      Choose an
                      asset
                    </option>

                    {assets.map(
                      (
                        asset
                      ) => (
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
                        </option>
                      )
                    )}
                  </select>
                </div>

                {/* USER */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                    <Users className="w-4 h-4 text-blue-600" />
                    Select Employee
                  </label>

                  <select
                    value={userId}
                    onChange={(
                      e
                    ) =>
                      setUserId(
                        e.target
                          .value
                      )
                    }
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 focus:ring-2 focus:ring-blue-500 focus:outline-none bg-gray-50"
                    required
                  >
                    <option value="">
                      Choose an
                      employee
                    </option>

                    {users.map(
                      (
                        user
                      ) => (
                        <option
                          key={
                            user._id
                          }
                          value={
                            user._id
                          }
                        >
                          {
                            user.name
                          }
                        </option>
                      )
                    )}
                  </select>
                </div>

                {/* DEADLINE */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                    <CalendarDays className="w-4 h-4 text-blue-600" />
                    Return Deadline
                  </label>

                  <input
                    type="date"
                    value={
                      returnDeadline
                    }
                    onChange={(
                      e
                    ) =>
                      setReturnDeadline(
                        e.target
                          .value
                      )
                    }
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 focus:ring-2 focus:ring-blue-500 focus:outline-none bg-gray-50"
                    required
                  />
                </div>

                {/* BUTTON */}
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md"
                >
                  Assign Asset
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllocationPage;