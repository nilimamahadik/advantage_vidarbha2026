import express from "express";
import { protect, authorize } from "../middleware/auth.js";
const router = express.Router();

router.use(protect);
router.use(authorize("super_admin", "organizer"));

router.get("/getpopupimage", async (req, res) =>
  res.json({ success: true, data: [] })
);
router.post("/addpopupimage", async (req, res) => res.json({ success: true }));
router.put("/updatepopupimage/:id", async (req, res) =>
  res.json({ success: true })
);

export default router;
