const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = mongoose.Schema(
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
        passwordHash: {
            type: String,
            required: true,
            private: true, // used by toJSON plugin if we had one, but we'll handle manually
        },
        role: {
            type: String,
            enum: ['admin', 'librarian', 'assistant'],
            default: 'librarian',
        },
        disabled: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
);

userSchema.statics.isEmailTaken = async function (email, excludeUserId) {
    const user = await this.findOne({ email, _id: { $ne: excludeUserId } });
    return !!user;
};

userSchema.methods.isPasswordMatch = async function (password) {
    const user = this;
    return bcrypt.compare(password, user.passwordHash);
};

userSchema.pre('save', async function (next) {
    const user = this;
    if (user.isModified('passwordHash')) {
        user.passwordHash = await bcrypt.hash(user.passwordHash, 8);
    }
    next();
});

const User = mongoose.model('User', userSchema);

module.exports = User;
