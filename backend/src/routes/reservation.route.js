const express = require('express');
const auth = require('../middlewares/auth');
const validate = require('../middlewares/validate');
const reservationValidation = require('../validations/reservation.validation');
const reservationController = require('../controllers/reservation.controller');

const router = express.Router();

router
    .route('/')
    .post(auth('admin', 'librarian'), validate(reservationValidation.createReservation), reservationController.createReservation)
    .get(auth('admin', 'librarian'), validate(reservationValidation.getReservations), reservationController.getReservations);

router
    .route('/:reservationId')
    .delete(auth('admin', 'librarian'), validate(reservationValidation.deleteReservation), reservationController.deleteReservation);

module.exports = router;
