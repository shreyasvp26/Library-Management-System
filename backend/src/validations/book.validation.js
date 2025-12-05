const Joi = require('joi');

const createBook = {
    body: Joi.object().keys({
        title: Joi.string().required(),
        authors: Joi.array().items(Joi.string()).required(),
        isbn: Joi.string().required(),
        category: Joi.string().required(),
        description: Joi.string(),
        totalCopies: Joi.number().integer().min(1).required(),
        coverUrl: Joi.string(),
    }),
};

const getBooks = {
    query: Joi.object().keys({
        category: Joi.string(),
        available: Joi.boolean(),
        sortBy: Joi.string(),
        limit: Joi.number().integer(),
        page: Joi.number().integer(),
        search: Joi.string(),
    }),
};

const getBook = {
    params: Joi.object().keys({
        bookId: Joi.string().required().regex(/^[0-9a-fA-F]{24}$/),
    }),
};

const updateBook = {
    params: Joi.object().keys({
        bookId: Joi.string().required().regex(/^[0-9a-fA-F]{24}$/),
    }),
    body: Joi.object()
        .keys({
            title: Joi.string(),
            authors: Joi.array().items(Joi.string()),
            isbn: Joi.string(),
            category: Joi.string(),
            description: Joi.string(),
            coverUrl: Joi.string(),
            totalCopies: Joi.number().integer().min(0),
        })
        .min(1),
};

const deleteBook = {
    params: Joi.object().keys({
        bookId: Joi.string().required().regex(/^[0-9a-fA-F]{24}$/),
    }),
};

const updateStock = {
    params: Joi.object().keys({
        bookId: Joi.string().required().regex(/^[0-9a-fA-F]{24}$/),
    }),
    body: Joi.object()
        .keys({
            delta: Joi.number().integer(),
            set: Joi.number().integer().min(0),
        })
        .xor('delta', 'set'),
};

module.exports = {
    createBook,
    getBooks,
    getBook,
    updateBook,
    deleteBook,
    updateStock,
};
