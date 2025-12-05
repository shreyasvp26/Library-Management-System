const httpStatus = require('http-status');
const tokenService = require('./token.service');
const userService = require('./user.service');
const User = require('../models/User');
const ApiError = require('../utils/ApiError');

const loginUserWithEmailAndPassword = async (email, password) => {
    const user = await userService.getUserByEmail(email);
    if (!user || !(await user.isPasswordMatch(password))) {
        throw new ApiError(401, 'Incorrect email or password');
    }
    return user;
};

const logout = async (refreshToken) => {
    // If we were storing refresh tokens in DB, we would delete it here
    // const refreshTokenDoc = await Token.findOne({ token: refreshToken, type: 'refresh', blacklisted: false });
    // if (!refreshTokenDoc) {
    //   throw new ApiError(httpStatus.NOT_FOUND, 'Not found');
    // }
    // await refreshTokenDoc.remove();
};

const refreshAuth = async (refreshToken) => {
    try {
        const payload = await tokenService.verifyToken(refreshToken, 'refresh');
        const user = await userService.getUserById(payload.sub);
        if (!user) {
            throw new Error();
        }
        // await refreshTokenDoc.remove(); // If using DB
        return tokenService.generateAuthTokens(user);
    } catch (error) {
        throw new ApiError(401, 'Please authenticate');
    }
};

const register = async (userBody) => {
    const user = await User.create(userBody);
    return user;
};

module.exports = {
    loginUserWithEmailAndPassword,
    logout,
    refreshAuth,
    register,
};
