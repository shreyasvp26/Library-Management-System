const httpStatus = require('http-status');
const pick = require('../utils/pick');
const ApiError = require('../utils/ApiError');
const catchAsync = require('../utils/catchAsync');
const { bookService } = require('../services');

const createBook = catchAsync(async (req, res) => {
    let bookData = req.body;
    if (req.file) {
        // If using S3, req.file.location would be the URL
        // If using local, we construct the URL
        // For now assuming local or S3 returns a path/url we can use
        bookData.coverUrl = req.file.path || req.file.location;
    }
    const book = await bookService.createBook(bookData);
    res.status(201).send(book);
});

const getBooks = catchAsync(async (req, res) => {
    const filter = pick(req.query, ['category', 'available']);
    const options = pick(req.query, ['sortBy', 'limit', 'page', 'search']);

    // Custom filter logic
    if (filter.available === 'true') {
        filter.availableCopies = { $gt: 0 };
        delete filter.available;
    }

    const result = await bookService.queryBooks(filter, options);
    res.send(result);
});

const getBook = catchAsync(async (req, res) => {
    const book = await bookService.getBookById(req.params.bookId);
    if (!book) {
        throw new ApiError(404, 'Book not found');
    }
    res.send(book);
});

const updateBook = catchAsync(async (req, res) => {
    const book = await bookService.updateBookById(req.params.bookId, req.body);
    res.send(book);
});

const deleteBook = catchAsync(async (req, res) => {
    await bookService.deleteBookById(req.params.bookId);
    res.status(204).send();
});

const updateStock = catchAsync(async (req, res) => {
    const book = await bookService.updateStock(req.params.bookId, req.body);
    res.send(book);
});

const importBooks = catchAsync(async (req, res) => {
    // Mock implementation for CSV import
    // In a real app, we would parse the CSV file from req.file.buffer or path
    // and loop through rows to create books.
    res.send({ imported: 0, errors: [] });
});

module.exports = {
    createBook,
    getBooks,
    getBook,
    updateBook,
    deleteBook,
    updateStock,
    importBooks,
};
