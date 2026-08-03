import { Router } from 'express';

const router = Router();

const sampleReports = {
  daily: [
    { date: '2026-07-25', production: 3.4, efficiency: 94.2, energy: 18.2 },
  ],
  weekly: [
    { week: 'W29', production: 22.1, efficiency: 93.8, energy: 118.6 },
  ],
  monthly: [
    { month: 'Jul', production: 92.6, efficiency: 95.1, energy: 492.4 },
  ],
};

router.get('/daily', (req, res) => {
  res.json(sampleReports.daily);
});

router.get('/weekly', (req, res) => {
  res.json(sampleReports.weekly);
});

router.get('/monthly', (req, res) => {
  res.json(sampleReports.monthly);
});

export default router;
