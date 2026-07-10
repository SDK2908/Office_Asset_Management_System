import {
  Navigate,
} from "react-router-dom";

const ProtectedRoute = ({
  children,
  allowedRoles,
}) => {
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  // NOT LOGGED IN
  if (!user) {
    return <Navigate to="/" />;
  }

  // WRONG ROLE
  if (
    allowedRoles &&
    !allowedRoles.includes(
      user.role
    )
  ) {
    // ADMIN TRYING EMPLOYEE PAGE
    if (
      user.role === "admin"
    ) {
      return (
        <Navigate to="/dashboard" />
      );
    }

    // EMPLOYEE TRYING ADMIN PAGE
    return (
      <Navigate to="/my-assets" />
    );
  }

  return children;
};

export default ProtectedRoute;