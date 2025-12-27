import express from "express";
import { protect, authorize } from "../middleware/auth.js";
const router = express.Router();

router.use(protect);
router.use(authorize("super_admin", "organizer"));

router.get("/alleventsponsor", async (req, res) =>
  res.json({ success: true, data: [] })
);
router.get("/geteventsponsorbyeventid/:id", async (req, res) =>
  res.json({ success: true, data: [] })
);
router.post("/addeventsponsor", async (req, res) =>
  res.json({ success: true })
);
router.put("/updateeventsponsor/:id", async (req, res) =>
  res.json({ success: true })
);
router.delete("/deleteeventsponsor/:id", async (req, res) =>
  res.json({ success: true })
);

export default router;
