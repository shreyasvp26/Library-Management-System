const catchAsync = require('../utils/catchAsync');
const { reportService } = require('../services');

const getCirculationStats = catchAsync(async (req, res) => {
    const stats = await reportService.getCirculationStats(req.query.from, req.query.to);
    res.send(stats);
});

const getMostBorrowedBooks = catchAsync(async (req, res) => {
    const stats = await reportService.getMostBorrowedBooks(req.query.limit);
    res.send(stats);
});

const getOverdueLoans = catchAsync(async (req, res) => {
    const loans = await reportService.getOverdueLoans();
    res.send(loans);
});

module.exports = {
    getCirculationStats,
    getMostBorrowedBooks,
    getOverdueLoans,
};
