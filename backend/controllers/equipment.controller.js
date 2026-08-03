import mongoose from "mongoose";
import Equipment from "../models/equipment.model.js";

export const getEquipment = async (req, res) => {
  try {
    console.log("Database:", mongoose.connection.name);

    const collections =
      await mongoose.connection.db.listCollections().toArray();

    console.log(
      "Collections:",
      collections.map(c => c.name)
    );

    const count = await Equipment.countDocuments();
    console.log("Equipment Count:", count);

    const equipment = await Equipment.find();

    res.json({
      success: true,
      count,
      data: equipment,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};