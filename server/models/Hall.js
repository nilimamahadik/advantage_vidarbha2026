import mongoose from "mongoose";

const hallSchema = new mongoose.Schema(
  {
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
    },
    name: { type: String, required: true, trim: true },
    capacity: { type: Number },
    dimensions: {
      width: Number,
      length: Number,
      height: Number,
      unit: { type: String, default: "meters" },
    },
    zones: [
      {
        name: String,
        color: String,
        description: String,
        coordinates: mongoose.Schema.Types.Mixed,
      },
    ],
    floorPlan: String,
    status: { type: String, enum: ["active", "inactive"], default: "active" },
    metadata: mongoose.Schema.Types.Mixed,
  },
  { timestamps: true }
);

export default mongoose.model("Hall", hallSchema);
