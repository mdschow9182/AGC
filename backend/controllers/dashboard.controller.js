import { getPlants, getSensors, getAlerts } from '../services/dashboard.service.js';

const buildCollectionResponse = (data, resource) => ({
  success: true,
  resource,
  count: Array.isArray(data) ? data.length : 0,
  data,
});

export const dashboardController = {
  health: (req, res) => {
    res.json({
      success: true,
      status: 'ok',
      service: 'AGC backend',
      port: 4000,
      timestamp: new Date().toISOString(),
    });
  },

  listPlants: async (req, res, next) => {
    try {
      const data = await getPlants();
      res.json(buildCollectionResponse(data, 'plants'));
    } catch (error) {
      next(error);
    }
  },

  listSensors: async (req, res, next) => {
    try {
      const data = await getSensors();
      res.json(buildCollectionResponse(data, 'sensors'));
    } catch (error) {
      next(error);
    }
  },

  listAlerts: async (req, res, next) => {
    try {
      const data = await getAlerts();
      res.json(buildCollectionResponse(data, 'alerts'));
    } catch (error) {
      next(error);
    }
  },
};
