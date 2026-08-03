import mongoose from "mongoose";

const sensorDataSchema = new mongoose.Schema(
  {
    temperature: {
      type: Number,
      required: true,
    },

    humidity: {
      type: Number,
      required: true,
    },

    fanStatus: {
      type: String,
      required: true,
      enum: ["ON", "OFF"],
    },

    timestamp: {
      type: Date,
      default: Date.now,
    },
  },
  {
    versionKey: false,
  }
);

export default mongoose.model("SensorData", sensorDataSchema);