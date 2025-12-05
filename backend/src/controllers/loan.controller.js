const httpStatus = require('http-status');
const pick = require('../utils/pick');
const ApiError = require('../utils/ApiError');
const catchAsync = require('../utils/catchAsync');
const { loanService } = require('../services');

const checkoutBook = catchAsync(async (req, res) => {
    const loan = await loanService.checkoutBook(req.body);
    res.status(201).send(loan);
});

const returnBook = catchAsync(async (req, res) => {
    const loan = await loanService.returnBook(req.body.loanId);
    res.send(loan);
});

const renewLoan = catchAsync(async (req, res) => {
    const loan = await loanService.renewLoan(req.body.loanId);
    res.send(loan);
});

const getLoans = catchAsync(async (req, res) => {
    const filter = pick(req.query, ['status', 'member', 'book']);
    const options = pick(req.query, ['sortBy', 'limit', 'page']);
    const result = await loanService.queryLoans(filter, options);
    res.send(result);
});

module.exports = {
    checkoutBook,
    returnBook,
    renewLoan,
    getLoans,
};
