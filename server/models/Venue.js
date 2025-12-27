import mongoose from "mongoose";

const venueSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    address: { type: String, required: true },
    city: { type: mongoose.Schema.Types.ObjectId, ref: "City", required: true },
    state: { type: mongoose.Schema.Types.ObjectId, ref: "State" },
    pincode: String,
    capacity: Number,
    facilities: [String],
    images: [String],
    contactPerson: {
      name: String,
      phone: String,
      email: String,
    },
    location: {
      latitude: Number,
      longitude: Number,
    },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model("Venue", venueSchema);
