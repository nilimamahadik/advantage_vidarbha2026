import express from "express";
import { protect, authorize } from "../middleware/auth.js";
const router = express.Router();

router.use(protect);
router.use(authorize("super_admin", "organizer"));

router.get("/getallcuponcode", async (req, res) =>
  res.json({ success: true, data: [] })
);
router.post("/createcuponcode", async (req, res) =>
  res.json({ success: true })
);
router.put("/updatecuponcode/:id", async (req, res) =>
  res.json({ success: true })
);

export default router;
