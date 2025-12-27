import mongoose from "mongoose";

const citySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    state: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "State",
      required: true,
    },
    latitude: Number,
    longitude: Number,
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

citySchema.index({ name: 1, state: 1 }, { unique: true });

export default mongoose.model("City", citySchema);
