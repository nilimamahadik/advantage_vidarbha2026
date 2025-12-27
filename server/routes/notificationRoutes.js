import express from "express";
import { protect } from "../middleware/auth.js";
const router = express.Router();

router.use(protect);

router.get("/all", async (req, res) => res.json({ success: true, data: [] }));
router.put("/:id/read", async (req, res) => res.json({ success: true }));
router.put("/mark-all-read", async (req, res) => res.json({ success: true }));
router.delete("/:id", async (req, res) => res.json({ success: true }));

export default router;
