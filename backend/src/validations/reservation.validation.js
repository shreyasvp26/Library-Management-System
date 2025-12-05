const Joi = require('joi');

const createReservation = {
    body: Joi.object().keys({
        bookId: Joi.string().required().regex(/^[0-9a-fA-F]{24}$/),
        memberId: Joi.string().required().regex(/^[0-9a-fA-F]{24}$/),
    }),
};

const getReservations = {
    query: Joi.object().keys({
        book: Joi.string().regex(/^[0-9a-fA-F]{24}$/),
        member: Joi.string().regex(/^[0-9a-fA-F]{24}$/),
        notified: Joi.boolean(),
        sortBy: Joi.string(),
        limit: Joi.number().integer(),
        page: Joi.number().integer(),
    }),
};

const deleteReservation = {
    params: Joi.object().keys({
        reservationId: Joi.string().required().regex(/^[0-9a-fA-F]{24}$/),
    }),
};

module.exports = {
    createReservation,
    getReservations,
    deleteReservation,
};
