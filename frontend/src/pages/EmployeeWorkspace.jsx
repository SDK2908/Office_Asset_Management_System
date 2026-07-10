import { useEffect, useState } from "react";

import axios from "axios";

import Navbar from "../components/Navbar";

import {
  Laptop,
  AlertTriangle,
  ShieldCheck,
  Wrench,
  ShieldAlert,
  ClipboardList,
  Bell,
  CalendarClock,
  Package,
} from "lucide-react";

import { Link } from "react-router-dom";

const EmployeeWorkspace = () => {

  const [assets, setAssets] =
    useState([]);

  const [notifications, setNotifications] =
    useState([]);

  // USER
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const userId = user?._id;

  // FETCH ASSETS
  const fetchMyAssets =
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

        const myAssets =
          data.assets.filter(
            (asset) =>
              asset.assignedTo?._id ===
              userId
          );

        setAssets(myAssets);

      } catch (error) {

        console.log(error);
      }
    };

  useEffect(() => {

    fetchMyAssets();

  }, []);

  // DAYS LEFT
  const getDaysRemaining =
    (date) => {

      const today =
        new Date();

      const returnDate =
        new Date(date);

      const difference =
        returnDate - today;

      return Math.ceil(
        difference /
          (1000 *
            60 *
            60 *
            24)
      );
    };

  // URGENT RETURNS
  const urgentReturns =
    assets.filter((asset) => {

      if (!asset.returnDate)
        return false;

      return (
        getDaysRemaining(
          asset.returnDate
        ) <= 3
      );
    });

  // SAFE ASSETS
  const safeAssets =
    assets.filter(
      (asset) =>
        asset.status ===
        "Assigned"
    );

  // NOTIFICATIONS
  useEffect(() => {

    const generatedNotifications =
      [];

    urgentReturns.forEach(
      (asset) => {

        const daysLeft =
          getDaysRemaining(
            asset.returnDate
          );

        generatedNotifications.push({

          type: "warning",

          message:
            daysLeft <= 0
              ? `${asset.assetName} return deadline exceeded`
              : `${asset.assetName} return due in ${daysLeft} day(s)`,

        });
      }
    );

    assets.forEach((asset) => {

      if (
        asset.status ===
        "Maintenance"
      ) {

        generatedNotifications.push({

          type: "info",

          message:
            `${asset.assetName} is under maintenance`,

        });
      }
    });

    setNotifications(
      generatedNotifications
    );

  }, [assets]);

  return (

    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-gray-50 to-gray-100 p-4 md:p-6">

      {/* NAVBAR */}
      <Navbar
        notifications={
          notifications
        }
      />

      {/* HEADER */}
      <div className="mb-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

        <div>

          <div className="flex items-center gap-4">

            <div className="w-16 h-16 rounded-3xl bg-black text-white flex items-center justify-center shadow-sm">

              <Laptop size={30} />

            </div>

            <div>

              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">

                Employee Workspace

              </h1>

            

            </div>

          </div>

        </div>

      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">

        {/* TOTAL */}
        <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-all duration-300">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-sm text-gray-500">

                Assigned Assets

              </p>

              <h2 className="text-4xl font-bold text-gray-900 mt-2">

                {assets.length}

              </h2>

            </div>

            <div className="w-14 h-14 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center">

              <Package size={24} />

            </div>

          </div>

        </div>

        {/* URGENT */}
        <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-all duration-300">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-sm text-gray-500">

                Urgent Returns

              </p>

              <h2 className="text-4xl font-bold text-red-500 mt-2">

                {
                  urgentReturns.length
                }

              </h2>

            </div>

            <div className="w-14 h-14 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center">

              <AlertTriangle
                size={24}
              />

            </div>

          </div>

        </div>

        {/* SAFE */}
        <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-all duration-300">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-sm text-gray-500">

                Active Assets

              </p>

              <h2 className="text-4xl font-bold text-green-500 mt-2">

                {
                  safeAssets.length
                }

              </h2>

            </div>

            <div className="w-14 h-14 rounded-2xl bg-green-100 text-green-600 flex items-center justify-center">

              <ShieldCheck
                size={24}
              />

            </div>

          </div>

        </div>

      </div>

      {/* QUICK ACTIONS */}
      <div className="mb-10">

        <div className="mb-5">

          <h2 className="text-2xl font-bold text-gray-900">

            Quick Actions

          </h2>

          <p className="text-sm text-gray-500 mt-1">

            Raise requests and report issues

          </p>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">

          {/* DAMAGE */}
          <Link
            to="/damage-request"
            className="bg-white border border-gray-200 rounded-3xl p-6 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
          >

            <div className="w-14 h-14 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center mb-5">

              <ShieldAlert size={24} />

            </div>

            <h3 className="font-bold text-gray-900 text-lg">

              Damage Request

            </h3>

            <p className="text-sm text-gray-500 mt-2 leading-relaxed">

              Report damaged office assets quickly.

            </p>

          </Link>

          {/* LOST */}
          <Link
            to="/lost-asset"
            className="bg-white border border-gray-200 rounded-3xl p-6 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
          >

            <div className="w-14 h-14 rounded-2xl bg-yellow-100 text-yellow-600 flex items-center justify-center mb-5">

              <AlertTriangle
                size={24}
              />

            </div>

            <h3 className="font-bold text-gray-900 text-lg">

              Lost Asset

            </h3>

            <p className="text-sm text-gray-500 mt-2 leading-relaxed">

              Report missing or stolen devices.

            </p>

          </Link>

          {/* EXCEPTION */}
          <Link
            to="/exception-request"
            className="bg-white border border-gray-200 rounded-3xl p-6 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
          >

            <div className="w-14 h-14 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center mb-5">

              <ClipboardList
                size={24}
              />

            </div>

            <h3 className="font-bold text-gray-900 text-lg">

              Exception Access

            </h3>

            <p className="text-sm text-gray-500 mt-2 leading-relaxed">

              Request temporary policy exceptions.

            </p>

          </Link>

          {/* SUPPORT */}
          <Link
            to="/support-ticket"
            className="bg-white border border-gray-200 rounded-3xl p-6 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
          >

            <div className="w-14 h-14 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center mb-5">

              <Wrench size={24} />

            </div>

            <h3 className="font-bold text-gray-900 text-lg">

              Support Ticket

            </h3>

            <p className="text-sm text-gray-500 mt-2 leading-relaxed">

              Get technical help for your assets.

            </p>

          </Link>

        </div>

      </div>

      {/* MY ASSETS */}
      <div>

        <div className="mb-6 flex items-center justify-between flex-wrap gap-4">

          <div>

            <h2 className="text-2xl font-bold text-gray-900">

              My Assets

            </h2>

            <p className="text-sm text-gray-500 mt-1">

              Currently assigned devices

            </p>

          </div>

          <div className="bg-white border border-gray-200 rounded-2xl px-4 py-3 shadow-sm flex items-center gap-3">

            <CalendarClock
              size={18}
              className="text-gray-500"
            />

            <span className="text-sm font-medium text-gray-700">

              {
                urgentReturns.length
              } assets nearing return

            </span>

          </div>

        </div>

        {assets.length ===
        0 ? (

          <div className="bg-white border border-dashed border-gray-300 rounded-3xl p-12 text-center shadow-sm">

            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-5">

              <Laptop
                size={28}
                className="text-gray-500"
              />

            </div>

            <h3 className="text-xl font-semibold text-gray-900">

              No Assigned Assets

            </h3>

            <p className="text-gray-500 mt-2">

              Your assigned devices will appear here.

            </p>

          </div>

        ) : (

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

            {assets.map(
              (asset) => {

                const daysLeft =
                  asset.returnDate
                    ? getDaysRemaining(
                        asset.returnDate
                      )
                    : null;

                return (

                  <div
                    key={asset._id}
                    className="bg-white border border-gray-200 rounded-3xl p-6 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
                  >

                    <div className="flex items-start justify-between mb-5">

                      <div>

                        <h3 className="text-xl font-bold text-gray-900">

                          {
                            asset.assetName
                          }

                        </h3>

                        <p className="text-sm text-gray-500 mt-1">

                          {
                            asset.assetTag
                          }

                        </p>

                      </div>

                      <div
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          asset.status ===
                          "Maintenance"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-green-100 text-green-700"
                        }`}
                      >

                        {asset.status}

                      </div>

                    </div>

                    <div className="space-y-4 text-sm">

                      <div className="flex items-center justify-between">

                        <span className="text-gray-500">

                          Category

                        </span>

                        <span className="font-semibold text-gray-900">

                          {
                            asset.category
                          }

                        </span>

                      </div>

                      <div className="flex items-center justify-between">

                        <span className="text-gray-500">

                          Brand

                        </span>

                        <span className="font-semibold text-gray-900">

                          {asset.brand ||
                            "N/A"}

                        </span>

                      </div>

                      <div className="flex items-center justify-between">

                        <span className="text-gray-500">

                          Return Date

                        </span>

                        <span className="font-semibold text-gray-900">

                          {asset.returnDate
                            ? new Date(
                                asset.returnDate
                              ).toLocaleDateString()
                            : "N/A"}

                        </span>

                      </div>

                    </div>

                    {daysLeft !==
                      null && (

                      <div
                        className={`mt-5 rounded-2xl px-4 py-3 text-sm font-medium ${
                          daysLeft <= 3
                            ? "bg-red-50 text-red-700"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >

                        {daysLeft <= 0
                          ? "Return deadline exceeded"
                          : daysLeft <= 3
                          ? `Return due in ${daysLeft} day(s)`
                          : `Return in ${daysLeft} day(s)`}

                      </div>

                    )}

                  </div>
                );
              }
            )}

          </div>

        )}

      </div>

    </div>

  );
};

export default EmployeeWorkspace;