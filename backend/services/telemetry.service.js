// Industrial Telemetry Simulation Service
// Generates realistic biogas plant sensor data with proper industrial behavior

class TelemetrySimulation {
  constructor() {
    // Base values for sensors (realistic industrial ranges)
    this.baseValues = {
      temperature: 38.5,      // °C - Digester temperature
      pressure: 1.12,         // bar - Gas pressure
      humidity: 72,           // % - Humidity
      methane: 62.8,         // % - Methane concentration
      co2: 34.1,             // % - CO2 concentration
      h2s: 8,                // ppm - H2S concentration
      gasFlow: 128,           // m³/h - Gas flow rate
      voltage: 231,          // V - Voltage
      current: 4.1,          // A - Current
      battery: 82,           // % - Battery level
      signal: -54,           // dBm - Signal strength
      digesterLevel: 78,      // % - Digester fill level
      feedstockWeight: 1720,  // kg - Feedstock weight
      generatorOutput: 18.4,  // MWh - Generator output
      powerConsumption: 812,  // kWh - Power consumption
      efficiency: 94.6       // % - Overall efficiency
    };

    // Target values for simulation
    this.targetValues = { ...this.baseValues };

    // Current rates of change
    this.ratesOfChange = {
      temperature: 0,
      pressure: 0,
      humidity: 0,
      methane: 0,
      co2: 0,
      h2s: 0,
      gasFlow: 0,
      voltage: 0,
      current: 0,
      battery: 0,
      signal: 0,
      digesterLevel: 0,
      feedstockWeight: 0,
      generatorOutput: 0,
      powerConsumption: 0,
      efficiency: 0
    };

    // Industrial thresholds
    this.thresholds = {
      temperature: { warning: 40, critical: 45 },
      pressure: { warning: 1.5, critical: 2.0 },
      humidity: { warning: 80, critical: 90 },
      methane: { warning: 55, critical: 50 },
      co2: { warning: 40, critical: 45 },
      h2s: { warning: 15, critical: 25 },
      gasFlow: { warning: 100, critical: 80 },
      voltage: { warning: 220, critical: 210 },
      current: { warning: 5.0, critical: 6.0 },
      battery: { warning: 30, critical: 20 },
      signal: { warning: -70, critical: -80 },
      digesterLevel: { warning: 85, critical: 95 },
      efficiency: { warning: 85, critical: 75 }
    };

    // Equipment health simulation
    this.equipmentHealth = {
      feedPump: { health: 95, temperature: 34, vibration: 2.1, runtime: 1240 },
      gasBlower: { health: 92, temperature: 42, vibration: 3.2, runtime: 890 },
      scrubber: { health: 88, temperature: 31, vibration: 1.8, runtime: 2100 },
      generator: { health: 96, temperature: 40, vibration: 2.4, runtime: 5100 },
      mixer: { health: 93, temperature: 38, vibration: 2.8, runtime: 2180 },
      waterPump: { health: 78, temperature: 29, vibration: 1.2, runtime: 920 },
      valves: { health: 91, temperature: 33, vibration: 0.8, runtime: 760 }
    };

    // Plant status
    this.plantStatus = {
      uptime: 99.4,
      status: 'online',
      lastMaintenance: '2026-07-25',
      nextMaintenance: '2026-08-18',
      productionToday: 3.42,
      productionTarget: 3.5
    };

    // Initialize with random variation
    this.initializeRandomVariation();
  }

  initializeRandomVariation() {
    // Add small random variations to base values
    Object.keys(this.baseValues).forEach(key => {
      const variation = (Math.random() - 0.5) * 0.1;
      this.baseValues[key] += variation;
      this.targetValues[key] = this.baseValues[key];
    });
  }

  // Generate realistic random walk for smooth value changes
  generateRandomWalk(currentValue, minChange, maxChange, minVal, maxVal) {
    const change = (Math.random() - 0.5) * (maxChange - minChange) + minChange;
    let newValue = currentValue + change;
    
    // Keep within bounds
    if (newValue < minVal) newValue = minVal + Math.random() * 0.1;
    if (newValue > maxVal) newValue = maxVal - Math.random() * 0.1;
    
    return newValue;
  }

