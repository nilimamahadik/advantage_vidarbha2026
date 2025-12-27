import express from "express";
import { protect } from "../middleware/auth.js";
const router = express.Router();

router.use(protect);

router.get("/all", async (req, res) => res.json({ success: true, data: [] }));
router.get("/:id", async (req, res) => res.json({ success: true, data: null }));
router.post("/create", async (req, res) => res.json({ success: true }));
router.put("/:id", async (req, res) => res.json({ success: true }));
router.post("/:id/comment", async (req, res) => res.json({ success: true }));
router.delete("/:id", async (req, res) => res.json({ success: true }));

export default router;
