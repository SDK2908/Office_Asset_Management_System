import {
  useEffect,
  useState,
} from "react";

import axios from "axios";

import {
  Activity,
  Laptop,
  User,
  RefreshCcw,
  Package,
} from "lucide-react";

const RecentActivity = () => {

  const [logs, setLogs] =
    useState([]);

  // =========================
  // FETCH LOGS
  // =========================

  useEffect(() => {

    const fetchLogs =
      async () => {

        try {

          const token =
            localStorage.getItem(
              "token"
            );

          const { data } =
            await axios.get(

              "http://localhost:5009/api/activity-logs",

              {
                headers: {
                  Authorization:
                    `Bearer ${token}`,
                },
              }
            );

          setLogs(data.logs);

        } catch (error) {

          console.log(error);
        }
      };

    fetchLogs();

    // AUTO REFRESH
    const interval =
      setInterval(() => {

        fetchLogs();

      }, 5000);

    return () =>
      clearInterval(interval);

  }, []);

  // =========================
  // ICONS
  // =========================

  const getIcon =
    (action) => {

      switch (
        action?.toLowerCase()
      ) {

        case "assigned":
        case "checkout":

          return (
            <Laptop
              size={16}
              className="text-blue-600"
            />
          );

        case "returned":
        case "checkin":

          return (
            <RefreshCcw
              size={16}
              className="text-green-600"
            />
          );

        case "created":
        case "create new":

          return (
            <Package
              size={16}
              className="text-purple-600"
            />
          );

        case "updated":

          return (
            <Activity
              size={16}
              className="text-amber-600"
            />
          );

        default:

          return (
            <Activity
              size={16}
              className="text-gray-500"
            />
          );
      }
    };

  return (

    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">


      {/* TABLE */}
      <div className="overflow-x-auto">

        <table className="w-full">

          <thead className="bg-gray-50 border-b border-gray-100">

            <tr className="text-left">

              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">

                Icon

              </th>

              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">

                Date

              </th>

              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">

                Created By

              </th>

              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">

                Action

              </th>

              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">

                Item

              </th>

              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">

                Target

              </th>

            </tr>

          </thead>

          <tbody>

            {logs.length === 0 ? (

              <tr>

                <td
                  colSpan="6"
                  className="text-center py-10 text-gray-500"
                >

                  No recent activity found.

                </td>

              </tr>

            ) : (

              logs.map((log) => (

                <tr
                  key={log._id}
                  className="border-b border-gray-100 hover:bg-gray-50 transition"
                >

                  {/* ICON */}
                  <td className="px-6 py-4">

                    <div className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center">

                      {getIcon(
                        log.action
                      )}

                    </div>

                  </td>

                  {/* DATE */}
                  <td className="px-6 py-4 text-sm text-gray-700 whitespace-nowrap">

                    {new Date(
                      log.createdAt
                    ).toLocaleString()}

                  </td>

                  {/* CREATED BY */}
                  <td className="px-6 py-4">

                    <div className="flex items-center gap-2">

                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">

                        <User
                          size={14}
                          className="text-blue-600"
                        />

                      </div>

                      <span className="text-sm font-medium text-gray-800">

                        {log.performedBy
                          ?.name ||
                          "System"}

                      </span>

                    </div>

                  </td>

                  {/* ACTION */}
                  <td className="px-6 py-4">

                    <span className="text-sm font-semibold text-gray-800 capitalize">

                      {log.action}

                    </span>

                  </td>

                  {/* ITEM */}
                  <td className="px-6 py-4">

                    <div>

                      <p className="text-sm font-medium text-gray-800">

                        {log.asset
                          ?.assetTag
                          ? `#${log.asset.assetTag}`
                          : "--"}

                      </p>

                      <p className="text-xs text-gray-500 mt-1">

                        {log.asset
                          ?.assetName ||
                          "Unknown Asset"}

                      </p>

                    </div>

                  </td>

                  {/* TARGET */}
                  <td className="px-6 py-4 text-sm text-gray-700">

                    {log.targetUser
                      ?.name ||
                      log.details ||
                      "--"}

                  </td>

                </tr>
              ))
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default RecentActivity;