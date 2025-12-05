const Joi = require('joi');

const updateSettings = {
    body: Joi.object().keys({
        loanPeriodDays: Joi.number().integer().min(1),
        finePerDay: Joi.number().min(0),
        maxRenewals: Joi.number().integer().min(0),
    }),
};

module.exports = {
    updateSettings,
};
