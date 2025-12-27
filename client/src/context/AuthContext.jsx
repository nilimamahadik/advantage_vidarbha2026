import React, { createContext, useContext, useState, useEffect } from "react";
import { mockUsers, mockEvents, mockBooths } from "@/data/mockData.js";
import Cookies from "js-cookie";

const AuthContext = createContext(undefined);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState(mockEvents[0]);
  const [halls, setHalls] = useState(mockEvents[0]?.halls || []);
  const [booths, setBooths] = useState(mockBooths);

  // Initialize user from localStorage on app load
  useEffect(() => {
    const initializeAuth = () => {
      try {
        const token = Cookies.get("token") || localStorage.getItem("authToken");
        const storedUser = localStorage.getItem("user");

        if (token && storedUser) {
          const parsedUser = JSON.parse(storedUser);
          console.log("Restoring user from storage:", parsedUser);
          setUser(parsedUser);
        }
      } catch (error) {
        console.error("Error initializing auth:", error);
        // Clear invalid data
        Cookies.remove("token");
        localStorage.removeItem("authToken");
        localStorage.removeItem("user");
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const updateHalls = (updatedHalls) => {
    setHalls(updatedHalls);
    if (selectedEvent) {
      setSelectedEvent({ ...selectedEvent, halls: updatedHalls });
    }
  };

  const updateBooths = (updatedBooths) => {
    setBooths(updatedBooths);
  };

  const login = (userData, token) => {
    console.log("AuthContext login called with:", { userData, token }); // Debug

    // Validate userData is an object with role
    if (typeof userData !== "object" || !userData.role) {
      console.error("Invalid userData passed to login:", userData);
      return false;
    }

    // Ensure userData has all required fields
    const normalizedUser = {
      phone: userData.phone,
      name: userData.name || "User",
      email: userData.email || "",
      role: userData.role, // This should be the selected role
      ...userData,
    };

    console.log("Normalized user:", normalizedUser); // Debug

    // Store token first
    Cookies.set("token", token, { expires: 7, sameSite: "Strict" });
    localStorage.setItem("user", JSON.stringify(normalizedUser));

    // Then update state
    setUser(normalizedUser);

    console.log("Login successful, user role:", normalizedUser.role); // Debug
    return true;
  };

  const logout = () => {
    setUser(null);
    // Clear all auth data
    Cookies.remove("token");
    localStorage.removeItem("authToken");
    localStorage.removeItem("user");
  };

  const switchRole = (role) => {
    const roleUser = mockUsers.find((u) => u.role === role);
    if (roleUser) {
      setUser(roleUser);
    }
  };

  // Check if token is expired
  const isTokenExpired = () => {
    const token = Cookies.get("token") || localStorage.getItem("authToken");
    if (!token) return true;

    try {
      // JWT tokens have 3 parts: header.payload.signature
      const parts = token.split(".");
      if (parts.length !== 3) return true;

      // Decode the payload (second part)
      const payload = JSON.parse(atob(parts[1]));

      // Check if token has expiration
      if (!payload.exp) return false; // No expiration set

      // Compare expiration time with current time (exp is in seconds, Date.now() is in milliseconds)
      const currentTime = Math.floor(Date.now() / 1000);
      return payload.exp < currentTime;
    } catch (error) {
      console.error("Error checking token expiration:", error);
      return true; // If we can't decode, consider it expired
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: !!user,
        selectedEvent,
        halls,
        booths,
        login,
        logout,
        setSelectedEvent,
        switchRole,
        updateHalls,
        updateBooths,
        isTokenExpired,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

function getRoleDefaultName(role) {
  const names = {
    super_admin: "Platform Admin",
    organizer: "Event Organizer",
    exhibitor: "Exhibitor User",
    visitor: "Visitor",
    sponsor: "Sponsor Representative",
    speaker: "Speaker",
    vendor: "Vendor Partner",
  };
  return names[role];
}

function getRoleDefaultOrg(role) {
  const orgs = {
    super_admin: "Advantage Vidarbha",
    organizer: "Event Management Co.",
    exhibitor: "Exhibitor Company",
    visitor: "",
    sponsor: "Sponsor Corporation",
    speaker: "Speaking Engagement",
    vendor: "Vendor Services",
  };
  return orgs[role];
}
