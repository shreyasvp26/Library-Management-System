const Joi = require('joi');

const createMember = {
    body: Joi.object().keys({
        name: Joi.string().required(),
        email: Joi.string().required().email(),
        role: Joi.string().valid('Student', 'Faculty', 'Staff', 'Alumni', 'Guest').required(),
        joinDate: Joi.date(),
        status: Joi.string().valid('active', 'suspended'),
        notes: Joi.string().allow(''),
    }),
};

const getMembers = {
    query: Joi.object().keys({
        role: Joi.string(),
        status: Joi.string(),
        sortBy: Joi.string(),
        limit: Joi.number().integer(),
        page: Joi.number().integer(),
        search: Joi.string(),
    }),
};

const getMember = {
    params: Joi.object().keys({
        memberId: Joi.string().required().regex(/^[0-9a-fA-F]{24}$/),
    }),
};

const updateMember = {
    params: Joi.object().keys({
        memberId: Joi.string().required().regex(/^[0-9a-fA-F]{24}$/),
    }),
    body: Joi.object()
        .keys({
            name: Joi.string(),
            email: Joi.string().email(),
            role: Joi.string().valid('Student', 'Faculty', 'Staff', 'Alumni', 'Guest'),
            joinDate: Joi.date(),
            status: Joi.string().valid('active', 'suspended'),
            notes: Joi.string().allow(''),
        })
        .min(1),
};

const deleteMember = {
    params: Joi.object().keys({
        memberId: Joi.string().required().regex(/^[0-9a-fA-F]{24}$/),
    }),
};

module.exports = {
    createMember,
    getMembers,
    getMember,
    updateMember,
    deleteMember,
};
