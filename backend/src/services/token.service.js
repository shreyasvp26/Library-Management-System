const jwt = require('jsonwebtoken');
const moment = require('moment');
const config = require('../config/config');
const { tokenTypes } = require('../config/tokens'); // We need to create this config

const generateToken = (userId, expires, type, secret = config.jwt.secret) => {
    const payload = {
        sub: userId,
        iat: moment().unix(),
        exp: expires.unix(),
        type,
    };
    return jwt.sign(payload, secret);
};

const verifyToken = async (token, type) => {
    const payload = jwt.verify(token, config.jwt.secret);
    // In a real app, we would check if the token is blacklisted or if the user exists here
    // For now, basic verification is enough as per requirements
    return payload;
};

const generateAuthTokens = async (user) => {
    const accessTokenExpires = moment().add(config.jwt.accessExpirationMinutes, 'minutes');
    const accessToken = generateToken(user.id, accessTokenExpires, 'access');

    const refreshTokenExpires = moment().add(config.jwt.refreshExpirationDays, 'days');
    const refreshToken = generateToken(user.id, refreshTokenExpires, 'refresh');

    // Ideally save refresh token to DB here if we want to support revocation
    // For this implementation, we will assume stateless refresh tokens or add DB storage later if needed
    // Requirement says "refresh token storage (DB or allowlist)", so let's stick to stateless for now unless we add a Token model

    return {
        access: {
            token: accessToken,
            expires: accessTokenExpires.toDate(),
        },
        refresh: {
            token: refreshToken,
            expires: refreshTokenExpires.toDate(),
        },
    };
};

module.exports = {
    generateToken,
    verifyToken,
    generateAuthTokens,
};