  // Simulate industrial behavior patterns
  simulateIndustrialBehavior() {
    // Temperature: gradual changes with occasional spikes
    this.baseValues.temperature = this.generateRandomWalk(
      this.baseValues.temperature, -0.15, 0.18, 35, 42
    );

    // Pressure: correlated with temperature
    this.baseValues.pressure = this.generateRandomWalk(
      this.baseValues.pressure, -0.02, 0.025, 0.95, 1.35
    );

    // Humidity: daily cycle simulation
    this.baseValues.humidity = this.generateRandomWalk(
      this.baseValues.humidity, -0.3, 0.35, 65, 82
    );

    // Methane: inversely correlated with CO2
    this.baseValues.methane = this.generateRandomWalk(
      this.baseValues.methane, -0.2, 0.22, 58, 67
    );

    // CO2: inversely correlated with methane
    this.baseValues.co2 = 100 - this.baseValues.methane - this.baseValues.h2s / 100;
    this.baseValues.co2 = this.generateRandomWalk(
      this.baseValues.co2, -0.15, 0.18, 30, 38
    );

    // H2S: occasional spikes
    if (Math.random() < 0.05) {
      this.baseValues.h2s = this.generateRandomWalk(
        this.baseValues.h2s, 0.5, 2.0, 5, 20
      );
    } else {
      this.baseValues.h2s = this.generateRandomWalk(
        this.baseValues.h2s, -0.3, 0.35, 4, 15
      );
    }

    // Gas flow: production rate
    this.baseValues.gasFlow = this.generateRandomWalk(
      this.baseValues.gasFlow, -2, 2.5, 110, 145
    );

    // Voltage: small fluctuations around nominal
    this.baseValues.voltage = this.generateRandomWalk(
      this.baseValues.voltage, -0.8, 0.9, 224, 238
    );

    // Current: correlated with load
    this.baseValues.current = this.generateRandomWalk(
      this.baseValues.current, -0.15, 0.18, 3.4, 4.8
    );

    // Battery: slow discharge
    this.baseValues.battery = this.generateRandomWalk(
      this.baseValues.battery, -0.05, 0.02, 75, 100
    );

    // Signal: occasional fluctuations
    this.baseValues.signal = this.generateRandomWalk(
      this.baseValues.signal, -1.5, 1.8, -65, -45
    );

    // Digester level: gradual changes
    this.baseValues.digesterLevel = this.generateRandomWalk(
      this.baseValues.digesterLevel, -0.2, 0.25, 70, 88
    );

    // Feedstock weight: consumption pattern
    this.baseValues.feedstockWeight = this.generateRandomWalk(
      this.baseValues.feedstockWeight, -5, 3, 1500, 2000
    );

    // Generator output: correlated with gas flow
    this.baseValues.generatorOutput = (this.baseValues.gasFlow / 128) * 18.4;
    this.baseValues.generatorOutput = this.generateRandomWalk(
      this.baseValues.generatorOutput, -0.2, 0.25, 15, 22
    );

    // Power consumption: plant load
    this.baseValues.powerConsumption = this.generateRandomWalk(
      this.baseValues.powerConsumption, -5, 6, 750, 900
    );

    // Efficiency: calculated from other values
    const idealEfficiency = 96;
    const tempFactor = Math.max(0, 1 - (this.baseValues.temperature - 38) / 10);
    const methaneFactor = this.baseValues.methane / 65;
    this.baseValues.efficiency = idealEfficiency * tempFactor * methaneFactor;
    this.baseValues.efficiency = this.generateRandomWalk(
      this.baseValues.efficiency, -0.1, 0.12, 88, 97
    );

    // Update equipment health with gradual degradation
    this.updateEquipmentHealth();

    // Update plant status
    this.updatePlantStatus();
  }

  updateEquipmentHealth() {
    Object.keys(this.equipmentHealth).forEach(equipment => {
      const eq = this.equipmentHealth[equipment];
      
      // Gradual health degradation
      const degradation = Math.random() * 0.02;
      eq.health = Math.max(70, eq.health - degradation);
      
      // Temperature fluctuation
      eq.temperature = this.generateRandomWalk(
        eq.temperature, -0.2, 0.25, 28, 48
      );
      
      // Vibration fluctuation
      eq.vibration = this.generateRandomWalk(
        eq.vibration, -0.05, 0.08, 0.5, 4.5
      );
      
      // Runtime increment
      eq.runtime += Math.random() * 0.01;
    });
  }

