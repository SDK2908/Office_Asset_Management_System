import { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "../components/Navbar";

import {
  ShieldAlert,
  CheckCircle2,
  XCircle,
 Clock3,
  User,
  Laptop,
  AlertTriangle,
  FileWarning,
} from "lucide-react";

const AdminDamageRequests = () => {
  const [requests, setRequests] =
    useState([]);

  // FETCH
  const fetchRequests =
    async () => {
      try {
        const token =
          localStorage.getItem(
            "token"
          );

        const { data } =
          await axios.get(
            "http://localhost:5009/api/damage-requests",
            {
              headers: {
                Authorization:
                  `Bearer ${token}`,
              },
            }
          );

        setRequests(
          data.requests
        );
      } catch (error) {
        console.log(error);
      }
    };

  useEffect(() => {
    fetchRequests();
  }, []);

  // UPDATE
  const updateStatus =
    async (
      id,
      status
    ) => {
      try {
        const token =
          localStorage.getItem(
            "token"
          );

        await axios.put(
          `http://localhost:5009/api/damage-requests/${id}`,
          { status },
          {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }
        );

        fetchRequests();
      } catch (error) {
        console.log(error);
      }
    };

  // ACTIVE
  const activeRequests =
    requests.filter(
      (request) =>
        request.status !==
          "Approved" &&
        request.status !==
          "Rejected"
    );

  // HISTORY
  const archivedRequests =
    requests.filter(
      (request) =>
        request.status ===
          "Approved" ||
        request.status ===
          "Rejected"
    );

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar notifications={[]} />

      <div className="p-4 md:p-6 max-w-7xl mx-auto">
        {/* HEADER */}
        <div className="mb-8 flex items-center gap-3">
          <div className="bg-red-100 p-3 rounded-2xl">
            <ShieldAlert className="w-6 h-6 text-red-600" />
          </div>

          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              Damage Requests
            </h1>

            <p className="text-sm text-gray-500 mt-1">
              Manage damaged office assets
            </p>
          </div>
        </div>

        {/* ACTIVE */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <Clock3 className="w-4 h-4 text-yellow-600" />

            <h2 className="text-xl font-semibold text-gray-800">
              Active Requests
            </h2>
          </div>

          {activeRequests.length ===
          0 ? (
            <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-10 text-center shadow-sm">
              <div className="flex justify-center mb-3">
                <div className="bg-gray-100 p-3 rounded-full">
                  <FileWarning className="w-6 h-6 text-gray-500" />
                </div>
              </div>

              <h3 className="text-base font-semibold text-gray-800">
                No Active Requests
              </h3>
            </div>
          ) : (
            <div className="grid gap-4">
              {activeRequests.map(
                (request) => (
                  <div
                    key={
                      request._id
                    }
                    className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
                      {/* LEFT */}
                      <div className="flex-1">
                        <div className="flex items-start gap-3">
                          <div className="bg-red-100 p-2.5 rounded-xl">
                            <Laptop className="w-5 h-5 text-red-600" />
                          </div>

                          <div>
                            <h2 className="text-lg font-bold text-gray-900">
                              {
                                request
                                  .asset
                                  ?.assetName
                              }
                            </h2>

                            <p className="text-xs text-gray-500 mt-1">
                              {
                                request
                                  .asset
                                  ?.assetTag
                              }
                            </p>

                            <div className="flex items-center gap-2 mt-2 text-gray-500">
                              <User className="w-3.5 h-3.5" />

                              <p className="text-sm">
                                {
                                  request
                                    .employee
                                    ?.name
                                }
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* DESCRIPTION */}
                        <div className="mt-4">
                          <div className="flex items-center gap-2 mb-2">
                            <AlertTriangle className="w-4 h-4 text-red-600" />

                            <p className="text-sm font-medium text-gray-700">
                              Damage Description
                            </p>
                          </div>

                          <p className="text-sm text-gray-600 leading-relaxed">
                            {
                              request.damageDescription
                            }
                          </p>
                        </div>
                      </div>

                      {/* ACTIONS */}
                      <div className="flex flex-col sm:flex-row gap-3">
                        <button
                          onClick={() =>
                            updateStatus(
                              request._id,
                              "Approved"
                            )
                          }
                          className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-all"
                        >
                          <CheckCircle2 size={15} />
                          Approve
                        </button>

                        <button
                          onClick={() =>
                            updateStatus(
                              request._id,
                              "Rejected"
                            )
                          }
                          className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-all"
                        >
                          <XCircle size={15} />
                          Reject
                        </button>
                      </div>
                    </div>
                  </div>
                )
              )}
            </div>
          )}
        </section>

        {/* HISTORY */}
        <section className="mt-10">
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle2 className="w-4 h-4 text-green-600" />

            <h2 className="text-xl font-semibold text-gray-800">
              Request History
            </h2>
          </div>

          {archivedRequests.length ===
          0 ? (
            <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-10 text-center shadow-sm">
              <p className="text-sm text-gray-500">
                No archived requests yet
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
              {archivedRequests.map(
                (request) => (
                  <div
                    key={
                      request._id
                    }
                    className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h2 className="text-lg font-bold text-gray-900">
                          {
                            request
                              .asset
                              ?.assetName
                          }
                        </h2>

                        <p className="text-xs text-gray-500 mt-1">
                          {
                            request
                              .asset
                              ?.assetTag
                          }
                        </p>

                        <div className="flex items-center gap-2 mt-2 text-gray-500">
                          <User className="w-3.5 h-3.5" />

                          <p className="text-sm">
                            {
                              request
                                .employee
                                ?.name
                            }
                          </p>
                        </div>
                      </div>

                      <span
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
                          request.status ===
                          "Approved"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {
                          request.status
                        }
                      </span>
                    </div>
                  </div>
                )
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default AdminDamageRequests;