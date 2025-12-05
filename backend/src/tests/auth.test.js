const request = require('supertest');
const httpStatus = require('http-status');
const app = require('../app');
const setupTestDB = require('./setupTestDB');
const { User } = require('../models');

setupTestDB();

describe('Auth Routes', () => {
    describe('POST /api/auth/register', () => {
        let newUser;

        beforeEach(() => {
            newUser = {
                name: 'Test User',
                email: 'test@example.com',
                password: 'password123',
                role: 'librarian',
            };
        });

        test('should return 201 and successfully register user if request data is valid', async () => {
            constres = await request(app).post('/api/auth/register').send(newUser).expect(httpStatus.CREATED);

            expect(res.body.user).toEqual({
                id: expect.anything(),
                name: newUser.name,
                email: newUser.email,
                role: newUser.role,
                disabled: false,
                createdAt: expect.anything(),
                updatedAt: expect.anything(),
            });
            expect(res.body.tokens).toEqual({
                access: { token: expect.anything(), expires: expect.anything() },
                refresh: { token: expect.anything(), expires: expect.anything() },
            });
        });

        test('should return 400 error if email is invalid', async () => {
            newUser.email = 'invalidEmail';
            await request(app).post('/api/auth/register').send(newUser).expect(httpStatus.BAD_REQUEST);
        });
    });

    describe('POST /api/auth/login', () => {
        test('should return 200 and login user if email and password match', async () => {
            await request(app).post('/api/auth/register').send({
                name: 'Test User',
                email: 'test@example.com',
                password: 'password123',
                role: 'librarian',
            });

            const res = await request(app).post('/api/auth/login').send({
                email: 'test@example.com',
                password: 'password123',
            }).expect(httpStatus.OK);

            expect(res.body.user).toHaveProperty('id');
            expect(res.body.tokens).toHaveProperty('access');
            expect(res.body.tokens).toHaveProperty('refresh');
        });
    });
});