  updatePlantStatus() {
    // Uptime fluctuation
    this.plantStatus.uptime = this.generateRandomWalk(
      this.plantStatus.uptime, -0.01, 0.01, 98, 99.9
    );

    // Production tracking
    this.plantStatus.productionToday = this.generateRandomWalk(
      this.plantStatus.productionToday, -0.02, 0.03, 3.1, 3.8
    );
  }

  // Get current sensor status
  getSensorStatus(sensor, value) {
    const threshold = this.thresholds[sensor];
    if (!threshold) return 'normal';
    
    if (value >= threshold.critical) return 'critical';
    if (value >= threshold.warning) return 'warning';
    return 'normal';
  }

  // Get complete telemetry data
  getTelemetryData() {
    this.simulateIndustrialBehavior();

    const timestamp = new Date().toISOString();

    return {
      timestamp,
      sensors: {
        temperature: {
          value: this.baseValues.temperature,
          unit: '°C',
          status: this.getSensorStatus('temperature', this.baseValues.temperature),
          threshold: this.thresholds.temperature
        },
        pressure: {
          value: this.baseValues.pressure,
          unit: 'bar',
          status: this.getSensorStatus('pressure', this.baseValues.pressure),
          threshold: this.thresholds.pressure
        },
        humidity: {
          value: this.baseValues.humidity,
          unit: '%',
          status: this.getSensorStatus('humidity', this.baseValues.humidity),
          threshold: this.thresholds.humidity
        },
        methane: {
          value: this.baseValues.methane,
          unit: '%',
          status: this.getSensorStatus('methane', this.baseValues.methane),
          threshold: this.thresholds.methane
        },
        co2: {
          value: this.baseValues.co2,
          unit: '%',
          status: this.getSensorStatus('co2', this.baseValues.co2),
          threshold: this.thresholds.co2
        },
        h2s: {
          value: this.baseValues.h2s,
          unit: 'ppm',
          status: this.getSensorStatus('h2s', this.baseValues.h2s),
          threshold: this.thresholds.h2s
        },
        gasFlow: {
          value: this.baseValues.gasFlow,
          unit: 'm³/h',
          status: this.getSensorStatus('gasFlow', this.baseValues.gasFlow),
          threshold: this.thresholds.gasFlow
        },
        voltage: {
          value: this.baseValues.voltage,
          unit: 'V',
          status: this.getSensorStatus('voltage', this.baseValues.voltage),
          threshold: this.thresholds.voltage
        },
        current: {
          value: this.baseValues.current,
          unit: 'A',
          status: this.getSensorStatus('current', this.baseValues.current),
          threshold: this.thresholds.current
        },
        battery: {
          value: this.baseValues.battery,
          unit: '%',
          status: this.getSensorStatus('battery', this.baseValues.battery),
          threshold: this.thresholds.battery
        },
        signal: {
          value: this.baseValues.signal,
          unit: 'dBm',
          status: this.getSensorStatus('signal', this.baseValues.signal),
          threshold: this.thresholds.signal
        },
        digesterLevel: {
          value: this.baseValues.digesterLevel,
          unit: '%',
          status: this.getSensorStatus('digesterLevel', this.baseValues.digesterLevel),
          threshold: this.thresholds.digesterLevel
        },
        feedstockWeight: {
          value: this.baseValues.feedstockWeight,
          unit: 'kg',
          status: 'normal'
        },
        generatorOutput: {
          value: this.baseValues.generatorOutput,
          unit: 'MWh',
          status: 'normal'
        },
        powerConsumption: {
          value: this.baseValues.powerConsumption,
          unit: 'kWh',
          status: 'normal'
        },
        efficiency: {
          value: this.baseValues.efficiency,
          unit: '%',
          status: this.getSensorStatus('efficiency', this.baseValues.efficiency),
          threshold: this.thresholds.efficiency
        }
      },
      equipment: this.equipmentHealth,
      plant: this.plantStatus
    };
  }

  // Get sensor history for charts
  getSensorHistory(sensorType, points = 20) {
    const history = [];
    const now = new Date();
    
    for (let i = points - 1; i >= 0; i--) {
      const timestamp = new Date(now.getTime() - i * 5000); // 5-second intervals
      const value = this.generateRandomWalk(
        this.baseValues[sensorType] || 50,
        -0.5, 0.5,
        this.baseValues[sensorType] * 0.9,
        this.baseValues[sensorType] * 1.1
      );
      
      history.push({
        timestamp: timestamp.toISOString(),
        value: value,
        status: this.getSensorStatus(sensorType, value)
      });
    }
    
    return history;
  }

