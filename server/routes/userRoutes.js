import express from "express";
import { getAllUsers, updateUser } from "../controllers/userController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.get("/usersdata", getAllUsers);

router.put("/updateuser/:id", protect, updateUser);

export default router;
