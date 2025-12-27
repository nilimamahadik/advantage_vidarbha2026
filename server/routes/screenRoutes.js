import express from "express";
import { protect, authorize } from "../middleware/auth.js";
import {
  getScreens,
  createScreen,
  updateScreen,
  deleteScreen,
} from "../controllers/screens.controller.js";

const router = express.Router();

// Protect all routes
router.use(protect);

// Allow both super_admin and organizer
router.get("/getallscreens",
    //  authorize("super_admin", "organizer"),
      getScreens);
router.post(
  "/create_screen",
//   authorize("super_admin", "organizer"),
  createScreen
);
router.put(
  "/update_screen/:id",
  // authorize("super_admin", "organizer"),
  updateScreen
);
router.delete(
  "/delete_screen/:id",
//   authorize("super_admin", "organizer"),
  deleteScreen
);

export default router;
