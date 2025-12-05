const Joi = require('joi');

const checkoutBook = {
    body: Joi.object().keys({
        bookId: Joi.string().required().regex(/^[0-9a-fA-F]{24}$/),
        memberId: Joi.string().required().regex(/^[0-9a-fA-F]{24}$/),
        dueDate: Joi.date(),
    }),
};

const returnBook = {
    body: Joi.object().keys({
        loanId: Joi.string().required().regex(/^[0-9a-fA-F]{24}$/),
    }),
};

const renewLoan = {
    body: Joi.object().keys({
        loanId: Joi.string().required().regex(/^[0-9a-fA-F]{24}$/),
    }),
};

const getLoans = {
    query: Joi.object().keys({
        status: Joi.string(),
        member: Joi.string().regex(/^[0-9a-fA-F]{24}$/),
        book: Joi.string().regex(/^[0-9a-fA-F]{24}$/),
        sortBy: Joi.string(),
        limit: Joi.number().integer(),
        page: Joi.number().integer(),
    }),
};

module.exports = {
    checkoutBook,
    returnBook,
    renewLoan,
    getLoans,
};
