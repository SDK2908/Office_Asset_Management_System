import { useEffect, useState } from "react";

import axios from "axios";

import {
  Clock3,
} from "lucide-react";

const AssetTimeline = ({
  assetId,
}) => {

  const [logs, setLogs] =
    useState([]);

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

              `http://localhost:5009/api/activity-logs/${assetId}`,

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

    if (assetId) {

      fetchLogs();
    }

  }, [assetId]);

  return (

    <div className="bg-gray-50 rounded-2xl p-5 mt-6">

      <div className="flex items-center gap-3 mb-5">

        <Clock3
          className="text-blue-600"
          size={22}
        />

        <h3 className="text-xl font-bold text-gray-800">

          Asset Timeline

        </h3>

      </div>

      <div className="space-y-4">

        {logs.length === 0 ? (

          <p className="text-gray-500">

            No activity found.

          </p>

        ) : (

          logs.map((log) => (

            <div
              key={log._id}
              className="bg-white rounded-2xl p-4 border border-gray-200"
            >

              <div className="flex items-center justify-between">

                <h4 className="font-semibold text-gray-800">

                  {log.action}

                </h4>

                <span className="text-xs text-gray-500">

                  {new Date(
                    log.createdAt
                  ).toLocaleString()}

                </span>

              </div>

              <p className="text-gray-600 text-sm mt-2">

                {log.details}

              </p>

              <div className="mt-3 flex gap-3 flex-wrap">

                {log.oldStatus && (

                  <span className="bg-red-100 text-red-700 text-xs px-3 py-1 rounded-full">

                    {log.oldStatus}

                  </span>

                )}

                {log.newStatus && (

                  <span className="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full">

                    {log.newStatus}

                  </span>

                )}

              </div>

            </div>
          ))
        )}

      </div>

    </div>
  );
};

export default AssetTimeline;