const express = require('express');
const auth = require('../middlewares/auth');
const validate = require('../middlewares/validate');
const bookValidation = require('../validations/book.validation');
const bookController = require('../controllers/book.controller');
const upload = require('../middlewares/upload');

const router = express.Router();

router
    .route('/')
    .post(auth('admin', 'librarian'), upload.single('cover'), validate(bookValidation.createBook), bookController.createBook)
    .get(validate(bookValidation.getBooks), bookController.getBooks);

router.post('/import', auth('admin'), upload.single('file'), bookController.importBooks);

router
    .route('/:bookId')
    .get(validate(bookValidation.getBook), bookController.getBook)
    .put(auth('admin', 'librarian'), validate(bookValidation.updateBook), bookController.updateBook)
    .delete(auth('admin'), validate(bookValidation.deleteBook), bookController.deleteBook);

router.post(
    '/:bookId/stock',
    auth('admin', 'librarian'),
    validate(bookValidation.updateStock),
    bookController.updateStock
);

module.exports = router;
