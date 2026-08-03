import telemetrySimulation from './telemetry.service.js';

export const getPlants = async () => {
  const telemetry = telemetrySimulation.getTelemetryData();
  return [
    { 
      id: 'plant-001', 
      name: 'BioCNG Plant A', 
      status: telemetry.plant.status, 
      efficiency: telemetry.sensors.efficiency.value, 
      production: telemetry.plant.productionToday 
    },
    { 
      id: 'plant-002', 
      name: 'BioCNG Plant B', 
      status: 'maintenance', 
      efficiency: 88.1, 
      production: 2.7 
    },
  ];
};

export const getSensors = async () => {
  const telemetry = telemetrySimulation.getTelemetryData();
  return Object.keys(telemetry.sensors).map(key => ({
    id: key,
    name: key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1'),
    value: telemetry.sensors[key].value,
    unit: telemetry.sensors[key].unit,
    status: telemetry.sensors[key].status
  }));
};

export const getAlerts = async () => {
  return telemetrySimulation.generateAlerts();
};
