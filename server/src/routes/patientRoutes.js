const express = require('express');
const asyncHandler = require('../middlewares/asyncHandler');
const queries = require('../queries/patientQ');
const patientServiceFactory = require('../services/patientS');
const controllerFactory = require('../controllers/patientC');

const router = express.Router();

const service = patientServiceFactory(queries);
const controller = controllerFactory(service);

router.post('/', asyncHandler(controller.createPatient));
router.get('/', asyncHandler(controller.listPatients));
router.get('/:id', asyncHandler(controller.getPatient));
router.put('/:id', asyncHandler(controller.updatePatient));
router.delete('/:id', asyncHandler(controller.deletePatient));

module.exports = router;
