const httpStatus = require('http-status');
const mongoose = require('mongoose');
const Loan = require('../models/Loan');
const Book = require('../models/Book');
const Member = require('../models/Member');
const Reservation = require('../models/Reservation');
const Settings = require('../models/Settings');
const ApiError = require('../utils/ApiError');

const checkoutBook = async (loanBody) => {
    const session = await mongoose.startSession();
    session.startTransaction();
    try {
        const book = await Book.findById(loanBody.bookId).session(session);
        if (!book) {
            throw new ApiError(httpStatus.NOT_FOUND, 'Book not found');
        }
        if (book.availableCopies < 1) {
            throw new ApiError(httpStatus.BAD_REQUEST, 'Book is not available');
        }

        const member = await Member.findById(loanBody.memberId).session(session);
        if (!member) {
            throw new ApiError(httpStatus.NOT_FOUND, 'Member not found');
        }
        if (member.status !== 'active') {
            throw new ApiError(httpStatus.BAD_REQUEST, 'Member is not active');
        }

        // Check if member already has this book loaned
        const existingLoan = await Loan.findOne({
            book: loanBody.bookId,
            member: loanBody.memberId,
            status: 'issued',
        }).session(session);

        if (existingLoan) {
            throw new ApiError(httpStatus.BAD_REQUEST, 'Member already has this book');
        }

        // Decrement stock
        book.availableCopies -= 1;
        await book.save({ session });

        // Create loan
        const settings = await Settings.findOne().session(session);
        const loanPeriod = settings ? settings.loanPeriodDays : 14;
        const dueDate = new Date();
        dueDate.setDate(dueDate.getDate() + loanPeriod);

        const loan = await Loan.create(
            [
                {
                    book: loanBody.bookId,
                    member: loanBody.memberId,
                    dueDate: loanBody.dueDate || dueDate,
                },
            ],
            { session }
        );

        await session.commitTransaction();
        return loan[0];
    } catch (error) {
        await session.abortTransaction();
        throw error;
    } finally {
        session.endSession();
    }
};

const returnBook = async (loanId) => {
    const session = await mongoose.startSession();
    session.startTransaction();
    try {
        const loan = await Loan.findById(loanId).populate('book').session(session);
        if (!loan) {
            throw new ApiError(httpStatus.NOT_FOUND, 'Loan not found');
        }
        if (loan.status === 'returned') {
            throw new ApiError(httpStatus.BAD_REQUEST, 'Loan already returned');
        }

        const settings = await Settings.findOne().session(session);
        const finePerDay = settings ? settings.finePerDay : 1;

        const now = new Date();
        loan.returnedAt = now;
        loan.status = 'returned';

        // Calculate fine
        if (now > loan.dueDate) {
            const diffTime = Math.abs(now - loan.dueDate);
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            loan.fineAmount = diffDays * finePerDay;
        }

        await loan.save({ session });

        // Increment stock
        const book = await Book.findById(loan.book._id).session(session);
        book.availableCopies += 1;
        await book.save({ session });

        // Check reservations
        const nextReservation = await Reservation.findOne({ book: book._id, notified: false })
            .sort({ position: 1, createdAt: 1 })
            .session(session);

        if (nextReservation) {
            nextReservation.notified = true;
            await nextReservation.save({ session });
            // In a real app, trigger email/notification here
            console.log(`Notification: Book available for reservation ${nextReservation._id}`);
        }

        await session.commitTransaction();
        return loan;
    } catch (error) {
        await session.abortTransaction();
        throw error;
    } finally {
        session.endSession();
    }
};

const renewLoan = async (loanId) => {
    const loan = await Loan.findById(loanId);
    if (!loan) {
        throw new ApiError(httpStatus.NOT_FOUND, 'Loan not found');
    }
    if (loan.status !== 'issued') {
        throw new ApiError(httpStatus.BAD_REQUEST, 'Loan is not active');
    }

    const settings = await Settings.findOne();
    const maxRenewals = settings ? settings.maxRenewals : 3;
    const loanPeriod = settings ? settings.loanPeriodDays : 14;

    if (loan.renewals >= maxRenewals) {
        throw new ApiError(httpStatus.BAD_REQUEST, 'Max renewals reached');
    }

    // Check if book is reserved
    const reservation = await Reservation.findOne({ book: loan.book, notified: false });
    if (reservation) {
        throw new ApiError(httpStatus.BAD_REQUEST, 'Cannot renew, book is reserved');
    }

    loan.renewals += 1;
    const currentDueDate = new Date(loan.dueDate);
    currentDueDate.setDate(currentDueDate.getDate() + loanPeriod);
    loan.dueDate = currentDueDate;

    await loan.save();
    return loan;
};

const queryLoans = async (filter, options) => {
    const { limit = 10, page = 1, sortBy } = options;
    const skip = (page - 1) * limit;

    let sort = {};
    if (sortBy) {
        const parts = sortBy.split(':');
        sort[parts[0]] = parts[1] === 'desc' ? -1 : 1;
    } else {
        sort = { createdAt: -1 };
    }

    const loans = await Loan.find(filter)
        .populate('book', 'title isbn')
        .populate('member', 'name email')
        .sort(sort)
        .skip(skip)
        .limit(limit);

    const totalResults = await Loan.countDocuments(filter);
    const totalPages = Math.ceil(totalResults / limit);

    return {
        results: loans,
        page,
        limit,
        totalPages,
        totalResults,
    };
};

module.exports = {
    checkoutBook,
    returnBook,
    renewLoan,
    queryLoans,
};