  // Generate alerts based on current conditions
  generateAlerts() {
    const alerts = [];
    const telemetry = this.getTelemetryData();

    // Check all sensors for alert conditions
    Object.keys(telemetry.sensors).forEach(sensorKey => {
      const sensor = telemetry.sensors[sensorKey];
      if (sensor.status === 'critical') {
        alerts.push({
          id: `AL-${Date.now()}-${sensorKey}`,
          title: `Critical ${sensorKey} level`,
          description: `${sensorKey.charAt(0).toUpperCase() + sensorKey.slice(1)} is at critical level: ${sensor.value.toFixed(2)} ${sensor.unit}`,
          severity: 'Critical',
          level: 'High',
          status: 'Open',
          type: this.getAlertType(sensorKey),
          timestamp: new Date().toISOString(),
          sensor: sensorKey,
          equipment: this.getEquipmentForSensor(sensorKey),
          value: sensor.value,
          unit: sensor.unit
        });
      } else if (sensor.status === 'warning') {
        alerts.push({
          id: `AL-${Date.now()}-${sensorKey}`,
          title: `Warning ${sensorKey} level`,
          description: `${sensorKey.charAt(0).toUpperCase() + sensorKey.slice(1)} is above warning threshold: ${sensor.value.toFixed(2)} ${sensor.unit}`,
          severity: 'Warning',
          level: 'Medium',
          status: 'Open',
          type: this.getAlertType(sensorKey),
          timestamp: new Date().toISOString(),
          sensor: sensorKey,
          equipment: this.getEquipmentForSensor(sensorKey),
          value: sensor.value,
          unit: sensor.unit
        });
      }
    });

    // Check equipment health
    Object.keys(telemetry.equipment).forEach(eqKey => {
      const eq = telemetry.equipment[eqKey];
      if (eq.health < 80) {
        alerts.push({
          id: `AL-${Date.now()}-${eqKey}`,
          title: `${eqKey.charAt(0).toUpperCase() + eqKey.slice(1)} health degraded`,
          description: `${eqKey.charAt(0).toUpperCase() + eqKey.slice(1)} health is at ${eq.health.toFixed(1)}%`,
          severity: eq.health < 75 ? 'Critical' : 'Warning',
          level: eq.health < 75 ? 'High' : 'Medium',
          status: 'Open',
          type: 'Mechanical',
          timestamp: new Date().toISOString(),
          sensor: eqKey,
          equipment: eqKey,
          value: eq.health,
          unit: '%'
        });
      }
    });

    return alerts;
  }

  getAlertType(sensorKey) {
    const typeMap = {
      temperature: 'Gas',
      pressure: 'Gas',
      methane: 'Gas',
      co2: 'Gas',
      h2s: 'Gas',
      gasFlow: 'Gas',
      voltage: 'Electrical',
      current: 'Electrical',
      battery: 'Electrical',
      signal: 'Electrical',
      humidity: 'Mechanical',
      digesterLevel: 'Mechanical',
      feedstockWeight: 'Mechanical',
      generatorOutput: 'Electrical',
      powerConsumption: 'Electrical',
      efficiency: 'Mechanical'
    };
    return typeMap[sensorKey] || 'Information';
  }

  getEquipmentForSensor(sensorKey) {
    const equipmentMap = {
      temperature: 'Digester #1',
      pressure: 'Gas Collector',
      methane: 'Gas Collector',
      co2: 'Gas Collector',
      h2s: 'Scrubber Unit',
      gasFlow: 'Gas Blower',
      voltage: 'Main Panel',
      current: 'Main Panel',
      battery: 'ESP32 Controller',
      signal: 'ESP32 Controller',
      humidity: 'Digester #1',
      digesterLevel: 'Digester #1',
      feedstockWeight: 'Feed System',
      generatorOutput: 'Generator',
      powerConsumption: 'Main Panel',
      efficiency: 'Plant System'
    };
    return equipmentMap[sensorKey] || 'Unknown';
  }
}

// Export singleton instance
const telemetrySimulation = new TelemetrySimulation();
export default telemetrySimulation;