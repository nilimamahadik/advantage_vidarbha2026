import Event from "../models/Event.js";

export const getAllEvents = async (req, res) => {
  try {
    const { status, category, organizer, search } = req.query;
    const query = {};

    if (status) query.status = status;
    if (category) query.category = category;
    if (organizer) query.organizer = organizer;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }

    // If user is organizer, only show their events
    if (req.user.role === "organizer") {
      query.organizer = req.user._id;
    }

    const events = await Event.find(query)
      .populate("category", "name")
      .populate("venue", "name address")
      .populate("organizer", "name email organization")
      .sort({ startDate: -1 });

    res.json({ success: true, data: events });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id).populate(
      "category venue organizer city state"
    );

    if (!event) {
      return res
        .status(404)
        .json({ success: false, message: "Event not found" });
    }

    res.json({ success: true, data: event });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createEvent = async (req, res) => {
  try {
    const event = await Event.create({
      ...req.body,
      organizer: req.user._id,
    });

    res.status(201).json({ success: true, data: event });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateEvent = async (req, res) => {
  try {
    const event = await Event.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!event) {
      return res
        .status(404)
        .json({ success: false, message: "Event not found" });
    }

    res.json({ success: true, data: event });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);

    if (!event) {
      return res
        .status(404)
        .json({ success: false, message: "Event not found" });
    }

    res.json({ success: true, message: "Event deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getFeaturedEvents = async (req, res) => {
  try {
    const events = await Event.find({ isFeatured: true, status: "published" })
      .populate("category venue")
      .limit(10);

    res.json({ success: true, data: events });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getEventCounts = async (req, res) => {
  try {
    const totalEvents = await Event.countDocuments();
    const liveEvents = await Event.countDocuments({ status: "live" });
    const upcomingEvents = await Event.countDocuments({
      status: "published",
      startDate: { $gt: new Date() },
    });

    res.json({
      success: true,
      data: { totalEvents, liveEvents, upcomingEvents },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
