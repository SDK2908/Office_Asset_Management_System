import { useEffect, useState } from "react";

import axios from "axios";

import Navbar from "../components/Navbar";
import AssetTable from "../components/AssetTable";
import AssetModal from "../components/AssetModal";
import RecentActivity from "../components/RecentActivity";

import toast from "react-hot-toast";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

import {
  ShieldAlert,
  AlertTriangle,
  ClipboardList,
  Wrench,
  Activity,
  Search,
  Laptop,
  Users,
  Package,
  Monitor,
  Boxes,
} from "lucide-react";

import { Link } from "react-router-dom";

const Dashboard = () => {

  const [assets, setAssets] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const [status, setStatus] =
    useState("");

  const [category, setCategory] =
    useState("");

  const [page, setPage] =
    useState(1);

  const [totalPages, setTotalPages] =
    useState(1);

  const [showModal, setShowModal] =
    useState(false);

  const [selectedAsset, setSelectedAsset] =
    useState(null);

  const [stats, setStats] =
    useState(null);

  // =========================
  // FETCH DASHBOARD STATS
  // =========================

  const fetchDashboardStats =
    async () => {

      try {

        const token =
          localStorage.getItem(
            "token"
          );

        const { data } =
          await axios.get(
            "http://localhost:5009/api/dashboard/stats",
            {
              headers: {
                Authorization:
                  `Bearer ${token}`,
              },
            }
          );

        setStats(data);

      } catch (error) {

        console.log(error);

        toast.error(
          "Failed to fetch dashboard stats"
        );
      }
    };

  // =========================
  // FETCH ASSETS
  // =========================

  const fetchAssets =
    async () => {

      try {

        const res =
          await axios.get(
            `http://localhost:5009/api/assets?search=${search}&status=${status}&category=${category}&page=${page}`
          );

        setAssets(
          res.data.assets
        );

        setTotalPages(
          res.data.totalPages
        );

      } catch (error) {

        console.log(error);

        toast.error(
          "Failed to fetch assets"
        );
      }
    };

  // =========================
  // DELETE ASSET
  // =========================

  const deleteAsset =
    async (id) => {

      try {

        const token =
          localStorage.getItem(
            "token"
          );

        await axios.delete(
          `http://localhost:5009/api/assets/${id}`,
          {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }
        );

        fetchAssets();

        fetchDashboardStats();

        toast.success(
          "Asset archived successfully"
        );

      } catch (error) {

        console.log(error);

        toast.error(
          "Failed to delete asset"
        );
      }
    };

  // =========================
  // MOVE TO MAINTENANCE
  // =========================

  const moveToMaintenance =
    async (id) => {

      try {

        const token =
          localStorage.getItem(
            "token"
          );

        await axios.put(
          `http://localhost:5009/api/assets/maintenance/${id}`,
          {},
          {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }
        );

        fetchAssets();

        fetchDashboardStats();

        toast.success(
          "Asset moved to maintenance"
        );

      } catch (error) {

        console.log(error);

        toast.error(
          "Failed to move asset"
        );
      }
    };

  // =========================
  // COMPLETE MAINTENANCE
  // =========================

  const completeMaintenance =
    async (id) => {

      try {

        const token =
          localStorage.getItem(
            "token"
          );

        await axios.put(
          `http://localhost:5009/api/assets/complete-maintenance/${id}`,
          {},
          {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }
        );

        fetchAssets();

        fetchDashboardStats();

        toast.success(
          "Maintenance completed"
        );

      } catch (error) {

        console.log(error);

        toast.error(
          "Failed to complete maintenance"
        );
      }
    };

  // =========================
  // RETURN ASSET
  // =========================

  const returnAsset =
    async (assetId) => {

      try {

        const token =
          localStorage.getItem(
            "token"
          );

        const { data } =
          await axios.get(
            "http://localhost:5009/api/allocations",
            {
              headers: {
                Authorization:
                  `Bearer ${token}`,
              },
            }
          );

        const activeAllocation =
          data.allocations.find(
            (allocation) =>
              allocation.asset?._id ===
              assetId
          );

        if (
          !activeAllocation
        ) {

          return toast.error(
            "No active allocation found"
          );
        }

        await axios.put(
          `http://localhost:5009/api/allocations/${activeAllocation._id}`,
          {},
          {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }
        );

        fetchAssets();

        fetchDashboardStats();

        toast.success(
          "Asset returned successfully"
        );

      } catch (error) {

        console.log(error);

        toast.error(
          "Failed to return asset"
        );
      }
    };

  // =========================
  // EDIT ASSET
  // =========================

  const editAsset =
    (asset) => {

      setSelectedAsset(
        asset
      );

      setShowModal(true);
    };

  // =========================
  // CHART DATA
  // =========================

  const chartData = [

    {
      name: "Available",
      value:
        stats?.availableAssets || 0,
    },

    {
      name: "Assigned",
      value:
        stats?.assignedAssets || 0,
    },

    {
      name: "Maintenance",
      value:
        stats?.maintenanceAssets || 0,
    },

    {
      name: "Lost",
      value:
        stats?.lostAssets || 0,
    },

  ];

  const categoryChartData =
    stats?.categorySummary?.map(
      (item) => ({
        category: item._id,
        count: item.count,
      })
    ) || [];

  const COLORS = [
    "#22c55e",
    "#3b82f6",
    "#f59e0b",
    "#ef4444",
  ];

  // =========================
  // EFFECTS
  // =========================

  useEffect(() => {

    fetchDashboardStats();

  }, []);

  useEffect(() => {

    fetchAssets();

  }, [
    search,
    status,
    category,
    page,
  ]);

  // =========================
  // OPEN MODAL
  // =========================

  useEffect(() => {

    const openModal =
      () => {

        setSelectedAsset(
          null
        );

        setShowModal(true);
      };

    window.addEventListener(
      "openAddAssetModal",
      openModal
    );

    return () => {

      window.removeEventListener(
        "openAddAssetModal",
        openModal
      );
    };

  }, []);

  return (

    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-gray-50 to-gray-100 p-4 md:p-6">

      {/* NAVBAR */}
      <Navbar
        notifications={
          stats?.notifications || []
        }
      />

      {/* HEADER */}
      <div className="mb-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

        <div>

          <div className="flex items-center gap-4">

            <div className="w-16 h-16 rounded-3xl bg-black text-white flex items-center justify-center shadow-sm">

              <Activity size={30} />

            </div>

            <div>

              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">

                Dashboard

              </h1>

             

            </div>

          </div>

        </div>

        {/* QUICK OVERVIEW */}
        


      </div>

      {/* STATS */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">

        {[
          {
            title: "Assets",
            value:
              stats?.totalAssets || 0,
            icon: Package,
            color:
              "bg-blue-100 text-blue-600",
          },

          {
            title: "Available",
            value:
              stats?.availableAssets || 0,
            icon: Laptop,
            color:
              "bg-green-100 text-green-600",
          },

          {
            title: "Assigned",
            value:
              stats?.assignedAssets || 0,
            icon: Monitor,
            color:
              "bg-indigo-100 text-indigo-600",
          },

          {
            title: "Maintenance",
            value:
              stats?.maintenanceAssets || 0,
            icon: Wrench,
            color:
              "bg-yellow-100 text-yellow-600",
          },

          {
            title: "Lost",
            value:
              stats?.lostAssets || 0,
            icon: AlertTriangle,
            color:
              "bg-red-100 text-red-600",
          },

          {
            title: "People",
            value:
              stats?.totalUsers || 0,
            icon: Users,
            color:
              "bg-purple-100 text-purple-600",
          },

        ].map((item, index) => {

          const Icon =
            item.icon;

          return (

            <div
              key={index}
              className="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
            >

              <div className="flex items-start justify-between">

                <div>

                  <p className="text-sm text-gray-500 font-medium">

                    {item.title}

                  </p>

                  <h2 className="text-3xl font-bold text-gray-900 mt-3">

                    {item.value}

                  </h2>

                </div>

                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center ${item.color}`}
                >

                  <Icon size={22} />

                </div>

              </div>

            </div>

          );
        })}

      </div>

      {/* QUICK ACTIONS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">

        <Link
          to="/admin-damage-requests"
          className="group bg-white rounded-3xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
        >

          <div className="w-12 h-12 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center mb-4">

            <ShieldAlert size={22} />

          </div>

          <div className="flex items-center justify-between">

            <div>

              <p className="font-semibold text-gray-800">

                Damage

              </p>

              <p className="text-xs text-gray-500 mt-1">

                Review requests

              </p>

            </div>

            <span className="bg-red-100 text-red-600 text-xs font-semibold px-3 py-1 rounded-full">

              {stats?.pendingDamageRequests || 0}

            </span>

          </div>

        </Link>

        <Link
          to="/admin-lost-assets"
          className="group bg-white rounded-3xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
        >

          <div className="w-12 h-12 rounded-2xl bg-yellow-100 text-yellow-600 flex items-center justify-center mb-4">

            <AlertTriangle size={22} />

          </div>

          <div className="flex items-center justify-between">

            <div>

              <p className="font-semibold text-gray-800">

                Lost Assets

              </p>

              <p className="text-xs text-gray-500 mt-1">

                Missing reports

              </p>

            </div>

            <span className="bg-yellow-100 text-yellow-700 text-xs font-semibold px-3 py-1 rounded-full">

              {stats?.pendingLostAssets || 0}

            </span>

          </div>

        </Link>

        <Link
          to="/admin-exceptions"
          className="group bg-white rounded-3xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
        >

          <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center mb-4">

            <ClipboardList size={22} />

          </div>

          <div className="flex items-center justify-between">

            <div>

              <p className="font-semibold text-gray-800">

                Exceptions

              </p>

              <p className="text-xs text-gray-500 mt-1">

                Policy requests

              </p>

            </div>

            <span className="bg-purple-100 text-purple-700 text-xs font-semibold px-3 py-1 rounded-full">

              {stats?.pendingExceptionRequests || 0}

            </span>

          </div>

        </Link>

        <Link
          to="/support-center"
          className="group bg-white rounded-3xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
        >

          <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center mb-4">

            <Wrench size={22} />

          </div>

          <div className="flex items-center justify-between">

            <div>

              <p className="font-semibold text-gray-800">

                Support

              </p>

              <p className="text-xs text-gray-500 mt-1">

                Open tickets

              </p>

            </div>

            <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">

              {stats?.openSupportTickets || 0}

            </span>

          </div>

        </Link>

      </div>

      {/* CHARTS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">

        {/* PIE */}
        <div className="bg-white rounded-3xl border border-gray-100 p-5 shadow-sm">

          <div className="flex items-center gap-2 mb-5">

            <Activity
              className="text-blue-600"
              size={18}
            />

            <h2 className="font-semibold text-gray-900">

              Asset Status

            </h2>

          </div>

          <ResponsiveContainer
            width="100%"
            height={280}
          >

            <PieChart>

              <Pie
                data={chartData}
                outerRadius={90}
                dataKey="value"
                label
              >

                {chartData.map(
                  (
                    entry,
                    index
                  ) => (

                    <Cell
                      key={index}
                      fill={
                        COLORS[index]
                      }
                    />

                  )
                )}

              </Pie>

              <Tooltip />

            </PieChart>

          </ResponsiveContainer>

        </div>

        {/* BAR */}
        <div className="bg-white rounded-3xl border border-gray-100 p-5 shadow-sm">

          <div className="flex items-center gap-2 mb-5">

            <Boxes
              className="text-purple-600"
              size={18}
            />

            <h2 className="font-semibold text-gray-900">

              Category Analytics

            </h2>

          </div>

          <ResponsiveContainer
            width="100%"
            height={280}
          >

            <BarChart
              data={categoryChartData}
            >

              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
              />

              <XAxis
                dataKey="category"
                tick={{
                  fontSize: 11,
                }}
              />

              <YAxis
                tick={{
                  fontSize: 11,
                }}
              />

              <Tooltip />

              <Bar
                dataKey="count"
                fill="#6366f1"
                radius={[
                  8,
                  8,
                  0,
                  0,
                ]}
              />

            </BarChart>

          </ResponsiveContainer>

        </div>

      </div>

      {/* RECENT ACTIVITY */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5 mb-6">

        <div className="mb-5">

          <h2 className="text-lg font-semibold text-gray-900">

            Recent Activity

          </h2>

          <p className="text-sm text-gray-500 mt-1">

            Latest actions across the system

          </p>

        </div>

        <RecentActivity />

      </div>

      {/* SEARCH */}
      <div className="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm mb-5">

        <div className="flex flex-col lg:flex-row gap-4">

          <div className="flex-1 relative">

            <Search
              className="absolute left-4 top-3.5 text-gray-400"
              size={18}
            />

            <input
              type="text"
              placeholder="Search assets..."
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
              className="w-full border border-gray-200 rounded-2xl py-3 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-black transition-all"
            />

          </div>

          <select
            value={status}
            onChange={(e) =>
              setStatus(
                e.target.value
              )
            }
            className="border border-gray-200 rounded-2xl px-4 py-3 min-w-[170px] focus:outline-none focus:ring-2 focus:ring-black"
          >

            <option value="">
              All Status
            </option>

            <option value="Available">
              Available
            </option>

            <option value="Assigned">
              Assigned
            </option>

            <option value="Maintenance">
              Maintenance
            </option>

          </select>

          <select
            value={category}
            onChange={(e) =>
              setCategory(
                e.target.value
              )
            }
            className="border border-gray-200 rounded-2xl px-4 py-3 min-w-[170px] focus:outline-none focus:ring-2 focus:ring-black"
          >

            <option value="">
              All Categories
            </option>

            <option value="Laptop">
              Laptop
            </option>

            <option value="Desktop">
              Desktop
            </option>

            <option value="Monitor">
              Monitor
            </option>

            <option value="Keyboard">
              Keyboard
            </option>

            <option value="Mouse">
              Mouse
            </option>

            <option value="Phone">
              Phone
            </option>

          </select>

        </div>

      </div>

      {/* TABLE */}
      <AssetTable
        assets={assets}
        deleteAsset={deleteAsset}
        editAsset={editAsset}
        moveToMaintenance={
          moveToMaintenance
        }
        completeMaintenance={
          completeMaintenance
        }
        returnAsset={
          returnAsset
        }
      />

      {/* PAGINATION */}
      <div className="flex items-center justify-center gap-4 mt-6">

        <button
          disabled={page === 1}
          onClick={() =>
            setPage(
              page - 1
            )
          }
          className="px-5 py-2.5 rounded-2xl bg-white border border-gray-200 shadow-sm disabled:opacity-50 hover:bg-gray-50 transition-all"
        >

          Previous

        </button>

        <div className="px-5 py-2.5 rounded-2xl bg-black text-white font-medium text-sm shadow-sm">

          Page {page} of {totalPages}

        </div>

        <button
          disabled={
            page === totalPages
          }
          onClick={() =>
            setPage(
              page + 1
            )
          }
          className="px-5 py-2.5 rounded-2xl bg-white border border-gray-200 shadow-sm disabled:opacity-50 hover:bg-gray-50 transition-all"
        >

          Next

        </button>

      </div>

      {/* MODAL */}
      {showModal && (

        <AssetModal
          closeModal={() =>
            setShowModal(false)
          }
          fetchAssets={
            fetchAssets
          }
          fetchDashboardStats={
            fetchDashboardStats
          }
          selectedAsset={
            selectedAsset
          }
        />

      )}

    </div>

  );
};

export default Dashboard;