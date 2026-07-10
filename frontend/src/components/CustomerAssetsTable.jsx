const CustomerAssetsTable = ({ assets }) => {

  const getStatusColor = (status) => {

    switch (status) {

      case "Permanent":
        return "bg-green-100 text-green-700";

      case "Temporary":
        return "bg-blue-100 text-blue-700";

      case "Transfer":
        return "bg-yellow-100 text-yellow-700";

      case "Returned to Customer":
        return "bg-red-100 text-red-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="bg-white shadow-md rounded-2xl p-6">

      <h2 className="text-2xl font-bold mb-4">
        Customer-Provided Loaned Assets
      </h2>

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
                Status
              </th>

            </tr>

          </thead>

          <tbody>

            {assets.map((asset, index) => (

              <tr
                key={index}
                className="border-b"
              >

                <td className="p-3">
                  {asset.assetId}
                </td>

                <td className="p-3">
                  {asset.subClass}
                </td>

                <td className="p-3">

                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(asset.status)}`}
                  >
                    {asset.status}
                  </span>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default CustomerAssetsTable;