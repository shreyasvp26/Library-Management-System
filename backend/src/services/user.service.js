const httpStatus = require('http-status');
const User = require('../models/User');
const ApiError = require('../utils/ApiError');

const createUser = async (userBody) => {
    if (await User.isEmailTaken(userBody.email)) {
        throw new ApiError(400, 'Email already taken');
    }
    return User.create(userBody);
};

const getUserByEmail = async (email) => {
    return User.findOne({ email });
};

const getUserById = async (id) => {
    return User.findById(id);
};

const queryUsers = async (filter, options) => {
    // Basic pagination implementation
    const { limit = 10, page = 1, sortBy } = options;
    const skip = (page - 1) * limit;

    // Build sort object
    let sort = {};
    if (sortBy) {
        const parts = sortBy.split(':');
        sort[parts[0]] = parts[1] === 'desc' ? -1 : 1;
    } else {
        sort = { createdAt: -1 };
    }

    const users = await User.find(filter).sort(sort).skip(skip).limit(limit);
    const totalResults = await User.countDocuments(filter);
    const totalPages = Math.ceil(totalResults / limit);

    return {
        results: users,
        page,
        limit,
        totalPages,
        totalResults,
    };
};

const updateUserById = async (userId, updateBody) => {
    const user = await getUserById(userId);
    if (!user) {
        throw new ApiError(httpStatus.NOT_FOUND, 'User not found');
    }
    if (updateBody.email && (await User.isEmailTaken(updateBody.email, userId))) {
        throw new ApiError(httpStatus.BAD_REQUEST, 'Email already taken');
    }
    Object.assign(user, updateBody);
    await user.save();
    return user;
};

const deleteUserById = async (userId) => {
    const user = await getUserById(userId);
    if (!user) {
        throw new ApiError(httpStatus.NOT_FOUND, 'User not found');
    }
    // Instead of hard delete, we can disable
    // await user.remove();
    user.disabled = true;
    await user.save();
    return user;
};

module.exports = {
    createUser,
    getUserByEmail,
    getUserById,
    queryUsers,
    updateUserById,
    deleteUserById,
};
