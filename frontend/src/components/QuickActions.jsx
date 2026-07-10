import {
  ShieldAlert,
  Laptop,
  FileWarning,
} from "lucide-react";

import {
  useNavigate,
} from "react-router-dom";

const QuickActions = () => {
  const navigate = useNavigate();

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
      
      {/* DAMAGE REQUEST */}
      <button
        onClick={() =>
          navigate("/damage-request")
        }
        className="bg-white border border-gray-200 hover:border-red-300 hover:shadow-xl p-6 rounded-3xl text-left transition-all duration-300"
      >
        <ShieldAlert
          size={34}
          className="text-red-500 mb-4"
        />

        <h2 className="text-xl font-bold text-gray-800">
          Damage Request
        </h2>

        <p className="text-gray-500 mt-2 text-sm">
          Report damaged office assets.
        </p>
      </button>

      {/* LOST ASSET */}
      <button
        onClick={() =>
          navigate("/lost-asset")
        }
        className="bg-white border border-gray-200 hover:border-yellow-300 hover:shadow-xl p-6 rounded-3xl text-left transition-all duration-300"
      >
        <Laptop
          size={34}
          className="text-yellow-500 mb-4"
        />

        <h2 className="text-xl font-bold text-gray-800">
          Lost Asset
        </h2>

        <p className="text-gray-500 mt-2 text-sm">
          Submit lost or stolen asset reports.
        </p>
      </button>

      {/* EXCEPTION */}
      <button
        onClick={() =>
          navigate("/exception-request")
        }
        className="bg-white border border-gray-200 hover:border-blue-300 hover:shadow-xl p-6 rounded-3xl text-left transition-all duration-300"
      >
        <FileWarning
          size={34}
          className="text-blue-500 mb-4"
        />

        <h2 className="text-xl font-bold text-gray-800">
          Exception Access
        </h2>

        <p className="text-gray-500 mt-2 text-sm">
          Request temporary access exceptions.
        </p>
      </button>
    </div>
  );
};

export default QuickActions;