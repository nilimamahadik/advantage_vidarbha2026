import express from "express";
import { protect, authorize } from "../middleware/auth.js";
const router = express.Router();

router.use(protect);
router.use(authorize("super_admin", "organizer"));

router.get("/get_ticket_templates", async (req, res) =>
  res.json({ success: true, data: [] })
);
router.get("/get_template_by_id/:id", async (req, res) =>
  res.json({ success: true, data: null })
);
router.post("/save_ticket_template", async (req, res) =>
  res.json({ success: true })
);
router.post("/createticketclass", async (req, res) =>
  res.json({ success: true })
);
router.delete("/ticket-templates/:id", async (req, res) =>
  res.json({ success: true })
);
router.post("/ticket-templates/:id/duplicate", async (req, res) =>
  res.json({ success: true })
);

export default router;
