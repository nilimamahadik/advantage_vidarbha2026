import express from "express";
import { protect, authorize } from "../middleware/auth.js";

const router = express.Router();

router.get("/allsponsors", async (req, res) => {
  res.json({ success: true, data: [] });
});

router.get("/getsponser", async (req, res) => {
  res.json({ success: true, data: [] });
});

router.post(
  "/addsponsor",
  protect,
  authorize("super_admin", "organizer"),
  async (req, res) => {
    res.json({ success: true, message: "Sponsor created" });
  }
);

router.put(
  "/updatesponsor/:id",
  protect,
  authorize("super_admin", "organizer"),
  async (req, res) => {
    res.json({ success: true, message: "Sponsor updated" });
  }
);

router.delete(
  "/deletesponsor/:id",
  protect,
  authorize("super_admin", "organizer"),
  async (req, res) => {
    res.json({ success: true, message: "Sponsor deleted" });
  }
);

export default router;
