import express from "express";
import { protect, authorize } from "../middleware/auth.js";

const router = express.Router();

router.use(protect);
router.use(authorize("super_admin", "organizer"));

router.get("/allpresenters", async (req, res) => {
  res.json({ success: true, data: [] });
});

router.get("/getpresenterbysessionid/:id", async (req, res) => {
  res.json({ success: true, data: [] });
});

router.post("/addpresenter", async (req, res) => {
  res.json({ success: true, message: "Presenter created" });
});

router.put("/updatepresenter/:id", async (req, res) => {
  res.json({ success: true, message: "Presenter updated" });
});

router.delete("/deletepresenter/:id", async (req, res) => {
  res.json({ success: true, message: "Presenter deleted" });
});

export default router;
