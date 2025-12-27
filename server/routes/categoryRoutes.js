import express from "express";
import { protect, authorize } from "../middleware/auth.js";

const router = express.Router();

router.get("/allcategories", async (req, res) => {
  res.json({ success: true, data: [] });
});

router.get("/getcategory", async (req, res) => {
  res.json({ success: true, data: [] });
});

router.post(
  "/addcategory",
  protect,
  authorize("super_admin"),
  async (req, res) => {
    res.json({ success: true, message: "Category created" });
  }
);

router.put(
  "/updatecategory/:id",
  protect,
  authorize("super_admin"),
  async (req, res) => {
    res.json({ success: true, message: "Category updated" });
  }
);

router.delete(
  "/deletecategory/:id",
  protect,
  authorize("super_admin"),
  async (req, res) => {
    res.json({ success: true, message: "Category deleted" });
  }
);

export default router;
