import express from "express";
import { getEquipment } from "../controllers/equipment.controller.js";

const router = express.Router();

router.get("/equipment", getEquipment);

export default router;