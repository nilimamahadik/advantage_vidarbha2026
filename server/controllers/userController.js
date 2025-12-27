import User from "../models/User.js";

// @desc    Get all users
// @route   GET /api/admin/user/allusers
// @access  Private (super_admin, organizer)
export const getAllUsers = async (req, res) => {
  console.log("Get all users requested");
  try {
    const users = await User.find()
      .select("-password")
      .populate("role", "name displayName")
      .sort({ createdAt: -1 });
    console.log("Fetched users:", users.length);
    res.json({
      success: true,
      info: users,
      count: users.length,
    });
  } catch (error) {
    console.error("Get all users error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get all admin users
// @route   GET /api/admin/user/alladmins
// @access  Private (super_admin)
export const getAllAdmins = async (req, res) => {
  try {
    const admins = await User.find({
      role: { $in: ["super_admin", "organizer", "admin"] },
    })
      .select("-password")
      .populate("role", "name displayName")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: admins,
      count: admins.length,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update user status
// @route   POST /api/admin/user/changestatus
// @access  Private (super_admin, organizer)
export const updateUserStatus = async (req, res) => {
  try {
    const { userId, status } = req.body;

    if (!userId || !status) {
      return res.status(400).json({
        success: false,
        message: "Please provide userId and status",
      });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    user.status = status;
    await user.save();

    res.json({
      success: true,
      message: "User status updated successfully",
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        status: user.status,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get user by ID
// @route   GET /api/admin/user/:id
// @access  Private (super_admin, organizer)
export const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .select("-password")
      .populate("role", "name displayName permissions");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.json({
      success: true,
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update user
// @route   PUT /api/admin/user/:id
// @access  Private (super_admin, organizer)
export const updateUser = async (req, res) => {
  // Debugging: req.params.id should contain the ID from the URL
  console.log("Update User ID:", req.params.id); 
  console.log("Update Body:", req.body);

  try {
    const { name, email, phone, role, organization, status, password } = req.body;

    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // 1. Email uniqueness check
    if (email && email !== user.email) {
      const emailExists = await User.findOne({ email });
      if (emailExists) {
        return res.status(400).json({
          success: false,
          message: "Email already exists",
        });
      }
    }

    // 2. Update Basic Fields
    if (name) user.name = name;
    if (email) user.email = email;
    if (phone) user.phone = phone;
    if (role) user.role = role;
    if (organization) user.organization = organization;
    
    // Ensure status matches the enum: "Active", "Inactive", "pending"
    if (status) user.status = status;

    // 3. Update Password
    // If password is provided in the request, assign it. 
    // The pre-save hook in your model will handle hashing automatically.
    if (password && password.trim().length >= 6) {
      user.password = password;
    } else if (password && password.trim().length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters long",
      });
    }

    // 4. Save User
    // user.save() triggers the userSchema.pre("save") hook
    await user.save();

    res.json({
      success: true,
      message: "User updated successfully",
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        organization: user.organization,
        status: user.status,
      },
    });
  } catch (error) {
    console.error("Update User Error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Delete user
// @route   DELETE /api/admin/user/:id
// @access  Private (super_admin)
export const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Prevent deleting yourself
    if (user._id.toString() === req.user._id.toString()) {
      return res.status(400).json({
        success: false,
        message: "You cannot delete your own account",
      });
    }

    await user.deleteOne();

    res.json({
      success: true,
      message: "User deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
