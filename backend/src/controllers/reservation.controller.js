const httpStatus = require('http-status');
const pick = require('../utils/pick');
const ApiError = require('../utils/ApiError');
const catchAsync = require('../utils/catchAsync');
const { reservationService } = require('../services');

const createReservation = catchAsync(async (req, res) => {
    const reservation = await reservationService.createReservation(req.body);
    res.status(201).send(reservation);
});

const getReservations = catchAsync(async (req, res) => {
    const filter = pick(req.query, ['book', 'member', 'notified']);
    const options = pick(req.query, ['sortBy', 'limit', 'page']);
    const result = await reservationService.queryReservations(filter, options);
    res.send(result);
});

const deleteReservation = catchAsync(async (req, res) => {
    await reservationService.deleteReservationById(req.params.reservationId);
    res.status(204).send();
});

module.exports = {
    createReservation,
    getReservations,
    deleteReservation,
};
