const mongoose = require('mongoose');

const settingsSchema = mongoose.Schema(
    {
        loanPeriodDays: {
            type: Number,
            required: true,
            default: 14,
        },
        finePerDay: {
            type: Number,
            required: true,
            default: 1,
        },
        maxRenewals: {
            type: Number,
            required: true,
            default: 3,
        },
    },
    {
        timestamps: true,
    }
);

const Settings = mongoose.model('Settings', settingsSchema);

module.exports = Settings;
