const express = require('express');
const asyncHandler = require('../middlewares/asyncHandler');
const queries = require('../queries/appointmentQ');
const appointmentServiceFactory = require('../services/appointmentS');
const controllerFactory = require('../controllers/appointmentC');

const router = express.Router();

const service = appointmentServiceFactory(queries);
const controller = controllerFactory(service);

router.post('/', asyncHandler(controller.createAppointment));
router.get('/', asyncHandler(controller.listAppointments));
router.get('/:id', asyncHandler(controller.getAppointment));
router.put('/:id', asyncHandler(controller.updateAppointment));
router.delete('/:id', asyncHandler(controller.deleteAppointment));

module.exports = router;
