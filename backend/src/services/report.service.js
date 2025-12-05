const Loan = require('../models/Loan');
const Book = require('../models/Book');

const getCirculationStats = async (from, to) => {
    const match = {};
    if (from || to) {
        match.issuedAt = {};
        if (from) match.issuedAt.$gte = new Date(from);
        if (to) match.issuedAt.$lte = new Date(to);
    }

    const stats = await Loan.aggregate([
        { $match: match },
        {
            $group: {
                _id: { $month: '$issuedAt' },
                count: { $sum: 1 },
            },
        },
        { $sort: { _id: 1 } },
    ]);

    return stats;
};

const getMostBorrowedBooks = async (limit = 10) => {
    const stats = await Loan.aggregate([
        {
            $group: {
                _id: '$book',
                count: { $sum: 1 },
            },
        },
        { $sort: { count: -1 } },
        { $limit: parseInt(limit, 10) },
        {
            $lookup: {
                from: 'books',
                localField: '_id',
                foreignField: '_id',
                as: 'book',
            },
        },
        { $unwind: '$book' },
        {
            $project: {
                _id: 1,
                count: 1,
                title: '$book.title',
                authors: '$book.authors',
            },
        },
    ]);

    return stats;
};

const getOverdueLoans = async () => {
    const now = new Date();
    const loans = await Loan.find({
        status: 'issued',
        dueDate: { $lt: now },
    })
        .populate('book', 'title')
        .populate('member', 'name email');

    return loans;
};

module.exports = {
    getCirculationStats,
    getMostBorrowedBooks,
    getOverdueLoans,
};
