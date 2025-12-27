import Role from "../models/Role.js";
import User from "../models/User.js";

const getRandomColor = () => {
  const colors = [
    "red",
    "orange",
    "yellow",
    "green",
    "teal",
    "blue",
    "indigo",
    "purple",
    "pink",
    "brown",
    "lime",
    "cyan",
    "magenta",
    "olive",
    "navy",
  ];
  return colors[Math.floor(Math.random() * colors.length)];
};

// renamed to getRoles to match router
export const getRoles = async (req, res) => {
  try {
    const rolesinfo = await Role.find();
    const roles = await Promise.all(
      rolesinfo.map(async (role) => {
        const count = await User.countDocuments({ role: role._id });
        return {
          ...role.toObject(),
          userCount: count,
        };
      })
    );
    res.json(roles);
  } catch (error) {
    console.error("Get roles error:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching roles",
      error: error.message,
    });
  }
};

// renamed to createRole to match router
export const createRole = async (req, res) => {
  try {
    const { name, description, permissions, status } = req.body;
    
    // Auto-generate systemRole from name
    const systemRole = name.toLowerCase().replace(/\s+/g, '_');
    
    const role = new Role({
      name,
      displayName: name,
      systemRole,
      description,
      color: getRandomColor(),
      permissions,
      status
    });
    await role.save();
    res.status(201).json({ 
      success: true,
      message: "Role created successfully", 
      data: role 
    });
  } catch (error) {
    console.error("Create role error:", error);
    res.status(500).json({ 
      success: false,
      message: "Error creating role", 
      error: error.message 
    });
  }
};

// renamed to updateRole to match router
export const updateRole = async (req, res) => {
  console.log("Update Role ID:", req.params.id); // Debugging line
  try {
    const { id } = req.params; // Get ID from URL params as per your router
    const { name, description, color, permissions, status } = req.body;

    const role = await Role.findByIdAndUpdate(
      id,
      { name, description, color, permissions, status },
      { new: true, runValidators: true }
    );

    if (!role) {
      return res.status(404).json({
        success: false,
        message: "Role not found",
      });
    }

    res.json({
      success: true,
      message: "Role updated successfully",
      data: role,
    });
  } catch (error) {
    console.error("Update role error:", error);
    res.status(500).json({
      success: false,
      message: "Error updating role",
      error: error.message,
    });
  }
};
