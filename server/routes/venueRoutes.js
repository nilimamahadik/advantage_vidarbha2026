import express from "express";
import { protect, authorize } from "../middleware/auth.js";

const router = express.Router();

router.get("/allvenues", async (req, res) => {
  res.json({ success: true, data: [] });
});

router.get("/getvenuebycityid/:id", async (req, res) => {
  res.json({ success: true, data: [] });
});

router.post(
  "/addvenue",
  protect,
  authorize("super_admin", "organizer"),
  async (req, res) => {
    res.json({ success: true, message: "Venue created" });
  }
);

router.put(
  "/updatevenue/:id",
  protect,
  authorize("super_admin", "organizer"),
  async (req, res) => {
    res.json({ success: true, message: "Venue updated" });
  }
);

router.delete(
  "/deletevenue/:id",
  protect,
  authorize("super_admin", "organizer"),
  async (req, res) => {
    res.json({ success: true, message: "Venue deleted" });
  }
);

export default router;
