const express = require('express');
const auth = require('../middlewares/auth');
const validate = require('../middlewares/validate');
const settingValidation = require('../validations/setting.validation');
const settingController = require('../controllers/setting.controller');

const router = express.Router();

router
    .route('/')
    .get(auth('admin', 'librarian'), settingController.getSettings)
    .put(auth('admin'), validate(settingValidation.updateSettings), settingController.updateSettings);

module.exports = router;
