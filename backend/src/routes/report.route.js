const express = require('express');
const auth = require('../middlewares/auth');
const reportController = require('../controllers/report.controller');

const router = express.Router();

router.get('/circulation', auth('admin', 'librarian'), reportController.getCirculationStats);
router.get('/most-borrowed', auth('admin', 'librarian'), reportController.getMostBorrowedBooks);
router.get('/overdue', auth('admin', 'librarian'), reportController.getOverdueLoans);

module.exports = router;
