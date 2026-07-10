import { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "../components/Navbar";

import {
  Wrench,
  Clock3,
  CheckCircle2,
  AlertTriangle,
  User,
  Laptop,
  Settings2,
  PackageSearch,
  FileWarning,
} from "lucide-react";

const AdminSupportTickets = () => {
  const [tickets, setTickets] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  // FETCH TICKETS
  const fetchTickets =
    async () => {
      try {
        const token =
          localStorage.getItem(
            "token"
          );

        const { data } =
          await axios.get(
            "http://localhost:5009/api/support-tickets",
            {
              headers: {
                Authorization:
                  `Bearer ${token}`,
              },
            }
          );

        setTickets(
          data.tickets
        );
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

  useEffect(() => {
    fetchTickets();
  }, []);

  // UPDATE STATUS
  const updateTicket =
    async (
      ticketId,
      status
    ) => {
      try {
        const token =
          localStorage.getItem(
            "token"
          );

        await axios.put(
          `http://localhost:5009/api/support-tickets/${ticketId}`,
          { status },
          {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }
        );

        fetchTickets();
      } catch (error) {
        console.log(error);
      }
    };

  // PRIORITY COLORS
  const getPriorityColor =
    (priority) => {
      switch (
        priority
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

  // STATUS COLORS
  const getStatusColor =
    (status) => {
      switch (
        status
      ) {
        case "Resolved":
          return "bg-green-100 text-green-700";

        case "In Progress":
          return "bg-blue-100 text-blue-700";

        case "Waiting for Parts":
          return "bg-yellow-100 text-yellow-700";

        case "Rejected":
          return "bg-red-100 text-red-700";

        default:
          return "bg-gray-100 text-gray-700";
      }
    };

  const activeTickets =
    tickets.filter(
      (ticket) =>
        ticket.status !==
          "Resolved" &&
        ticket.status !==
          "Rejected"
    );

  const archivedTickets =
    tickets.filter(
      (ticket) =>
        ticket.status ===
          "Resolved" ||
        ticket.status ===
          "Rejected"
    );

  // ACTIVE CARD
  const renderActiveTicketCard =
    (ticket) => (
      <div
        key={ticket._id}
        className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all"
      >
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          {/* LEFT */}
          <div className="flex-1">
            <div className="flex items-start gap-3">
              <div className="bg-blue-100 p-2.5 rounded-xl">
                <Laptop className="w-5 h-5 text-blue-700" />
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  {
                    ticket.asset
                      ?.assetName
                  }
                </h3>

                <p className="text-xs text-gray-500 mt-1">
                  {
                    ticket.asset
                      ?.assetTag
                  }
                </p>

                <div className="flex items-center gap-2 mt-2 text-gray-500">
                  <User className="w-3.5 h-3.5" />

                  <p className="text-sm">
                    {
                      ticket
                        .employee
                        ?.name
                    }
                  </p>
                </div>
              </div>
            </div>

            {/* ISSUE TYPE */}
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-1.5 rounded-xl text-sm font-medium">
                <Wrench size={14} />
                {
                  ticket.issueType
                }
              </div>

              <span
                className={`px-3 py-1.5 rounded-full text-xs font-semibold ${getPriorityColor(
                  ticket.priority
                )}`}
              >
                {
                  ticket.priority
                }
              </span>

              <span
                className={`px-3 py-1.5 rounded-full text-xs font-semibold ${getStatusColor(
                  ticket.status
                )}`}
              >
                {
                  ticket.status
                }
              </span>

              <div className="text-xs text-gray-500 flex items-center gap-1">
                <Clock3 size={13} />
                {new Date(
                  ticket.createdAt
                ).toLocaleDateString()}
              </div>
            </div>

            {/* DESCRIPTION */}
            <div className="mt-4">
              <p className="text-sm font-medium text-gray-700 mb-2">
                Description
              </p>

              <p className="text-sm text-gray-600 leading-relaxed">
                {
                  ticket.description
                }
              </p>
            </div>
          </div>

          {/* ACTIONS */}
          <div className="grid grid-cols-2 gap-3 lg:w-[230px]">
            <button
              onClick={() =>
                updateTicket(
                  ticket._id,
                  "In Progress"
                )
              }
              className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2.5 rounded-xl text-sm font-semibold transition-all"
            >
              <Settings2 size={14} />
              Start
            </button>

            <button
              onClick={() =>
                updateTicket(
                  ticket._id,
                  "Waiting for Parts"
                )
              }
              className="flex items-center justify-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-2.5 rounded-xl text-sm font-semibold transition-all"
            >
              <PackageSearch size={14} />
              Parts
            </button>

            <button
              onClick={() =>
                updateTicket(
                  ticket._id,
                  "Resolved"
                )
              }
              className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-3 py-2.5 rounded-xl text-sm font-semibold transition-all"
            >
              <CheckCircle2 size={14} />
              Resolve
            </button>

            <button
              onClick={() =>
                updateTicket(
                  ticket._id,
                  "Rejected"
                )
              }
              className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-3 py-2.5 rounded-xl text-sm font-semibold transition-all"
            >
              <AlertTriangle size={14} />
              Reject
            </button>
          </div>
        </div>
      </div>
    );

  // HISTORY CARD
  const renderHistoryCard =
    (ticket) => (
      <div
        key={ticket._id}
        className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-gray-900">
              {
                ticket.asset
                  ?.assetName
              }
            </h3>

            <p className="text-xs text-gray-500 mt-1">
              {
                ticket.asset
                  ?.assetTag
              }
            </p>

            <div className="flex items-center gap-2 mt-2 text-gray-500">
              <User className="w-3.5 h-3.5" />

              <p className="text-sm">
                {
                  ticket
                    .employee
                    ?.name
                }
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 mt-3">
              <span
                className={`px-3 py-1.5 rounded-full text-xs font-semibold ${getPriorityColor(
                  ticket.priority
                )}`}
              >
                {
                  ticket.priority
                }
              </span>

              <span
                className={`px-3 py-1.5 rounded-full text-xs font-semibold ${getStatusColor(
                  ticket.status
                )}`}
              >
                {
                  ticket.status
                }
              </span>
            </div>
          </div>

          <div className="text-xs text-gray-500 flex items-center gap-1">
            <Clock3 size={13} />
            {new Date(
              ticket.createdAt
            ).toLocaleDateString()}
          </div>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar notifications={[]} />

      <div className="p-4 md:p-6 max-w-7xl mx-auto">
        {/* HEADER */}
        <div className="mb-8 flex items-center gap-3">
          <div className="bg-blue-100 p-3 rounded-2xl">
            <Wrench className="w-6 h-6 text-blue-700" />
          </div>

          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              IT Support Center
            </h1>

            <p className="text-sm text-gray-500 mt-1">
              Manage support tickets and repairs
            </p>
          </div>
        </div>

        {/* LOADING */}
        {loading ? (
          <div className="bg-white rounded-2xl p-10 text-center shadow-sm border border-gray-100">
            <p className="text-sm text-gray-500">
              Loading support tickets...
            </p>
          </div>
        ) : tickets.length ===
          0 ? (
          <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-10 text-center shadow-sm">
            <div className="flex justify-center mb-3">
              <div className="bg-gray-100 p-3 rounded-full">
                <FileWarning className="w-6 h-6 text-gray-500" />
              </div>
            </div>

            <h3 className="text-base font-semibold text-gray-800">
              No Support Tickets
            </h3>

            <p className="text-sm text-gray-500 mt-2">
              IT survived another day ✨
            </p>
          </div>
        ) : (
          <>
            {/* ACTIVE */}
            <section>
              <div className="flex items-center gap-2 mb-4">
                <Clock3 className="w-4 h-4 text-yellow-600" />

                <h2 className="text-xl font-semibold text-gray-800">
                  Active Tickets
                </h2>
              </div>

              <div className="grid gap-4">
                {activeTickets.map(
                  (ticket) =>
                    renderActiveTicketCard(
                      ticket
                    )
                )}
              </div>
            </section>

            {/* HISTORY */}
            <section className="mt-10">
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle2 className="w-4 h-4 text-green-600" />

                <h2 className="text-xl font-semibold text-gray-800">
                  Ticket History
                </h2>
              </div>

              {archivedTickets.length ===
              0 ? (
                <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-10 text-center shadow-sm">
                  <p className="text-sm text-gray-500">
                    No archived tickets yet
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                  {archivedTickets.map(
                    (ticket) =>
                      renderHistoryCard(
                        ticket
                      )
                  )}
                </div>
              )}
            </section>
          </>
        )}
      </div>
    </div>
  );
};

export default AdminSupportTickets;