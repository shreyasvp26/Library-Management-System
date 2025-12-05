const mongoose = require('mongoose');

const loanSchema = mongoose.Schema(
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
        issuedAt: {
            type: Date,
            required: true,
            default: Date.now,
        },
        dueDate: {
            type: Date,
            required: true,
        },
        returnedAt: {
            type: Date,
        },
        fineAmount: {
            type: Number,
            default: 0,
        },
        status: {
            type: String,
            enum: ['issued', 'returned', 'overdue'],
            default: 'issued',
        },
        renewals: {
            type: Number,
            default: 0,
        },
    },
    {
        timestamps: true,
    }
);

const Loan = mongoose.model('Loan', loanSchema);

module.exports = Loan;
