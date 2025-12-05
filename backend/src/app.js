const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const compression = require('compression');
const config = require('./config/config');
const morgan = require('morgan');
const logger = require('./config/logger');
const rateLimit = require('express-rate-limit');

const app = express();

if (config.env !== 'test') {
    app.use(morgan('combined', { stream: { write: (message) => logger.info(message.trim()) } }));
}

// set security HTTP headers
app.use(helmet());

// parse json request body
app.use(express.json());

// parse urlencoded request body
app.use(express.urlencoded({ extended: true }));

// gzip compression
app.use(compression());

// enable cors
app.use(cors({
    origin: config.clientUrl,
    credentials: true,
}));
app.options('*', cors());

// limit repeated failed requests to auth endpoints
if (config.env === 'production') {
    const authLimiter = rateLimit({
        windowMs: 15 * 60 * 1000, // 15 minutes
        max: 20,
        skipSuccessfulRequests: true,
    });
    app.use('/api/auth', authLimiter);
}

const routes = require('./routes');

// v1 api routes
app.use('/api', routes);

// send back a 404 error for any unknown api request
app.use((req, res, next) => {
    res.status(404).send({ code: 404, message: 'Not found' });
});

// error handler
// app.use(errorConverter);
// app.use(errorHandler);

module.exports = app;
