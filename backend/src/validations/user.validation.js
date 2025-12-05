const Joi = require('joi');

const createUser = {
    body: Joi.object().keys({
        email: Joi.string().required().email(),
        password: Joi.string().required().min(8),
        name: Joi.string().required(),
        role: Joi.string().required().valid('admin', 'librarian', 'assistant'),
    }),
};

const getUsers = {
    query: Joi.object().keys({
        name: Joi.string(),
        role: Joi.string(),
        sortBy: Joi.string(),
        limit: Joi.number().integer(),
        page: Joi.number().integer(),
    }),
};

const getUser = {
    params: Joi.object().keys({
        userId: Joi.string().required().regex(/^[0-9a-fA-F]{24}$/),
    }),
};

const updateUser = {
    params: Joi.object().keys({
        userId: Joi.string().required().regex(/^[0-9a-fA-F]{24}$/),
    }),
    body: Joi.object()
        .keys({
            email: Joi.string().email(),
            password: Joi.string().min(8),
            name: Joi.string(),
            role: Joi.string().valid('admin', 'librarian', 'assistant'),
        })
        .min(1),
};

const deleteUser = {
    params: Joi.object().keys({
        userId: Joi.string().required().regex(/^[0-9a-fA-F]{24}$/),
    }),
};

module.exports = {
    createUser,
    getUsers,
    getUser,
    updateUser,
    deleteUser,
};
