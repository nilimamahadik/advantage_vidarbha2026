import express from "express";
import { protect } from "../middleware/auth.js";
const router = express.Router();

router.use(protect);

router.get("/getorders", async (req, res) =>
  res.json({ success: true, data: [] })
);
router.get("/income", async (req, res) =>
  res.json({ success: true, data: { total: 0 } })
);
router.get("/getorderbyid/:id", async (req, res) =>
  res.json({ success: true, data: null })
);

export default router;
