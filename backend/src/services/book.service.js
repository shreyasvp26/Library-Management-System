const httpStatus = require('http-status');
const Book = require('../models/Book');
const ApiError = require('../utils/ApiError');

const createBook = async (bookBody) => {
    if (await Book.findOne({ isbn: bookBody.isbn })) {
        throw new ApiError(httpStatus.BAD_REQUEST, 'ISBN already exists');
    }
    // Initial available copies = total copies
    const book = await Book.create({
        ...bookBody,
        availableCopies: bookBody.totalCopies,
    });
    return book;
};

const queryBooks = async (filter, options) => {
    const { limit = 10, page = 1, sortBy, search } = options;
    const skip = (page - 1) * limit;

    let query = { ...filter };

    if (search) {
        query.$text = { $search: search };
    }

    let sort = {};
    if (sortBy) {
        const parts = sortBy.split(':');
        sort[parts[0]] = parts[1] === 'desc' ? -1 : 1;
    } else {
        sort = { createdAt: -1 };
    }

    const books = await Book.find(query).sort(sort).skip(skip).limit(limit);
    const totalResults = await Book.countDocuments(query);
    const totalPages = Math.ceil(totalResults / limit);

    return {
        results: books,
        page,
        limit,
        totalPages,
        totalResults,
    };
};

const getBookById = async (id) => {
    return Book.findById(id);
};

const updateBookById = async (bookId, updateBody) => {
    const book = await getBookById(bookId);
    if (!book) {
        throw new ApiError(httpStatus.NOT_FOUND, 'Book not found');
    }
    if (updateBody.isbn && (await Book.findOne({ isbn: updateBody.isbn, _id: { $ne: bookId } }))) {
        throw new ApiError(httpStatus.BAD_REQUEST, 'ISBN already exists');
    }
    Object.assign(book, updateBody);
    await book.save();
    return book;
};

const deleteBookById = async (bookId) => {
    const book = await getBookById(bookId);
    if (!book) {
        throw new ApiError(httpStatus.NOT_FOUND, 'Book not found');
    }
    await book.deleteOne();
    return book;
};

const updateStock = async (bookId, { delta, set }) => {
    const book = await getBookById(bookId);
    if (!book) {
        throw new ApiError(httpStatus.NOT_FOUND, 'Book not found');
    }

    if (set !== undefined) {
        // If setting total copies, we need to adjust available copies accordingly
        // This is tricky if loans exist. For simplicity, we assume 'set' updates total,
        // and we adjust available by the difference.
        const diff = set - book.totalCopies;
        book.totalCopies = set;
        book.availableCopies += diff;
    } else if (delta !== undefined) {
        book.totalCopies += delta;
        book.availableCopies += delta;
    }

    if (book.availableCopies < 0) {
        throw new ApiError(httpStatus.BAD_REQUEST, 'Cannot reduce stock below currently loaned amount');
    }
    if (book.totalCopies < 0) {
        throw new ApiError(httpStatus.BAD_REQUEST, 'Total copies cannot be negative');
    }

    await book.save();
    return book;
};

module.exports = {
    createBook,
    queryBooks,
    getBookById,
    updateBookById,
    deleteBookById,
    updateStock,
};
