import express from "express";
import { protect, authorize } from "../middleware/auth.js";
import {
  getAllEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
  getFeaturedEvents,
  getEventCounts,
} from "../controllers/eventController.js";

const router = express.Router();

// Public routes
router.get("/featuredevent", getFeaturedEvents);
router.get("/counts", getEventCounts);

// Protected routes
router.use(protect);
router.get("/allevents", getAllEvents);
router.get("/:id", getEventById);
router.post("/addevent", authorize("super_admin", "organizer"), createEvent);
router.put(
  "/updateevent/:id",
  authorize("super_admin", "organizer"),
  updateEvent
);
router.delete(
  "/deleteevent/:id",
  authorize("super_admin", "organizer"),
  deleteEvent
);

export default router;
