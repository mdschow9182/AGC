import mongoose from "mongoose";

const equipmentSchema = new mongoose.Schema(
  {
    name: String,
    status: String,

    temperature: Number,
    voltage: Number,
    current: Number,
    power: Number,

    runtime: String,
    health: Number,

    lastUpdated: String,
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Equipment", equipmentSchema);