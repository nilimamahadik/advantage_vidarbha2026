import express from "express";
import { body } from "express-validator";
import {
  login,
  signup,
  checkEmailId,
  verifyLink,
  resetPassword,
  changePassword,
  refreshToken,
  getMe,
  logout,
  verifyToken,
  updateProfile,
  getUserByPhone,
} from "../controllers/authController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

// Public routes

console.log("Setting up auth routes");
router.post(
  "/login",
  // [body("email").isEmail().normalizeEmail(), body("password").notEmpty()],
  login
);

router.post(
  "/signup",

  signup
);

router.post("/checkemailid", checkEmailId);
router.post("/verifylink", verifyLink);
router.post("/resetpassword", resetPassword);
router.post("/refreshtoken", refreshToken);
router.post("/verify-token", verifyToken);

// Protected routes
router.use(protect);
router.post("/changepassword", changePassword);
router.get("/me", getMe);
router.post("/logout", logout);
router.put("/profile", updateProfile);
router.post("/user-by-phone", getUserByPhone);

export default router;
