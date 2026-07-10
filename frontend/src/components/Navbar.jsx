import {
  useState,
  useEffect,
  useRef,
} from "react";

import {
  Bell,
  ChevronDown,
  Laptop,
  PlusSquare,
  LayoutDashboard,
  ClipboardCheck,
  Wrench,
  ClipboardList,
  ShieldAlert,
  AlertTriangle,
  MoreHorizontal,
  LogOut,
  User,
  X,
} from "lucide-react";

import {
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";

const Navbar = ({
  notifications = [],
}) => {

  const navigate =
    useNavigate();

  const location =
    useLocation();

  const dropdownRef =
    useRef();

  const [openDropdown, setOpenDropdown] =
    useState(false);

  const [
  openNotifications,
  setOpenNotifications,
] = useState(false);

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const role =
    user?.role;

  // LOGOUT
  const handleLogout =
    () => {

      localStorage.removeItem(
        "token"
      );

      localStorage.removeItem(
        "user"
      );

      navigate("/");
    };

  // CLOSE DROPDOWN
useEffect(() => {

  const handleClickOutside =
    (event) => {

      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(
          event.target
        )
      ) {

        setOpenDropdown(
          false
        );

        setOpenNotifications(
          false
        );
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

  // ACTIVE STYLE
  const activeClass =
    "bg-black text-white";

  const normalClass =
    "text-gray-600 hover:bg-gray-100";

  return (

    <div className="w-full bg-white border border-gray-200 rounded-[30px] px-8 py-5 flex items-center justify-between shadow-sm mb-8">

      {/* LOGO */}
      <div>

        <h1 className="text-2xl font-black tracking-tight text-gray-900">

          OAMS

        </h1>

        <p className="text-xs text-gray-500">

          Enterprise Asset Tracking

        </p>

      </div>

      {/* NAVIGATION */}
      <div className="flex items-center gap-3 flex-wrap">

        {/* ADMIN */}
        {role === "admin" && (

          <>

            <Link
              to="/dashboard"
              className={`px-5 py-3 rounded-2xl flex items-center gap-2 transition ${
                location.pathname ===
                "/dashboard"
                  ? activeClass
                  : normalClass
              }`}
            >

              <LayoutDashboard
                size={18}
              />

              Dashboard

            </Link>

            <Link
              to="/assign"
              className={`px-5 py-3 rounded-2xl flex items-center gap-2 transition ${
                location.pathname ===
                "/assign"
                  ? activeClass
                  : normalClass
              }`}
            >

              <PlusSquare
                size={18}
              />

              Assign Asset

            </Link>

            <Link
              to="/support-center"
              className={`px-5 py-3 rounded-2xl flex items-center gap-2 transition ${
                location.pathname ===
                "/support-center"
                  ? activeClass
                  : normalClass
              }`}
            >

              <Wrench
                size={18}
              />

              Support

            </Link>

            <Link
              to="/admin-damage-requests"
              className={`px-5 py-3 rounded-2xl flex items-center gap-2 transition ${
                location.pathname ===
                "/admin-damage-requests"
                  ? activeClass
                  : normalClass
              }`}
            >

              <AlertTriangle
                size={18}
              />

              Damage

            </Link>

            <Link
              to="/admin-lost-assets"
              className={`px-5 py-3 rounded-2xl flex items-center gap-2 transition ${
                location.pathname ===
                "/admin-lost-assets"
                  ? activeClass
                  : normalClass
              }`}
            >

              <ClipboardCheck
                size={18}
              />

              Lost Assets

            </Link>

            <Link
              to="/admin-exceptions"
              className={`px-5 py-3 rounded-2xl flex items-center gap-2 transition ${
                location.pathname ===
                "/admin-exceptions"
                  ? activeClass
                  : normalClass
              }`}
            >

              <ShieldAlert
                size={18}
              />

              Exceptions

            </Link>

          </>

        )}

        {/* EMPLOYEE */}
        {role === "employee" && (

          <>

            <Link
              to="/employee-workspace"
              className={`px-5 py-3 rounded-2xl flex items-center gap-2 transition ${
                location.pathname ===
                "/employee-workspace"
                  ? activeClass
                  : normalClass
              }`}
            >

              <Laptop
                size={18}
              />

              Workspace

            </Link>

            <Link
              to="/damage-request"
              className={`px-5 py-3 rounded-2xl flex items-center gap-2 transition ${
                location.pathname ===
                "/damage-request"
                  ? activeClass
                  : normalClass
              }`}
            >

              <AlertTriangle
                size={18}
              />

              Damage

            </Link>

            <Link
              to="/lost-asset"
              className={`px-5 py-3 rounded-2xl flex items-center gap-2 transition ${
                location.pathname ===
                "/lost-asset"
                  ? activeClass
                  : normalClass
              }`}
            >

              <ClipboardCheck
                size={18}
              />

              Lost Asset

            </Link>

            <Link
              to="/exception-request"
              className={`px-5 py-3 rounded-2xl flex items-center gap-2 transition ${
                location.pathname ===
                "/exception-request"
                  ? activeClass
                  : normalClass
              }`}
            >

              <ShieldAlert
                size={18}
              />

              Exception

            </Link>

            <Link
              to="/support-ticket"
              className={`px-5 py-3 rounded-2xl flex items-center gap-2 transition ${
                location.pathname ===
                "/support-ticket"
                  ? activeClass
                  : normalClass
              }`}
            >

              <Wrench
                size={18}
              />

              Support

            </Link>

            <Link
              to="/my-requests"
              className={`px-5 py-3 rounded-2xl flex items-center gap-2 transition ${
                location.pathname ===
                "/my-requests"
                  ? activeClass
                  : normalClass
              }`}
            >

              <ClipboardList
                size={18}
              />

              My Requests

            </Link>

          </>

        )}

      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-5">

{/* NOTIFICATIONS */}
<div
  className="relative"
  ref={dropdownRef}
>

  <button
    onClick={() =>
      setOpenNotifications(
        !openNotifications
      )
    }
    className="relative bg-gray-100 hover:bg-gray-200 transition p-3 rounded-2xl"
  >

    <Bell size={20} />

    {notifications.length >
      0 && (

      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] h-5 w-5 flex items-center justify-center rounded-full font-bold">

        {
          notifications.length
        }

      </span>

    )}

  </button>

  {/* DROPDOWN */}
  {openNotifications && (

    <div className="absolute right-0 mt-3 w-96 bg-white border border-gray-200 rounded-3xl shadow-xl overflow-hidden z-50">

      {/* HEADER */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">

        <div>

          <h2 className="font-bold text-gray-900">

            Notifications

          </h2>

          <p className="text-xs text-gray-500 mt-1">

            Recent updates and reminders

          </p>

        </div>

        <button
          onClick={() =>
            setOpenNotifications(
              false
            )
          }
          className="p-2 hover:bg-gray-100 rounded-xl"
        >

          <X size={16} />

        </button>

      </div>

      {/* BODY */}
      <div className="max-h-[400px] overflow-y-auto">

        {notifications.length ===
        0 ? (

          <div className="p-10 text-center text-gray-500 text-sm">

            No notifications yet.

          </div>

        ) : (

          notifications.map(
            (
              notification,
              index
            ) => (

              <div
                key={index}
                className="px-5 py-4 border-b border-gray-100 hover:bg-gray-50 transition"
              >

                <div className="flex items-start gap-3">

                  <div
                    className={`mt-1 h-2.5 w-2.5 rounded-full ${
                      notification.type ===
                      "warning"
                        ? "bg-red-500"
                        : "bg-blue-500"
                    }`}
                  />

                  <div>

                    <p className="text-sm text-gray-700 leading-relaxed">

                      {
                        notification.message
                      }

                    </p>

                  </div>

                </div>

              </div>
            )
          )

        )}

      </div>

    </div>

  )}

</div>

        {/* PROFILE */}
        <div
          className="relative"
          ref={dropdownRef}
        >

          <button
            onClick={() =>
              setOpenDropdown(
                !openDropdown
              )
            }
            className="flex items-center gap-3 bg-gray-100 hover:bg-gray-200 transition px-4 py-2 rounded-2xl"
          >

            <div className="h-10 w-10 rounded-full bg-black text-white flex items-center justify-center font-bold">

              {user?.name
                ?.charAt(0)
                ?.toUpperCase()}

            </div>

            <div className="text-left">

              <p className="font-semibold text-sm text-gray-900">

                {user?.name}

              </p>

              <p className="text-xs text-gray-500 capitalize">

                {user?.role}

              </p>

            </div>

            <ChevronDown
              size={18}
            />

          </button>

          {/* DROPDOWN */}
          {openDropdown && (

            <div className="absolute right-0 mt-3 w-64 bg-white border border-gray-200 rounded-3xl shadow-xl overflow-hidden z-50">

              <div className="p-5 border-b border-gray-100">

                <p className="font-bold text-gray-900">

                  {user?.name}

                </p>

                <p className="text-sm text-gray-500">

                  {user?.email}

                </p>

              </div>

              <button
                className="w-full flex items-center gap-3 px-5 py-4 hover:bg-gray-50 transition text-gray-700"
              >

                <User size={18} />

                Profile

              </button>

              <button
                onClick={
                  handleLogout
                }
                className="w-full flex items-center gap-3 px-5 py-4 hover:bg-red-50 transition text-red-600"
              >

                <LogOut
                  size={18}
                />

                Logout

              </button>

            </div>

          )}

        </div>

      </div>

    </div>
  );
};

export default Navbar;