import express from "express";
import { 
  getRoles, 
  createRole, 
  updateRole 
} from "../controllers/roleController.js";

const router = express.Router();

// Get all roles
router.get("/getroles", getRoles);

// Create a new role
router.post("/create_roles", createRole);

// Update role by ID passed in the URL
router.put("/updaterolebyid/:id", updateRole);

export default router;