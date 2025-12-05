const jwt = require('jsonwebtoken');
const config = require('../config/config');
const ApiError = require('../utils/ApiError');
const User = require('../models/User');

const auth = (...requiredRoles) => async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            throw new ApiError(401, 'Please authenticate');
        }

        const token = authHeader.split(' ')[1];
        const payload = jwt.verify(token, config.jwt.secret);

        const user = await User.findById(payload.sub);
        if (!user || user.disabled) {
            throw new ApiError(401, 'Please authenticate');
        }

        req.user = user;

        if (requiredRoles.length && !requiredRoles.includes(user.role)) {
            throw new ApiError(403, 'Forbidden');
        }

        next();
    } catch (error) {
        next(new ApiError(401, 'Please authenticate'));
    }
};

module.exports = auth;
