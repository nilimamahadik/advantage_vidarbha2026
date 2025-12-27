import mongoose from "mongoose";

const roleSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Role name is required"],
      unique: true,
      trim: true,
    },
    displayName: {
      type: String,
      trim: true,
    },
    systemRole: {
      type: String,
      enum: [
        "super_admin",
        "organizer",
        "exhibitor",
        "visitor",
        "sponsor",
        "speaker",
        "vendor",
      ],
      required: true,
    },
    description: {
      type: String,
      required: [true, "Role description is required"],
      trim: true,
    },
    permissions: [
      {
        type: String,
      },
    ],
    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active",
    },
    color: {
      type: String,
      default: "blue",
    },
  },
  {
    timestamps: true,
  }
);

// Virtual for createdDate to match frontend expectations
roleSchema.virtual("createdDate").get(function () {
  return this.createdAt;
});

// Virtual for userCount (will be populated separately)
roleSchema.virtual("userCount", {
  ref: "User",
  localField: "_id",
  foreignField: "role",
  count: true,
});

roleSchema.set("toJSON", { virtuals: true });
roleSchema.set("toObject", { virtuals: true });

const Role = mongoose.model("Role", roleSchema);

export default Role;
