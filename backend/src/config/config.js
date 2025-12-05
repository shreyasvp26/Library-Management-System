const dotenv = require('dotenv');
const path = require('path');
const Joi = require('joi');

dotenv.config({ path: path.join(__dirname, '../../.env') });

const envVarsSchema = Joi.object()
    .keys({
        NODE_ENV: Joi.string().valid('production', 'development', 'test').required(),
        PORT: Joi.number().default(5000),
        MONGODB_URI: Joi.string().required().description('Mongo DB url'),
        JWT_SECRET: Joi.string().required().description('JWT secret key'),
        JWT_ACCESS_EXPIRATION: Joi.string().default('15m').description('minutes after which access tokens expire'),
        JWT_REFRESH_EXPIRATION: Joi.string().default('7d').description('days after which refresh tokens expire'),
        UPLOAD_STORAGE_TYPE: Joi.string().valid('local', 's3').default('local'),
        CLIENT_URL: Joi.string().default('http://localhost:3000'),
    })
    .unknown();

const { value: envVars, error } = envVarsSchema.prefs({ errors: { label: 'key' } }).validate(process.env);

if (error) {
    throw new Error(`Config validation error: ${error.message}`);
}

module.exports = {
    env: envVars.NODE_ENV,
    port: envVars.PORT,
    mongoose: {
        url: envVars.MONGODB_URI + (envVars.NODE_ENV === 'test' ? '-test' : ''),
        options: {
            // Mongoose 6+ defaults are good, but explicit options can be added here
        },
    },
    jwt: {
        secret: envVars.JWT_SECRET,
        accessExpirationMinutes: 15, // simplified for logic usage
        refreshExpirationDays: 7,
    },
    upload: {
        storageType: envVars.UPLOAD_STORAGE_TYPE,
    },
    clientUrl: envVars.CLIENT_URL,
};
