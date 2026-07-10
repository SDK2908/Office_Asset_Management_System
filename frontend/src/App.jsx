import {
  Routes,
  Route,
} from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";

import Dashboard from "./pages/Dashboard";
import AssignAsset from "./pages/AssignAsset";

import EmployeeWorkspace from "./pages/EmployeeWorkspace";

import DamageRequest from "./pages/DamageRequest";
import LostAssetRequest from "./pages/LostAssetRequest";
import ExceptionRequest from "./pages/ExceptionRequest";

import SupportTicket from "./pages/SupportTicket";

import AdminSupportTickets from "./pages/AdminSupportTickets";
import AdminDamageRequests from "./pages/AdminDamageRequests";
import AdminLostAssets from "./pages/AdminLostAssets";
import AdminExceptions from "./pages/AdminExceptions";
import VerifyEmail from "./pages/VerifyEmail";

import MyRequests from "./pages/MyRequests";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {

  return (

    <Routes>

      {/* LOGIN */}
      <Route
        path="/"
        element={<Login />}
      />

      {/* REGISTER */}
      <Route
        path="/register"
        element={<Register />}
      />

<Route
  path="/verify-email/:token"
  element={<VerifyEmail />}
/>
      {/* ================= ADMIN ================= */}

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute
            allowedRoles={[
              "admin",
            ]}
          >
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/assign"
        element={
          <ProtectedRoute
            allowedRoles={[
              "admin",
            ]}
          >
            <AssignAsset />
          </ProtectedRoute>
        }
      />

      <Route
        path="/support-center"
        element={
          <ProtectedRoute
            allowedRoles={[
              "admin",
            ]}
          >
            <AdminSupportTickets />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin-damage-requests"
        element={
          <ProtectedRoute
            allowedRoles={[
              "admin",
            ]}
          >
            <AdminDamageRequests />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin-lost-assets"
        element={
          <ProtectedRoute
            allowedRoles={[
              "admin",
            ]}
          >
            <AdminLostAssets />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin-exceptions"
        element={
          <ProtectedRoute
            allowedRoles={[
              "admin",
            ]}
          >
            <AdminExceptions />
          </ProtectedRoute>
        }
      />

      {/* ================= EMPLOYEE ================= */}

      <Route
        path="/employee-workspace"
        element={
          <ProtectedRoute
            allowedRoles={[
              "employee",
            ]}
          >
            <EmployeeWorkspace />
          </ProtectedRoute>
        }
      />

      <Route
        path="/damage-request"
        element={
          <ProtectedRoute
            allowedRoles={[
              "employee",
            ]}
          >
            <DamageRequest />
          </ProtectedRoute>
        }
      />

      <Route
        path="/lost-asset"
        element={
          <ProtectedRoute
            allowedRoles={[
              "employee",
            ]}
          >
            <LostAssetRequest />
          </ProtectedRoute>
        }
      />

      <Route
        path="/exception-request"
        element={
          <ProtectedRoute
            allowedRoles={[
              "employee",
            ]}
          >
            <ExceptionRequest />
          </ProtectedRoute>
        }
      />

      <Route
        path="/support-ticket"
        element={
          <ProtectedRoute
            allowedRoles={[
              "employee",
            ]}
          >
            <SupportTicket />
          </ProtectedRoute>
        }
      />

      <Route
        path="/my-requests"
        element={
          <ProtectedRoute
            allowedRoles={[
              "employee",
            ]}
          >
            <MyRequests />
          </ProtectedRoute>
        }
      />

    </Routes>
  );
}

export default App;