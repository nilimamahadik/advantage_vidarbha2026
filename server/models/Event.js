import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, trim: true },
    description: { type: String },
    shortDescription: { type: String, maxlength: 500 },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    venue: { type: mongoose.Schema.Types.ObjectId, ref: "Venue" },
    city: { type: mongoose.Schema.Types.ObjectId, ref: "City" },
    state: { type: mongoose.Schema.Types.ObjectId, ref: "State" },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    status: {
      type: String,
      enum: ["draft", "published", "live", "completed", "cancelled"],
      default: "draft",
    },
    isFeatured: { type: Boolean, default: false },
    bannerImage: { type: String },
    galleryImages: [String],
    organizer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    maxAttendees: { type: Number },
    registrationDeadline: Date,
    tags: [String],
    ticketClasses: [
      {
        name: String,
        description: String,
        price: Number,
        quantity: Number,
        sold: { type: Number, default: 0 },
        benefits: [String],
      },
    ],
    metadata: mongoose.Schema.Types.Mixed,
    totalViews: { type: Number, default: 0 },
    totalRegistrations: { type: Number, default: 0 },
  },
  { timestamps: true }
);

eventSchema.index({ slug: 1 });
eventSchema.index({ startDate: 1, endDate: 1 });
eventSchema.index({ status: 1, isFeatured: 1 });

export default mongoose.model("Event", eventSchema);
