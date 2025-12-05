const Settings = require('../models/Settings');

const getSettings = async () => {
    let settings = await Settings.findOne();
    if (!settings) {
        settings = await Settings.create({});
    }
    return settings;
};

const updateSettings = async (updateBody) => {
    let settings = await Settings.findOne();
    if (!settings) {
        settings = await Settings.create(updateBody);
    } else {
        Object.assign(settings, updateBody);
        await settings.save();
    }
    return settings;
};

module.exports = {
    getSettings,
    updateSettings,
};
