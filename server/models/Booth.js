import mongoose from "mongoose";

const boothSchema = new mongoose.Schema(
  {
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
    },
    hall: { type: mongoose.Schema.Types.ObjectId, ref: "Hall", required: true },
    boothNumber: { type: String, required: true },
    zone: String,
    size: {
      width: Number,
      depth: Number,
      unit: { type: String, default: "meters" },
    },
    position: {
      x: Number,
      y: Number,
    },
    price: { type: Number, required: true },
    status: {
      type: String,
      enum: ["available", "reserved", "booked", "occupied"],
      default: "available",
    },
    exhibitor: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    amenities: [String],
    specialFeatures: [String],
    bookingDate: Date,
    metadata: mongoose.Schema.Types.Mixed,
  },
  { timestamps: true }
);

boothSchema.index({ event: 1, hall: 1, boothNumber: 1 }, { unique: true });

export default mongoose.model("Booth", boothSchema);
