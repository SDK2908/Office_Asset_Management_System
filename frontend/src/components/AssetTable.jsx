// src/components/AssetTable.jsx

import {
  useState,
  useEffect,
  useRef,
} from "react";

import {
  MoreVertical,
  Pencil,
  Trash2,
  Wrench,
  RotateCcw,
  CheckCircle,
  AlertTriangle,
  ShieldCheck,
  ShieldAlert,
  Archive,
} from "lucide-react";

const AssetTable = ({
  assets,
  deleteAsset,
  editAsset,
  moveToMaintenance,
  completeMaintenance,
  moveToPendingRepair,
  completeRepair,
  markAsLost,
  markAsRetired,
  returnAsset,
}) => {

  const [openMenu, setOpenMenu] =
    useState(null);

  const menuRef =
    useRef(null);

  // =========================
  // CLOSE MENU ON OUTSIDE CLICK
  // =========================
  useEffect(() => {

    const handleClickOutside =
      (event) => {

        if (
          menuRef.current &&
          !menuRef.current.contains(
            event.target
          )
        ) {

          setOpenMenu(null);
        }
      };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () => {

      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };

  }, []);

  // =========================
  // STATUS COLORS
  // =========================
  const getStatusStyle =
    (status) => {

      switch (status) {

        case "Available":

          return "bg-green-100 text-green-700";

        case "Assigned":

          return "bg-blue-100 text-blue-700";

        case "Maintenance":

          return "bg-amber-100 text-amber-700";

        case "Pending Repair":

          return "bg-orange-100 text-orange-700";

        case "Lost":

          return "bg-red-100 text-red-700";

        case "Retired":

          return "bg-gray-200 text-gray-700";

        default:

          return "bg-gray-100 text-gray-700";
      }
    };

  return (

    <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">

      {/* HEADER */}
      <div className="flex items-center justify-between p-6 border-b border-gray-200">

        <div>

          <h2 className="text-2xl font-bold text-gray-900">

            Asset Inventory

          </h2>

          <p className="text-gray-500 mt-1">

            Manage and monitor all company assets

          </p>

        </div>

        <div className="bg-gray-100 px-4 py-2 rounded-2xl text-sm font-medium text-gray-700">

          {assets.length} Assets

        </div>

      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">

        <table className="min-w-full">

          {/* HEADER */}
          <thead className="bg-gray-50">

            <tr>

              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">

                Asset

              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">

                Category

              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">

                Department

              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">

                Assigned To

              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">

                Return Date

              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">

                Status

              </th>

              <th className="px-6 py-4 text-right text-sm font-semibold text-gray-600">

                Actions

              </th>

            </tr>

          </thead>

          {/* BODY */}
          <tbody>

            {assets.length === 0 ? (

              <tr>

                <td
                  colSpan="7"
                  className="text-center py-14 text-gray-500"
                >

                  No assets found.

                </td>

              </tr>

            ) : (

              assets.map((asset) => (

                <tr
                  key={asset._id}
                  className="border-t border-gray-100 hover:bg-gray-50 transition"
                >

                  {/* ASSET */}
                  <td className="px-6 py-5">

                    <div>

                      <h3 className="font-semibold text-gray-800 text-lg">

                        {asset.assetName}

                      </h3>

                      <p className="text-sm text-gray-500 mt-1">

                        {asset.assetTag}

                      </p>

                    </div>

                  </td>

                  {/* CATEGORY */}
                  <td className="px-6 py-5 text-gray-700">

                    {asset.category}

                  </td>

                  {/* DEPARTMENT */}
                  <td className="px-6 py-5 text-gray-700">

                    {asset.department || "N/A"}

                  </td>

                  {/* ASSIGNED */}
                  <td className="px-6 py-5">

                    {asset.assignedTo ? (

                      <div>

                        <p className="font-medium text-gray-800">

                          {asset.assignedTo.name}

                        </p>

                        <p className="text-sm text-gray-500">

                          {asset.assignedTo.employeeId}

                        </p>

                      </div>

                    ) : (

                      <span className="text-gray-400">

                        —

                      </span>

                    )}

                  </td>

                  {/* RETURN DATE */}
                  <td className="px-6 py-5 text-gray-700">

                    {asset.returnDate
                      ? new Date(
                          asset.returnDate
                        ).toLocaleDateString()
                      : "—"}

                  </td>

                  {/* STATUS */}
                  <td className="px-6 py-5">

                    <span
                      className={`px-4 py-2 rounded-full text-xs font-semibold ${getStatusStyle(
                        asset.status
                      )}`}
                    >

                      {asset.status}

                    </span>

                  </td>

                  {/* ACTIONS */}
                  <td
                    className="px-6 py-5 text-right relative"
                    ref={
                      openMenu === asset._id
                        ? menuRef
                        : null
                    }
                  >

                    <button
                      onClick={() =>
                        setOpenMenu(
                          openMenu === asset._id
                            ? null
                            : asset._id
                        )
                      }
                      className="p-3 rounded-xl hover:bg-gray-200 transition"
                    >

                      <MoreVertical size={18} />

                    </button>

                    {/* MENU */}
                    {openMenu === asset._id && (

                      <div className="absolute right-6 mt-2 w-64 bg-white border border-gray-200 rounded-2xl shadow-xl z-50 overflow-hidden">

                        {/* EDIT */}
                        <button
                          onClick={() => {

                            editAsset(asset);

                            setOpenMenu(null);
                          }}
                          className="w-full flex items-center gap-3 px-5 py-4 hover:bg-gray-50 text-sm text-gray-700"
                        >

                          <Pencil size={16} />

                          Edit Asset

                        </button>

                        {/* DELETE */}
                        <button
                          onClick={() => {

                            deleteAsset(asset._id);

                            setOpenMenu(null);
                          }}
                          className="w-full flex items-center gap-3 px-5 py-4 hover:bg-red-50 text-sm text-red-600"
                        >

                          <Trash2 size={16} />

                          Delete Asset

                        </button>

                        {/* MAINTENANCE */}
                        {asset.status !==
                          "Maintenance" && (

                          <button
                            onClick={() => {

                              moveToMaintenance(
                                asset._id
                              );

                              setOpenMenu(null);
                            }}
                            className="w-full flex items-center gap-3 px-5 py-4 hover:bg-amber-50 text-sm text-amber-700"
                          >

                            <Wrench size={16} />

                            Move to Maintenance

                          </button>
                        )}

                        {/* COMPLETE MAINTENANCE */}
                        {asset.status ===
                          "Maintenance" && (

                          <button
                            onClick={() => {

                              completeMaintenance(
                                asset._id
                              );

                              setOpenMenu(null);
                            }}
                            className="w-full flex items-center gap-3 px-5 py-4 hover:bg-green-50 text-sm text-green-700"
                          >

                            <CheckCircle size={16} />

                            Complete Maintenance

                          </button>
                        )}

                        {/* PENDING REPAIR */}
                        {asset.status !==
                          "Pending Repair" && (

                          <button
                            onClick={() => {

                              moveToPendingRepair(
                                asset._id
                              );

                              setOpenMenu(null);
                            }}
                            className="w-full flex items-center gap-3 px-5 py-4 hover:bg-orange-50 text-sm text-orange-700"
                          >

                            <AlertTriangle size={16} />

                            Move to Pending Repair

                          </button>
                        )}

                        {/* COMPLETE REPAIR */}
                        {asset.status ===
                          "Pending Repair" && (

                          <button
                            onClick={() => {

                              completeRepair(
                                asset._id
                              );

                              setOpenMenu(null);
                            }}
                            className="w-full flex items-center gap-3 px-5 py-4 hover:bg-emerald-50 text-sm text-emerald-700"
                          >

                            <ShieldCheck size={16} />

                            Complete Repair

                          </button>
                        )}

                        {/* MARK AS LOST */}
{asset.status !==
  "Lost" && (

  <button
    onClick={() => {

      markAsLost(
        asset._id
      );

      setOpenMenu(null);
    }}
    className="w-full flex items-center gap-3 px-5 py-4 hover:bg-red-50 text-sm text-red-700"
  >

    <ShieldAlert size={16} />

    Mark as Lost

  </button>
)}

{/* RETIRE ASSET */}
{asset.status !==
  "Retired" && (

  <button
    onClick={() => {

      markAsRetired(
        asset._id
      );

      setOpenMenu(null);
    }}
    className="w-full flex items-center gap-3 px-5 py-4 hover:bg-gray-100 text-sm text-gray-700"
  >

    <Archive size={16} />

    Retire Asset

  </button>
)}

                        {/* RETURN */}
                        {asset.status ===
                          "Assigned" && (

                          <button
                            onClick={() => {

                              returnAsset(asset._id);

                              setOpenMenu(null);
                            }}
                            className="w-full flex items-center gap-3 px-5 py-4 hover:bg-green-50 text-sm text-green-700"
                          >

                            <RotateCcw size={16} />

                            Mark as Returned

                          </button>
                        )}

                      </div>
                    )}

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

export default AssetTable;