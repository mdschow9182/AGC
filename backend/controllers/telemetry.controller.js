import telemetrySimulation from '../services/telemetry.service.js';

export const telemetryController = {
  // Get current telemetry data
  getCurrentTelemetry: async (req, res) => {
    try {
      const telemetry = telemetrySimulation.getTelemetryData();
      res.json({
        success: true,
        timestamp: telemetry.timestamp,
        data: telemetry
      });
    } catch (error) {
      console.error('Error getting telemetry:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to get telemetry data'
      });
    }
  },

  // Get sensor history for charts
  getSensorHistory: async (req, res) => {
    try {
      const { sensor } = req.params;
      const { points = 20 } = req.query;
      
      const history = telemetrySimulation.getSensorHistory(sensor, parseInt(points));
      
      res.json({
        success: true,
        sensor,
        count: history.length,
        data: history
      });
    } catch (error) {
      console.error('Error getting sensor history:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to get sensor history'
      });
    }
  },

  // Get all sensors history
  getAllSensorsHistory: async (req, res) => {
    try {
      const { points = 20 } = req.query;
      
      const sensors = ['temperature', 'humidity', 'pressure', 'methane', 'co2', 'h2s', 'gasFlow', 'voltage', 'current'];
      const history = {};
      
      sensors.forEach(sensor => {
        history[sensor] = telemetrySimulation.getSensorHistory(sensor, parseInt(points));
      });
      
      res.json({
        success: true,
        count: sensors.length,
        data: history
      });
    } catch (error) {
      console.error('Error getting all sensors history:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to get sensors history'
      });
    }
  },

  // Get equipment health data
  getEquipmentHealth: async (req, res) => {
    try {
      const telemetry = telemetrySimulation.getTelemetryData();
      
      const equipmentArray = Object.keys(telemetry.equipment).map(key => ({
        id: key,
        name: key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1'),
        ...telemetry.equipment[key]
      }));
      
      res.json({
        success: true,
        count: equipmentArray.length,
        data: equipmentArray
      });
    } catch (error) {
      console.error('Error getting equipment health:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to get equipment health'
      });
    }
  },

  // Get plant status
  getPlantStatus: async (req, res) => {
    try {
      const telemetry = telemetrySimulation.getTelemetryData();
      
      res.json({
        success: true,
        data: telemetry.plant
      });
    } catch (error) {
      console.error('Error getting plant status:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to get plant status'
      });
    }
  },

  // Get generated alerts
  getAlerts: async (req, res) => {
    try {
      const alerts = telemetrySimulation.generateAlerts();
      
      res.json({
        success: true,
        count: alerts.length,
        data: alerts
      });
    } catch (error) {
      console.error('Error getting alerts:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to get alerts'
      });
    }
  },

  // Get sensor thresholds
  getThresholds: async (req, res) => {
    try {
      res.json({
        success: true,
        data: telemetrySimulation.thresholds
      });
    } catch (error) {
      console.error('Error getting thresholds:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to get thresholds'
      });
    }
  },

  // Get KPI data for dashboard
  getKPIs: async (req, res) => {
    try {
      const telemetry = telemetrySimulation.getTelemetryData();
      
      const kpis = {
        production: {
          current: telemetry.plant.productionToday,
          target: telemetry.plant.productionTarget,
          unit: 'tons/day',
          efficiency: telemetry.sensors.efficiency.value
        },
        energy: {
          generation: telemetry.sensors.generatorOutput.value,
          consumption: telemetry.sensors.powerConsumption.value,
          unit: 'MWh'
        },
        equipment: {
          total: Object.keys(telemetry.equipment).length,
          healthy: Object.values(telemetry.equipment).filter(eq => eq.health >= 90).length,
          warning: Object.values(telemetry.equipment).filter(eq => eq.health >= 80 && eq.health < 90).length,
          critical: Object.values(telemetry.equipment).filter(eq => eq.health < 80).length
        },
        alerts: {
          critical: telemetrySimulation.generateAlerts().filter(a => a.severity === 'Critical').length,
          warning: telemetrySimulation.generateAlerts().filter(a => a.severity === 'Warning').length,
          total: telemetrySimulation.generateAlerts().length
        },
        plant: {
          uptime: telemetry.plant.uptime,
          status: telemetry.plant.status,
          efficiency: telemetry.sensors.efficiency.value
        }
      };
      
      res.json({
        success: true,
        data: kpis
      });
    } catch (error) {
      console.error('Error getting KPIs:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to get KPIs'
      });
    }
  }
};