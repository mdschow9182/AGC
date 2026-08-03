import express from "express";
import SensorData from "../models/SensorData.js";

const router = express.Router();

/*
--------------------------------------------------
POST: Receive Sensor Data from ESP32
URL: /api/sensor
--------------------------------------------------
*/
router.post("/sensor", async (req, res) => {
  try {
    const { temperature, humidity, fanStatus } = req.body;

    console.log("===== Sensor Data Received =====");
    console.log("Temperature:", temperature);
    console.log("Humidity:", humidity);
    console.log("Fan Status:", fanStatus);
    console.log("Time:", new Date().toISOString());

    // Save to MongoDB
    const sensorData = new SensorData({
      temperature,
      humidity,
      fanStatus,
    });

    await sensorData.save();

    console.log("✅ Sensor data saved to MongoDB");

    res.status(200).json({
      success: true,
      message: "Sensor data received and saved successfully",
      data: sensorData,
    });
  } catch (error) {
    console.error("❌ Error saving sensor data:", error);

    res.status(500).json({
      success: false,
      message: "Failed to save sensor data",
    });
  }
});

/*
--------------------------------------------------
GET: Fetch Latest Sensor Data
URL: /api/sensor
--------------------------------------------------
*/
router.get("/sensor", async (req, res) => {
  try {
    const sensorData = await SensorData.find()
      .sort({ timestamp: -1 })
      .limit(100);

    res.status(200).json({
      success: true,
      count: sensorData.length,
      data: sensorData,
    });
  } catch (error) {
    console.error("❌ Error fetching sensor data:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch sensor data",
    });
  }
});

export default router;