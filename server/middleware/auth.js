import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (req, res, next) => {
  try {
    let token;
    // next();
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      console.log("No token provided");
      return res.status(401).json({
        success: false,
        message: "Not authorized to access this route - No token",
      });
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id).select("-password");
      console.log("Decoded token:", decoded);
      console.log(
        "Authenticated user ID:",
        req.user ? req.user._id : "No user"
      );
      if (!req.user) {
        console.log("User not found for token:", decoded.id);
        return res.status(401).json({
          success: false,
          message: "User not found",
        });
      }

      console.log(
        "User authenticated:",
        req.user.email,
        "Role:",
        req.user.role
      );
      next();
    } catch (error) {
      console.log("Token verification error:", error.message);
      return res.status(401).json({
        success: false,
        message: "Invalid token",
      });
    }
  } catch (error) {
    console.log("Auth middleware error:", error);
    return res.status(401).json({
      success: false,
      message: "Authentication error",
    });
  }
};

export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      console.log("No user in request");
      return res.status(401).json({
        success: false,
        message: "Not authorized - No user",
      });
    }

    console.log(
      "Checking authorization - User role:",
      req.user.role,
      "Required roles:",
      roles
    );

    if (!roles.includes(req.user.role)) {
      console.log("Authorization failed - Role mismatch");
      return res.status(403).json({
        success: false,
        message: `User role '${
          req.user.role
        }' is not authorized to access this route. Required: ${roles.join(
          ", "
        )}`,
      });
    }

    console.log("Authorization successful");
    next();
  };
};
