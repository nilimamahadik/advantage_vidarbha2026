import express from "express";
import { protect, authorize } from "../middleware/auth.js";
const router = express.Router();

router.get("/allblogs", async (req, res) =>
  res.json({ success: true, data: [] })
);
router.get("/getlatestblog", async (req, res) =>
  res.json({ success: true, data: [] })
);
router.post(
  "/createblog",
  protect,
  authorize("super_admin", "organizer"),
  async (req, res) => res.json({ success: true })
);
router.put(
  "/updateblog/:id",
  protect,
  authorize("super_admin", "organizer"),
  async (req, res) => res.json({ success: true })
);
router.delete(
  "/deleteblog/:id",
  protect,
  authorize("super_admin", "organizer"),
  async (req, res) => res.json({ success: true })
);

export default router;
