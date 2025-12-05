const catchAsync = require('../utils/catchAsync');
const { settingService } = require('../services');

const getSettings = catchAsync(async (req, res) => {
    const settings = await settingService.getSettings();
    res.send(settings);
});

const updateSettings = catchAsync(async (req, res) => {
    const settings = await settingService.updateSettings(req.body);
    res.send(settings);
});

module.exports = {
    getSettings,
    updateSettings,
};
