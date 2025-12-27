import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import AuthPage from "./pages/AuthPage";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import AdminLoginPage from "./pages/AdminLoginPage";
import { Spin } from "antd";
import Cookies from "js-cookie";

const ProtectedRoute = ({ children }) => {
  const { user, loading, isTokenExpired } = useAuth();
  const token = Cookies.get("token") || localStorage.getItem("authToken");

  console.log("ProtectedRoute check:", { user, token, loading }); // Debug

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

  // CRITICAL: Enforce authentication - must have both user and valid token
  if (!user || !token) {
    console.log("ProtectedRoute: No authentication - Redirecting to login");
    return <Navigate to="/login" replace />;
  }

  // Check if token is expired
  if (isTokenExpired()) {
    console.log("ProtectedRoute: Token expired - Redirecting to login");
    // Clear auth data
    Cookies.remove("token");
    localStorage.removeItem("authToken");
    localStorage.removeItem("user");
    return <Navigate to="/login" replace />;
  }

  console.log(
    "ProtectedRoute: Access granted for authenticated user:",
    user.email
  );
  return children;
};

const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const token = Cookies.get("token");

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
        <Spin size="large" tip="Loading..." />
      </div>
    );
  }

  if (user && token) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route
        path="/login"
        element={
          <PublicRoute>
            <AuthPage initialTab="login" />
          </PublicRoute>
        }
      />
      <Route
        path="/signup"
        element={
          <PublicRoute>
            <AuthPage initialTab="signup" />
          </PublicRoute>
        }
      />
      <Route
        path="/adminlogin"
        element={
          <PublicRoute>
            <AdminLoginPage />
          </PublicRoute>
        }
      />
      <Route
        path="/dashboard/*"
        element={
          <ProtectedRoute>
            <Index />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default App;
