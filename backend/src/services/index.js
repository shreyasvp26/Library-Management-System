const authService = require('./auth.service');
const userService = require('./user.service');
const tokenService = require('./token.service');

const bookService = require('./book.service');
const memberService = require('./member.service');
const loanService = require('./loan.service');
const reservationService = require('./reservation.service');
const reportService = require('./report.service');
const settingService = require('./setting.service');

module.exports = {
    authService,
    userService,
    tokenService,
    bookService,
    memberService,
    loanService,
    reservationService,
    reportService,
    settingService,
};
