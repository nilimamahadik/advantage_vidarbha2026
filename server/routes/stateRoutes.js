import express from "express";
import { protect, authorize } from "../middleware/auth.js";

const router = express.Router();

router.get("/allstates", async (req, res) => {
  res.json({ success: true, data: [] });
});

router.get("/getstate", async (req, res) => {
  res.json({ success: true, data: [] });
});

router.post(
  "/addstate",
  protect,
  authorize("super_admin"),
  async (req, res) => {
    res.json({ success: true, message: "State created" });
  }
);

router.put(
  "/updatestate/:id",
  protect,
  authorize("super_admin"),
  async (req, res) => {
    res.json({ success: true, message: "State updated" });
  }
);

export default router;
