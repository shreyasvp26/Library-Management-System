const mongoose = require('mongoose');

const bookSchema = mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },
        authors: [
            {
                type: String,
                required: true,
                trim: true,
            },
        ],
        isbn: {
            type: String,
            required: true,
            unique: true,
            trim: true,
        },
        category: {
            type: String,
            required: true,
            trim: true,
        },
        description: {
            type: String,
            trim: true,
        },
        coverUrl: {
            type: String,
            trim: true,
        },
        totalCopies: {
            type: Number,
            required: true,
            min: 0,
            default: 1,
        },
        availableCopies: {
            type: Number,
            required: true,
            min: 0,
            default: 1,
        },
    },
    {
        timestamps: true,
    }
);

// Text index for search
bookSchema.index({ title: 'text', authors: 'text', isbn: 'text' });

const Book = mongoose.model('Book', bookSchema);

module.exports = Book;
