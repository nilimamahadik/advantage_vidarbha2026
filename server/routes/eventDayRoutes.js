import express from "express";
import { protect, authorize } from "../middleware/auth.js";

const router = express.Router();

router.use(protect);
router.use(authorize("super_admin", "organizer"));

router.get("/allday", async (req, res) => {
  res.json({ success: true, data: [] });
});

router.get("/getdaybyeventid/:id", async (req, res) => {
  res.json({ success: true, data: [] });
});

router.post("/addday", async (req, res) => {
  res.json({ success: true, message: "Event day created" });
});

router.put("/updateday/:id", async (req, res) => {
  res.json({ success: true, message: "Event day updated" });
});

router.delete("/deleteday/:id", async (req, res) => {
  res.json({ success: true, message: "Event day deleted" });
});

export default router;
