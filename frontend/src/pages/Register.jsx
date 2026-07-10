import { useState, useEffect } from "react";

import axios from "axios";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import {
  CheckCircle2,
  ShieldCheck,
  XCircle,
  MailCheck,
  Loader2,
} from "lucide-react";

const Register = () => {

  const navigate =
    useNavigate();

  const [verified, setVerified] =
    useState(false);

  const [emailSent, setEmailSent] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [formData, setFormData] =
    useState({
      employeeId: "",
      name: "",
      email: "",
      password: "",
    });

  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState("");

  // =========================
  // CHECK VERIFIED EMAIL
  // =========================
  useEffect(() => {

    const verifiedData =
      JSON.parse(
        localStorage.getItem(
          "verifiedRegistration"
        )
      );

    if (
      verifiedData?.verified
    ) {

      setVerified(true);

      setEmailSent(true);

      setFormData((prev) => ({

        ...prev,

        employeeId:
          verifiedData.employeeId,

        email:
          verifiedData.email,

        name:
          verifiedData.name,
      }));
    }

  }, []);

  // =========================
  // PASSWORD RULES
  // =========================
  const passwordRules = {

    minLength:
      formData.password.length >= 8,

    uppercase:
      /[A-Z]/.test(
        formData.password
      ),

    lowercase:
      /[a-z]/.test(
        formData.password
      ),

    number:
      /[0-9]/.test(
        formData.password
      ),

    special:
      /[!@#$%^&*(),.?":{}|<>]/.test(
        formData.password
      ),
  };

  const isPasswordValid =
    Object.values(
      passwordRules
    ).every(Boolean);

  // =========================
  // HANDLE CHANGE
  // =========================
  const handleChange = (e) => {

    setFormData({
      ...formData,

      [e.target.name]:
        e.target.value,
    });
  };

  // =========================
  // VERIFY EMPLOYEE
  // =========================
  const verifyEmployee =
    async () => {

      try {

        setLoading(true);

        setError("");

        const { data } =
          await axios.post(
            "http://localhost:5009/api/auth/verify-employee",
            {
              employeeId:
                formData.employeeId,
            }
          );

        setVerified(true);

        setFormData({
          ...formData,

          name:
            data.employeeName,

          email:
            data.employeeEmail,
        });

      } catch (err) {

        setError(
          err.response?.data
            ?.message ||
            "Verification failed"
        );

      } finally {

        setLoading(false);
      }
    };

  // =========================
  // SEND EMAIL VERIFICATION
  // =========================
  const sendVerificationEmail =
    async () => {

      try {

        setLoading(true);

        setError("");

        const { data } =
          await axios.post(
            "http://localhost:5009/api/verification/send-email",
            {
              employeeId:
                formData.employeeId,

              email:
                formData.email,
            }
          );

        setSuccess(
          data.message
        );

      } catch (err) {

        setError(
          err.response?.data
            ?.message ||
            "Failed to send verification email"
        );

      } finally {

        setLoading(false);
      }
    };

  // =========================
  // REGISTER
  // =========================
  const handleSubmit =
    async (e) => {

      e.preventDefault();

      if (
        !isPasswordValid
      ) {

        return setError(
          "Please satisfy all password requirements"
        );
      }

      try {

        setLoading(true);

        setError("");

        await axios.post(
          "http://localhost:5009/api/auth/register",
          formData
        );

        setSuccess(
          "Registration successful"
        );

        // CLEAR VERIFIED STORAGE
        localStorage.removeItem(
          "verifiedRegistration"
        );

        setTimeout(() => {

          navigate("/");

        }, 1500);

      } catch (err) {

        setError(
          err.response?.data
            ?.message ||
            "Registration failed"
        );

      } finally {

        setLoading(false);
      }
    };

  // =========================
  // PASSWORD RULE ITEM
  // =========================
  const RuleItem = ({
    valid,
    text,
  }) => (

    <div className="flex items-center gap-2">

      {valid ? (

        <CheckCircle2
          size={16}
          className="text-green-600"
        />

      ) : (

        <XCircle
          size={16}
          className="text-red-500"
        />

      )}

      <p
        className={`text-sm ${
          valid
            ? "text-green-700"
            : "text-gray-600"
        }`}
      >

        {text}

      </p>

    </div>
  );

  return (

    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">

      <div className="bg-white shadow-xl rounded-3xl p-8 w-full max-w-md">

        <h1 className="text-3xl font-bold text-center mb-2">

          Employee Registration

        </h1>

        <p className="text-center text-sm text-gray-500 mb-6">

          Register using your company employee ID

        </p>

        {/* ERROR */}
        {error && (

          <div className="bg-red-100 text-red-700 p-3 rounded-xl mb-4 text-sm">

            {error}

          </div>

        )}

        {/* SUCCESS */}
        {success && (

          <div className="bg-green-100 text-green-700 p-3 rounded-xl mb-4 text-sm flex items-center gap-2">

            <CheckCircle2
              size={18}
            />

            {success}

          </div>

        )}

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          {/* EMPLOYEE ID */}
          <div>

            <label className="block mb-2 font-medium">

              Employee ID

            </label>

            <div className="flex gap-2">

              <input
                type="text"
                name="employeeId"
                value={
                  formData.employeeId
                }
                onChange={
                  handleChange
                }
                disabled={
                  emailSent
                }
                placeholder="Enter employee ID"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black disabled:bg-gray-100"
              />

              {!emailSent && (

                <button
                  type="button"
                  onClick={
                    verifyEmployee
                  }
                  disabled={loading}
                  className="bg-black text-white px-5 rounded-xl hover:bg-gray-800 transition"
                >

                  {loading ? (

                    <Loader2
                      className="animate-spin"
                      size={18}
                    />

                  ) : (

                    "Verify"

                  )}

                </button>

              )}

            </div>

          </div>

          {/* VERIFIED CONTENT */}
          {verified && (

            <>

              {/* VERIFIED CARD */}
              <div className="bg-green-50 border border-green-200 rounded-2xl p-4 flex items-center gap-3">

                <div className="w-10 h-10 rounded-xl bg-green-100 text-green-700 flex items-center justify-center">

                  <ShieldCheck
                    size={20}
                  />

                </div>

                <div>

                  <p className="font-semibold text-green-700">

                    Employee Verified

                  </p>

                  <p className="text-sm text-green-600">

                    Company employee found successfully

                  </p>

                </div>

              </div>

              {/* NAME */}
              <div>

                <label className="block mb-2 font-medium">

                  Name

                </label>

                <input
                  type="text"
                  value={
                    formData.name
                  }
                  disabled
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 bg-gray-100"
                />

              </div>

              {/* EMAIL */}
              <div>

                <label className="block mb-2 font-medium">

                  Company Email

                </label>

                <input
                  type="email"
                  value={
                    formData.email
                  }
                  disabled
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 bg-gray-100"
                />

              </div>

              {/* SEND EMAIL BUTTON */}
              {!emailSent && (

                <button
                  type="button"
                  onClick={
                    sendVerificationEmail
                  }
                  disabled={loading}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl transition flex items-center justify-center gap-2"
                >

                  <MailCheck
                    size={18}
                  />

                  Send Verification Email

                </button>

              )}

              {/* EMAIL VERIFIED */}
              {emailSent && (

                <>
                  <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4">

                    <p className="text-blue-700 font-medium">

                      Email Verified Successfully ✨

                    </p>

                    <p className="text-sm text-blue-600 mt-1">

                      You can now create your password and complete registration.

                    </p>

                  </div>

                  {/* PASSWORD */}
                  <div>

                    <label className="block mb-2 font-medium">

                      Create Password

                    </label>

                    <input
                      type="password"
                      name="password"
                      value={
                        formData.password
                      }
                      onChange={
                        handleChange
                      }
                      placeholder="Create password"
                      className={`w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 ${
                        formData.password.length >
                        0
                          ? isPasswordValid
                            ? "border-green-400 focus:ring-green-500"
                            : "border-red-300 focus:ring-red-400"
                          : "border-gray-300 focus:ring-black"
                      }`}
                    />

                    {/* RULES */}
                    <div className="mt-4 bg-gray-50 border border-gray-200 rounded-2xl p-4 space-y-3">

                      <p className="font-semibold text-gray-800 text-sm">

                        Password Requirements

                      </p>

                      <RuleItem
                        valid={
                          passwordRules.minLength
                        }
                        text="Minimum 8 characters"
                      />

                      <RuleItem
                        valid={
                          passwordRules.uppercase
                        }
                        text="One uppercase letter"
                      />

                      <RuleItem
                        valid={
                          passwordRules.lowercase
                        }
                        text="One lowercase letter"
                      />

                      <RuleItem
                        valid={
                          passwordRules.number
                        }
                        text="One number"
                      />

                      <RuleItem
                        valid={
                          passwordRules.special
                        }
                        text="One special character"
                      />

                    </div>

                  </div>

                  {/* REGISTER */}
                  <button
                    type="submit"
                    disabled={
                      !isPasswordValid
                    }
                    className={`w-full py-3 rounded-xl transition font-medium ${
                      isPasswordValid
                        ? "bg-black hover:bg-gray-800 text-white"
                        : "bg-gray-300 text-gray-500 cursor-not-allowed"
                    }`}
                  >

                    Register

                  </button>

                </>

              )}

            </>

          )}

        </form>

        <p className="text-center mt-5 text-sm text-gray-600">

          Already have an account?

          {" "}

          <Link
            to="/"
            className="text-blue-600 font-medium"
          >

            Login

          </Link>

        </p>

      </div>

    </div>
  );
};

export default Register;