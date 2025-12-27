import express from "express";
import { protect, authorize } from "../middleware/auth.js";
const router = express.Router();

router.use(protect);
router.use(authorize("super_admin", "organizer"));

router.get("/daywiseincome", async (req, res) =>
  res.json({ success: true, data: [] })
);
router.get("/loginstats", async (req, res) =>
  res.json({ success: true, data: {} })
);
router.get("/totalcount", async (req, res) =>
  res.json({ success: true, data: {} })
);

export default router;
