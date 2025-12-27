import express from "express";
import { protect, authorize } from "../middleware/auth.js";
const router = express.Router();

router.get(
  "/allcontectus",
  protect,
  authorize("super_admin", "organizer"),
  async (req, res) => {
    res.json({ success: true, data: [] });
  }
);

export default router;
