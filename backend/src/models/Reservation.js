const mongoose = require('mongoose');

const reservationSchema = mongoose.Schema(
    {
        book: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Book',
            required: true,
        },
        member: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Member',
            required: true,
        },
        position: {
            type: Number,
            default: 1,
        },
        notified: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
);

// Compound index to prevent duplicate reservations for same book/member
reservationSchema.index({ book: 1, member: 1 }, { unique: true });

const Reservation = mongoose.model('Reservation', reservationSchema);

module.exports = Reservation;
