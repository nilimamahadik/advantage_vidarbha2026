import Screen from "../models/Screen.js";

export const getScreens = async (req, res) => {
  try {
    const screens = await Screen.find().populate("roles", "name description"); // populate role info
    res.json({ success: true, data: screens }); // Changed from { screens }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createScreen = async (req, res) => {
  console.log("Request Body:", req.body); // Debugging line
  try {
    const screen = await Screen.create(req.body);
    res.status(201).json({ success: true, data: screen });
  } catch (error) {
    console.error("Create screen error:", error); // Debugging line
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateScreen = async (req, res) => {
  console.log("Update Screen ID:", req.params.id); // Debugging line
  console.log("Update Data:", req.body); // Debugging line
  try {
    const screen = await Screen.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!screen) {
      return res
        .status(404)
        .json({ success: false, message: "Screen not found" });
    }

    res.json({ success: true, data: screen });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteScreen = async (req, res) => {
  try {
    const screen = await Screen.findByIdAndDelete(req.params.id);

    if (!screen) {
      return res
        .status(404)
        .json({ success: false, message: "Screen not found" });
    }

    res.json({ success: true, message: "Screen deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
