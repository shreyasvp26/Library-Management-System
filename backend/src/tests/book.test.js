const request = require('supertest');
const httpStatus = require('http-status');
const app = require('../app');
const setupTestDB = require('./setupTestDB');
const { User, Book } = require('../models');
const { tokenService } = require('../services');

setupTestDB();

describe('Book Routes', () => {
    let adminUser;
    let adminAccessToken;

    beforeEach(async () => {
        adminUser = await User.create({
            name: 'Admin',
            email: 'admin@example.com',
            passwordHash: 'password123',
            role: 'admin',
        });
        const tokens = await tokenService.generateAuthTokens(adminUser);
        adminAccessToken = tokens.access.token;
    });

    describe('POST /api/books', () => {
        let newBook;

        beforeEach(() => {
            newBook = {
                title: 'New Book',
                authors: ['Author One'],
                isbn: '1234567890',
                category: 'Fiction',
                totalCopies: 5,
            };
        });

        test('should return 201 and create book if data is valid', async () => {
            const res = await request(app)
                .post('/api/books')
                .set('Authorization', `Bearer ${adminAccessToken}`)
                .send(newBook)
                .expect(httpStatus.CREATED);

            expect(res.body).toEqual({
                id: expect.anything(),
                title: newBook.title,
                authors: newBook.authors,
                isbn: newBook.isbn,
                category: newBook.category,
                totalCopies: newBook.totalCopies,
                availableCopies: newBook.totalCopies,
                createdAt: expect.anything(),
                updatedAt: expect.anything(),
                __v: expect.anything(),
            });
        });
    });

    describe('GET /api/books', () => {
        test('should return 200 and apply default query options', async () => {
            await Book.create({
                title: 'Book 1',
                authors: ['Author 1'],
                isbn: '111',
                category: 'Fiction',
                totalCopies: 1,
                availableCopies: 1,
            });

            const res = await request(app).get('/api/books').expect(httpStatus.OK);

            expect(res.body).toEqual({
                results: expect.any(Array),
                page: 1,
                limit: 10,
                totalPages: 1,
                totalResults: 1,
            });
            expect(res.body.results).toHaveLength(1);
            expect(res.body.results[0].title).toBe('Book 1');
        });
    });
});
