import mongoose from "mongoose";

const alertSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      required: true,
      unique: true
    },
    title: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    severity: {
      type: String,
      enum: ["Critical", "Warning", "Information"],
      required: true
    },
    level: {
      type: String,
      enum: ["High", "Medium", "Low"],
      required: true
    },
    status: {
      type: String,
      enum: ["Open", "Acknowledged", "Resolved"],
      default: "Open"
    },
    type: {
      type: String,
      enum: ["Gas", "Mechanical", "Electrical", "Maintenance"],
      required: true
    },
    timestamp: {
      type: Date,
      default: Date.now
    },
    sensor: {
      type: String
    },
    equipment: {
      type: String
    },
    value: {
      type: mongoose.Schema.Types.Mixed
    },
    unit: {
      type: String
    },
    acknowledgedAt: {
      type: Date
    },
    acknowledgedBy: {
      type: String
    },
    resolvedAt: {
      type: Date
    },
    resolvedBy: {
      type: String
    },
    notes: {
      type: String
    }
  },
  {
    timestamps: true
  }
);

// Index for faster queries
alertSchema.index({ severity: 1, status: 1, timestamp: -1 });
alertSchema.index({ equipment: 1, timestamp: -1 });
alertSchema.index({ sensor: 1, timestamp: -1 });

export default mongoose.model("Alert", alertSchema);