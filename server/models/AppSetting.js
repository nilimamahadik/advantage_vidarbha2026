import mongoose from "mongoose";

const appSettingSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true },
    value: mongoose.Schema.Types.Mixed,
    category: String,
    description: String,
  },
  { timestamps: true }
);

export default mongoose.model("AppSetting", appSettingSchema);
