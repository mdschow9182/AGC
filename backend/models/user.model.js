import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    unique: true,
    required: true,
  },

  phone: {
    type: String,
    default: "",
  },

  organization: {
    type: String,
    default: "",
  },

  password: {
    type: String,
    required: false, // Not required when using Supabase auth
  },

  role: {
    type: String,
    enum: ["super_admin", "plant_manager", "operator", "viewer"],
    default: "viewer",
  },

  profileImage: {
    type: String,
    default: "",
  },

  status: {
    type: String,
    enum: ["active", "inactive", "suspended"],
    default: "active",
  },

  lastLogin: {
    type: Date,
    default: null,
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },

  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

userSchema.pre("save", function (next) {
  this.updatedAt = Date.now();
  next();
});

export default mongoose.model("User", userSchema);