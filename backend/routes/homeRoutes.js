const express = require('express');
const router = express.Router();
const homeController = require('../controllers/homeController');

// Sensors
router.get('/sensors', homeController.getSensors);
router.post('/sensors', homeController.updateSensors);

// Appliances
router.get('/appliances', homeController.getAppliances);
router.post('/appliances/:device/toggle', homeController.toggleAppliance);

// Alarm
router.get('/alarm/status', homeController.getAlarmStatus);
router.post('/alarm/on', homeController.alarmOn);
router.post('/alarm/off', homeController.alarmOff);


module.exports = router;
