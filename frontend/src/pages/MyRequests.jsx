import { useEffect, useState } from "react";

import axios from "axios";

import Navbar from "../components/Navbar";

const MyRequests = () => {

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const userId = user?._id;

  const [damageRequests, setDamageRequests] =
    useState([]);

  const [lostRequests, setLostRequests] =
    useState([]);

  const [exceptionRequests, setExceptionRequests] =
    useState([]);

  const [supportTickets, setSupportTickets] =
    useState([]);

  // FETCH REQUESTS
  const fetchRequests =
    async () => {

      try {

        const token =
          localStorage.getItem(
            "token"
          );

        const headers = {
          Authorization:
            `Bearer ${token}`,
        };

        // DAMAGE
        const damage =
          await axios.get(
            `http://localhost:5009/api/damage-requests/my/${userId}`,
            { headers }
          );

        setDamageRequests(
          damage.data.requests
        );

        // LOST
        const lost =
          await axios.get(
            `http://localhost:5009/api/lost-assets/my/${userId}`,
            { headers }
          );

        setLostRequests(
          lost.data.requests
        );

        // EXCEPTION
        const exception =
          await axios.get(
            `http://localhost:5009/api/exception-requests/my/${userId}`,
            { headers }
          );

        setExceptionRequests(
          exception.data.requests
        );

        // SUPPORT
        const support =
          await axios.get(
            `http://localhost:5009/api/support-tickets/my/${userId}`,
            { headers }
          );

        setSupportTickets(
          support.data.tickets
        );

      } catch (error) {

        console.log(error);
      }
    };

  useEffect(() => {

    fetchRequests();

  }, []);

  // STATUS COLORS
  const getStatusColor =
    (status) => {

      switch (status) {

        case "Approved":
        case "Resolved":
        case "Completed":
          return "bg-green-100 text-green-700";

        case "Rejected":
          return "bg-red-100 text-red-700";

        case "Pending":
        case "DM Review":
        case "Manager Review":
        case "Insurance Review":
        case "Repair In Progress":
        case "In Progress":
          return "bg-yellow-100 text-yellow-700";

        default:
          return "bg-gray-100 text-gray-700";
      }
    };

  // CARD
  const RequestCard = ({
    title,
    asset,
    status,
  }) => (

    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-200 flex justify-between items-center">

      <div>

        <h2 className="text-xl font-bold text-gray-900">

          {title}

        </h2>

        <p className="text-gray-500 mt-1">

          {asset || "No Asset"}

        </p>

      </div>

      <div
        className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor(
          status
        )}`}
      >

        {status}

      </div>

    </div>
  );

  return (

    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-gray-50 to-gray-200 p-6">

      <Navbar notifications={[]} />

      {/* HEADER */}
      <div className="mb-8">

        <h1 className="text-4xl font-bold text-gray-900">

          My Requests

        </h1>

        <p className="text-gray-500 mt-2 text-lg">

          Track all your submitted requests

        </p>

      </div>

      <div className="space-y-5">

        {/* DAMAGE */}
        {damageRequests.map(
          (request) => (

            <RequestCard
              key={request._id}
              title="Damage Request"
              asset={
                request.asset
                  ?.assetName
              }
              status={
                request.status
              }
            />
          )
        )}

        {/* LOST */}
        {lostRequests.map(
          (request) => (

            <RequestCard
              key={request._id}
              title="Lost Asset Request"
              asset={
                request.asset
                  ?.assetName
              }
              status={
                request.status
              }
            />
          )
        )}

        {/* EXCEPTION */}
        {exceptionRequests.map(
          (request) => (

            <RequestCard
              key={request._id}
              title="Exception Request"
              asset={
                request.exceptionType
              }
              status={
                request.status
              }
            />
          )
        )}

        {/* SUPPORT */}
        {supportTickets.map(
          (ticket) => (

            <RequestCard
              key={ticket._id}
              title="Support Ticket"
              asset={
                ticket.asset
                  ?.assetName
              }
              status={
                ticket.status
              }
            />
          )
        )}

      </div>

    </div>
  );
};

export default MyRequests;