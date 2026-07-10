import { useState } from "react";

const DeviceSelector = ({
  allocations,
  setPrimaryAsset,
}) => {

  const [selectedAsset, setSelectedAsset] =
    useState("");

  // HANDLE SELECT
  const handleSelect = () => {

    const selectedAllocation =
      allocations.find(
        (allocation) =>
          allocation.asset?._id ===
          selectedAsset
      );

    if (selectedAllocation) {

      setPrimaryAsset(
        selectedAllocation
      );
    }
  };

  return (
    <div className="bg-white shadow-md rounded-2xl p-6 mb-6">

      <h2 className="text-xl font-bold mb-4">
        Switch Primary Device
      </h2>

      {allocations.length === 0 ? (

        <p className="text-gray-500">
          No devices available
        </p>

      ) : (

        <div className="flex flex-col md:flex-row gap-4">

          {/* DROPDOWN */}
          <select
            value={selectedAsset}
            onChange={(e) =>
              setSelectedAsset(
                e.target.value
              )
            }
            className="border p-3 rounded-xl flex-1"
          >

            <option value="">
              Select Device
            </option>

            {allocations.map(
              (allocation) => (

                <option
                  key={
                    allocation._id
                  }
                  value={
                    allocation.asset
                      ?._id
                  }
                >

                  {
                    allocation.asset
                      ?.assetTag
                  }{" "}

                  -{" "}

                  {
                    allocation.asset
                      ?.assetName
                  }

                </option>
              )
            )}

          </select>

          {/* BUTTON */}
          <button
            onClick={
              handleSelect
            }
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl transition"
          >
            Select
          </button>

        </div>

      )}

    </div>
  );
};

export default DeviceSelector;