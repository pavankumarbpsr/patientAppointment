const express = require('express');
const asyncHandler = require('../middlewares/asyncHandler');
const queries = require('../queries/doctorQ');
const doctorServiceFactory = require('../services/doctorS');
const controllerFactory = require('../controllers/doctorC');

const router = express.Router();

const service = doctorServiceFactory(queries);
const controller = controllerFactory(service);

router.post('/', asyncHandler(controller.createDoctor));
router.get('/', asyncHandler(controller.listDoctors));
router.get('/:id', asyncHandler(controller.getDoctor));
router.put('/:id', asyncHandler(controller.updateDoctor));
router.delete('/:id', asyncHandler(controller.deleteDoctor));

module.exports = router;
