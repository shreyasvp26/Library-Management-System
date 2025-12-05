const express = require('express');
const authRoute = require('./auth.route');
const userRoute = require('./user.route');
const bookRoute = require('./book.route');
const memberRoute = require('./member.route');
const loanRoute = require('./loan.route');
const reservationRoute = require('./reservation.route');
const reportRoute = require('./report.route');
const settingRoute = require('./setting.route');
const config = require('../config/config');

const router = express.Router();

const defaultRoutes = [
    {
        path: '/auth',
        route: authRoute,
    },
    {
        path: '/users',
        route: userRoute,
    },
    {
        path: '/books',
        route: bookRoute,
    },
    {
        path: '/members',
        route: memberRoute,
    },
    {
        path: '/loans',
        route: loanRoute,
    },
    {
        path: '/reservations',
        route: reservationRoute,
    },
    {
        path: '/reports',
        route: reportRoute,
    },
    {
        path: '/settings',
        route: settingRoute,
    },
];

defaultRoutes.forEach((route) => {
    router.use(route.path, route.route);
});

module.exports = router;
