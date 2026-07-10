import { useEffect, useState } from "react";

import axios from "axios";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

import {
  CheckCircle2,
  XCircle,
  Loader2,
} from "lucide-react";

const VerifyEmail = () => {

  const { token } =
    useParams();

  const navigate =
    useNavigate();

  const [loading, setLoading] =
    useState(true);

  const [success, setSuccess] =
    useState(false);

  const [message, setMessage] =
    useState("");

  useEffect(() => {

    verifyEmail();

  }, []);

  const verifyEmail =
    async () => {

      try {

        const { data } =
          await axios.get(
            `http://localhost:5009/api/verification/${token}`
          );

        // SAVE VERIFIED DATA
        localStorage.setItem(
          "verifiedRegistration",
          JSON.stringify({
            verified: true,

            employeeId:
              data.employeeId,

            email:
              data.email,

            name:
              data.name,
          })
        );

        setSuccess(true);

        setMessage(
          data.message
        );

        setTimeout(() => {

          navigate("/register");

        }, 2000);

      } catch (err) {

        setSuccess(false);

        setMessage(
          err.response?.data
            ?.message ||
            "Verification failed"
        );

      } finally {

        setLoading(false);
      }
    };

  return (

    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">

      <div className="bg-white rounded-3xl shadow-xl p-8 max-w-md w-full text-center">

        {loading ? (

          <>

            <Loader2
              className="animate-spin mx-auto mb-4 text-black"
              size={50}
            />

            <h2 className="text-2xl font-bold mb-2">

              Verifying Email

            </h2>

            <p className="text-gray-500">

              Please wait...

            </p>

          </>

        ) : success ? (

          <>

            <CheckCircle2
              className="mx-auto text-green-600 mb-4"
              size={60}
            />

            <h2 className="text-2xl font-bold text-green-700 mb-2">

              Email Verified

            </h2>

            <p className="text-gray-600">

              {message}

            </p>

            <p className="text-sm text-gray-400 mt-4">

              Redirecting to registration...

            </p>

          </>

        ) : (

          <>

            <XCircle
              className="mx-auto text-red-500 mb-4"
              size={60}
            />

            <h2 className="text-2xl font-bold text-red-600 mb-2">

              Verification Failed

            </h2>

            <p className="text-gray-600">

              {message}

            </p>

          </>

        )}

      </div>

    </div>

  );
};

export default VerifyEmail;