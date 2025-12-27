import mongoose from "mongoose";

const sponsorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    logo: String,
    website: String,
    description: String,
    tier: {
      type: String,
      enum: ["platinum", "gold", "silver", "bronze"],
      default: "bronze",
    },
    contactPerson: {
      name: String,
      email: String,
      phone: String,
    },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model("Sponsor", sponsorSchema);
