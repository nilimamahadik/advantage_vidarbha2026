import express from "express";
import { protect, authorize } from "../middleware/auth.js";

const router = express.Router();

router.use(protect);
router.use(authorize("super_admin", "organizer"));

router.get("/getshedule", async (req, res) => {
  res.json({ success: true, data: [] });
});

router.get("/getshedulebydayid/:id", async (req, res) => {
  res.json({ success: true, data: [] });
});

router.post("/createshedule", async (req, res) => {
  res.json({ success: true, message: "Schedule created" });
});

router.put("/updateshedule/:id", async (req, res) => {
  res.json({ success: true, message: "Schedule updated" });
});

router.delete("/deleteshedule/:id", async (req, res) => {
  res.json({ success: true, message: "Schedule deleted" });
});

export default router;
