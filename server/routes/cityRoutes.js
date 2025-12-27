import express from "express";
import { protect, authorize } from "../middleware/auth.js";

const router = express.Router();

router.get("/allcities", async (req, res) => {
  res.json({ success: true, data: [] });
});

router.get("/getcity", async (req, res) => {
  res.json({ success: true, data: [] });
});

router.get("/getcitybystateid/:id", async (req, res) => {
  res.json({ success: true, data: [] });
});

router.post("/addcity", protect, authorize("super_admin"), async (req, res) => {
  res.json({ success: true, message: "City created" });
});

router.put(
  "/updatecity/:id",
  protect,
  authorize("super_admin"),
  async (req, res) => {
    res.json({ success: true, message: "City updated" });
  }
);

router.put(
  "/updatecitystatus/:id",
  protect,
  authorize("super_admin"),
  async (req, res) => {
    res.json({ success: true, message: "City status updated" });
  }
);

export default router;
