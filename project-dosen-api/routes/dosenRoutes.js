const express = require('express');
const router = express.Router();
const dosenController = require('../controllers/dosenController');

router.get('/', dosenController.getAllDosen);
router.get('/:nidn', dosenController.getDosenById);
router.post('/', dosenController.createDosen);
router.put('/:nidn', dosenController.updateDosen);
router.delete('/:nidn', dosenController.deleteDosen);

module.exports = router;
