import express from "express";
import { protect, authorize } from "../middleware/auth.js";
const router = express.Router();

router.get("/getappsetting", async (req, res) =>
  res.json({ success: true, data: {} })
);
router.put(
  "/updateappsetting",
  protect,
  authorize("super_admin"),
  async (req, res) => res.json({ success: true })
);

export default router;
