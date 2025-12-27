import mongoose from "mongoose";

const popupImageSchema = new mongoose.Schema(
  {
    title: String,
    image: { type: String, required: true },
    link: String,
    isActive: { type: Boolean, default: true },
    displayFrom: Date,
    displayUntil: Date,
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model("PopupImage", popupImageSchema);
