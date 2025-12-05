const express = require('express');
const auth = require('../middlewares/auth');
const validate = require('../middlewares/validate');
const loanValidation = require('../validations/loan.validation');
const loanController = require('../controllers/loan.controller');

const router = express.Router();

router
    .route('/')
    .get(auth('admin', 'librarian'), validate(loanValidation.getLoans), loanController.getLoans);

router.post('/checkout', auth('admin', 'librarian'), validate(loanValidation.checkoutBook), loanController.checkoutBook);
router.post('/return', auth('admin', 'librarian'), validate(loanValidation.returnBook), loanController.returnBook);
router.post('/renew', auth('admin', 'librarian'), validate(loanValidation.renewLoan), loanController.renewLoan);

module.exports = router;
