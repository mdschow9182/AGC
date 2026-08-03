import Alert from "../models/alert.model.js";
import telemetrySimulation from "../services/telemetry.service.js";

export const alertController = {
  // Get all alerts with filtering
  getAlerts: async (req, res) => {
    try {
      const {
        severity,
        status,
        type,
        equipment,
        sensor,
        limit = 50,
        offset = 0
      } = req.query;

      const filter = {};
      if (severity) filter.severity = severity;
      if (status) filter.status = status;
      if (type) filter.type = type;
      if (equipment) filter.equipment = equipment;
      if (sensor) filter.sensor = sensor;

      const alerts = await Alert.find(filter)
        .sort({ timestamp: -1 })
        .limit(parseInt(limit))
        .skip(parseInt(offset));

      const total = await Alert.countDocuments(filter);

      res.json({
        success: true,
        count: alerts.length,
        total,
        data: alerts
      });
    } catch (error) {
      console.error("Error fetching alerts:", error);
      res.status(500).json({
        success: false,
        error: "Failed to fetch alerts"
      });
    }
  },

  // Get single alert by ID
  getAlertById: async (req, res) => {
    try {
      const { id } = req.params;
      const alert = await Alert.findOne({ id });

      if (!alert) {
        return res.status(404).json({
          success: false,
          error: "Alert not found"
        });
      }

      res.json({
        success: true,
        data: alert
      });
    } catch (error) {
      console.error("Error fetching alert:", error);
      res.status(500).json({
        success: false,
        error: "Failed to fetch alert"
      });
    }
  },

  // Create new alert
  createAlert: async (req, res) => {
    try {
      const alertData = req.body;
      
      // Generate ID if not provided
      if (!alertData.id) {
        alertData.id = `AL-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      }

      const alert = new Alert(alertData);
      await alert.save();

      res.status(201).json({
        success: true,
        message: "Alert created successfully",
        data: alert
      });
    } catch (error) {
      console.error("Error creating alert:", error);
      res.status(500).json({
        success: false,
        error: "Failed to create alert"
      });
    }
  },

  // Acknowledge alert
  acknowledgeAlert: async (req, res) => {
    try {
      const { id } = req.params;
      const { acknowledgedBy, notes } = req.body;

      const alert = await Alert.findOneAndUpdate(
        { id },
        {
          status: "Acknowledged",
          acknowledgedAt: new Date(),
          acknowledgedBy,
          notes
        },
        { new: true }
      );

      if (!alert) {
        return res.status(404).json({
          success: false,
          error: "Alert not found"
        });
      }

      res.json({
        success: true,
        message: "Alert acknowledged successfully",
        data: alert
      });
    } catch (error) {
      console.error("Error acknowledging alert:", error);
      res.status(500).json({
        success: false,
        error: "Failed to acknowledge alert"
      });
    }
  },

  // Resolve alert
  resolveAlert: async (req, res) => {
    try {
      const { id } = req.params;
      const { resolvedBy, notes } = req.body;

      const alert = await Alert.findOneAndUpdate(
        { id },
        {
          status: "Resolved",
          resolvedAt: new Date(),
          resolvedBy,
          notes
        },
        { new: true }
      );

      if (!alert) {
        return res.status(404).json({
          success: false,
          error: "Alert not found"
        });
      }

      res.json({
        success: true,
        message: "Alert resolved successfully",
        data: alert
      });
    } catch (error) {
      console.error("Error resolving alert:", error);
      res.status(500).json({
        success: false,
        error: "Failed to resolve alert"
      });
    }
  },

  // Update alert
  updateAlert: async (req, res) => {
    try {
      const { id } = req.params;
      const updateData = req.body;

      const alert = await Alert.findOneAndUpdate(
        { id },
        updateData,
        { new: true }
      );

      if (!alert) {
        return res.status(404).json({
          success: false,
          error: "Alert not found"
        });
      }

      res.json({
        success: true,
        message: "Alert updated successfully",
        data: alert
      });
    } catch (error) {
      console.error("Error updating alert:", error);
      res.status(500).json({
        success: false,
        error: "Failed to update alert"
      });
    }
  },

  // Delete alert
  deleteAlert: async (req, res) => {
    try {
      const { id } = req.params;

      const alert = await Alert.findOneAndDelete({ id });

      if (!alert) {
        return res.status(404).json({
          success: false,
          error: "Alert not found"
        });
      }

      res.json({
        success: true,
        message: "Alert deleted successfully"
      });
    } catch (error) {
      console.error("Error deleting alert:", error);
      res.status(500).json({
        success: false,
        error: "Failed to delete alert"
      });
    }
  },

  // Get alert statistics
  getAlertStats: async (req, res) => {
    try {
      const stats = await Alert.aggregate([
        {
          $group: {
            _id: null,
            total: { $sum: 1 },
            critical: {
              $sum: { $cond: [{ $eq: ["$severity", "Critical"] }, 1, 0] }
            },
            warning: {
              $sum: { $cond: [{ $eq: ["$severity", "Warning"] }, 1, 0] }
            },
            information: {
              $sum: { $cond: [{ $eq: ["$severity", "Information"] }, 1, 0] }
            },
            open: {
              $sum: { $cond: [{ $eq: ["$status", "Open"] }, 1, 0] }
            },
            acknowledged: {
              $sum: { $cond: [{ $eq: ["$status", "Acknowledged"] }, 1, 0] }
            },
            resolved: {
              $sum: { $cond: [{ $eq: ["$status", "Resolved"] }, 1, 0] }
            }
          }
        }
      ]);

      const recentAlerts = await Alert.find()
        .sort({ timestamp: -1 })
        .limit(10);

      res.json({
        success: true,
        data: stats[0] || {
          total: 0,
          critical: 0,
          warning: 0,
          information: 0,
          open: 0,
          acknowledged: 0,
          resolved: 0
        },
        recent: recentAlerts
      });
    } catch (error) {
      console.error("Error fetching alert stats:", error);
      res.status(500).json({
        success: false,
        error: "Failed to fetch alert statistics"
      });
    }
  },

  // Sync alerts from telemetry simulation
  syncAlerts: async (req, res) => {
    try {
      const simulatedAlerts = telemetrySimulation.generateAlerts();
      
      const syncedAlerts = [];
      for (const alertData of simulatedAlerts) {
        // Check if alert already exists
        const existingAlert = await Alert.findOne({ id: alertData.id });
        
        if (!existingAlert) {
          const alert = new Alert(alertData);
          await alert.save();
          syncedAlerts.push(alert);
        }
      }

      res.json({
        success: true,
        message: `Synced ${syncedAlerts.length} new alerts`,
        data: syncedAlerts
      });
    } catch (error) {
      console.error("Error syncing alerts:", error);
      res.status(500).json({
        success: false,
        error: "Failed to sync alerts"
      });
    }
  }
};