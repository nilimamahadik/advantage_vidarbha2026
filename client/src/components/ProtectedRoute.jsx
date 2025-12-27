import { Navigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Spin } from "antd";
import Cookies from "js-cookie";

/**
 * ProtectedRoute Component
 * Ensures users can only access routes after authenticating through the login API
 * No backdoor access or role switching allowed
 */
const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { user, loading, isTokenExpired } = useAuth();
  const token = Cookies.get("token") || localStorage.getItem("authToken");

  // Show loading spinner during authentication check
  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          background: "#f0f2f5",
        }}
      >
        <Spin size="large" tip="Verifying authentication..." />
      </div>
    );
  }

  // CRITICAL: No user or token = redirect to login
  if (!user || !token) {
    console.warn("⛔ Access denied: No authentication found");
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  // Check if token is expired
  if (isTokenExpired()) {
    console.warn("⛔ Access denied: Token expired");
    // Clear expired auth data
    Cookies.remove("token");
    localStorage.removeItem("authToken");
    localStorage.removeItem("user");
    return (
      <Navigate to="/login" replace state={{ message: "Session expired" }} />
    );
  }

  // Validate user has required role (if specified)
  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    console.warn("⛔ Access denied: Insufficient permissions");
    return <Navigate to="/dashboard" replace />;
  }

  // Authentication successful
  console.log("✅ Access granted:", user.email, "| Role:", user.role);
  return children;
};

export default ProtectedRoute;
