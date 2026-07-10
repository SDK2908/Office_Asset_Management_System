import React from "react";

const CompanyAssetsTable = ({
  allocations,
}) => {

  return (

    <div className="bg-white shadow-md rounded-2xl p-6 mb-6">

      <h2 className="text-2xl font-bold mb-4">
        Company-Provided Hardware Assets
      </h2>

      {allocations.length === 0 ? (

        <p className="text-gray-500">
          No company assets assigned.
        </p>

      ) : (

        <div className="overflow-x-auto">

          <table className="w-full border-collapse">

            <thead>

              <tr className="bg-gray-100 text-left">

                <th className="p-3">
                  Asset ID
                </th>

                <th className="p-3">
                  Asset Sub-Class
                </th>

                <th className="p-3">
                  Allocation Type
                </th>

                <th className="p-3">
                  Allocated Till
                </th>

                <th className="p-3">
                  Action
                </th>

                <th className="p-3">
                  Gatepass ID
                </th>

              </tr>

            </thead>

            <tbody>

              {allocations.map(
                (allocation) => (

                  <tr
                    key={allocation._id}
                    className="border-b hover:bg-gray-50"
                  >

                    {/* ASSET TAG */}
                    <td className="p-3 font-medium">

                      {
                        allocation.asset
                          ?.assetTag
                      }

                    </td>

                    {/* SUB CLASS */}
                    <td className="p-3">

                      {
                        allocation.asset
                          ?.category
                      }

                    </td>

                    {/* TYPE */}
                    <td className="p-3">
                      Permanent
                    </td>

                    {/* DATE */}
                    <td className="p-3">

                      {allocation.returnDeadline
                        ? new Date(
                            allocation.returnDeadline
                          ).toLocaleDateString()
                        : "N/A"}

                    </td>

                    {/* ACTION */}
                    <td className="p-3">

                      <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm transition">

                        View

                      </button>

                    </td>

                    {/* GATEPASS */}
                    <td className="p-3">

                      GP-
                      {allocation._id.slice(
                        -6
                      )}

                    </td>

                  </tr>
                )
              )}

            </tbody>

          </table>

        </div>

      )}

    </div>
  );
};

export default CompanyAssetsTable;