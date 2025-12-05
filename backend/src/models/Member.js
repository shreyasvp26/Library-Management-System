const mongoose = require('mongoose');

const memberSchema = mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            lowercase: true,
            index: true,
        },
        role: {
            type: String,
            enum: ['Student', 'Faculty', 'Staff', 'Alumni', 'Guest'],
            default: 'Student',
        },
        joinDate: {
            type: Date,
            default: Date.now,
        },
        status: {
            type: String,
            enum: ['active', 'suspended'],
            default: 'active',
        },
        notes: {
            type: String,
            trim: true,
        },
    },
    {
        timestamps: true,
    }
);

const Member = mongoose.model('Member', memberSchema);

module.exports = Member;
