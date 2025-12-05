const httpStatus = require('http-status');
const Reservation = require('../models/Reservation');
const Book = require('../models/Book');
const Member = require('../models/Member');
const ApiError = require('../utils/ApiError');

const createReservation = async (reservationBody) => {
    const book = await Book.findById(reservationBody.bookId);
    if (!book) {
        throw new ApiError(httpStatus.NOT_FOUND, 'Book not found');
    }
    if (book.availableCopies > 0) {
        throw new ApiError(httpStatus.BAD_REQUEST, 'Book is currently available, you can checkout directly');
    }

    const member = await Member.findById(reservationBody.memberId);
    if (!member) {
        throw new ApiError(httpStatus.NOT_FOUND, 'Member not found');
    }

    const existingReservation = await Reservation.findOne({
        book: reservationBody.bookId,
        member: reservationBody.memberId,
        notified: false,
    });

    if (existingReservation) {
        throw new ApiError(httpStatus.BAD_REQUEST, 'Member already has an active reservation for this book');
    }

    // Calculate position
    const count = await Reservation.countDocuments({ book: reservationBody.bookId, notified: false });

    const reservation = await Reservation.create({
        ...reservationBody,
        position: count + 1,
    });

    return reservation;
};

const queryReservations = async (filter, options) => {
    const { limit = 10, page = 1, sortBy } = options;
    const skip = (page - 1) * limit;

    let sort = {};
    if (sortBy) {
        const parts = sortBy.split(':');
        sort[parts[0]] = parts[1] === 'desc' ? -1 : 1;
    } else {
        sort = { position: 1, createdAt: 1 };
    }

    const reservations = await Reservation.find(filter)
        .populate('book', 'title')
        .populate('member', 'name email')
        .sort(sort)
        .skip(skip)
        .limit(limit);

    const totalResults = await Reservation.countDocuments(filter);
    const totalPages = Math.ceil(totalResults / limit);

    return {
        results: reservations,
        page,
        limit,
        totalPages,
        totalResults,
    };
};

const deleteReservationById = async (reservationId) => {
    const reservation = await Reservation.findById(reservationId);
    if (!reservation) {
        throw new ApiError(httpStatus.NOT_FOUND, 'Reservation not found');
    }
    await reservation.deleteOne();
    return reservation;
};

module.exports = {
    createReservation,
    queryReservations,
    deleteReservationById,
};
