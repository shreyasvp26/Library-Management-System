const request = require('supertest');
const httpStatus = require('http-status');
const app = require('../app');
const setupTestDB = require('./setupTestDB');
const { User, Book, Member, Loan } = require('../models');
const { tokenService } = require('../services');

setupTestDB();

describe('Loan Routes', () => {
    let adminUser;
    let adminAccessToken;
    let book;
    let member;

    beforeEach(async () => {
        adminUser = await User.create({
            name: 'Admin',
            email: 'admin@example.com',
            passwordHash: 'password123',
            role: 'admin',
        });
        const tokens = await tokenService.generateAuthTokens(adminUser);
        adminAccessToken = tokens.access.token;

        book = await Book.create({
            title: 'Book 1',
            authors: ['Author 1'],
            isbn: '111',
            category: 'Fiction',
            totalCopies: 1,
            availableCopies: 1,
        });

        member = await Member.create({
            name: 'Member 1',
            email: 'member@example.com',
            memberType: 'Student',
        });
    });

    describe('POST /api/loans/checkout', () => {
        test('should return 201 and create loan if book is available', async () => {
            const res = await request(app)
                .post('/api/loans/checkout')
                .set('Authorization', `Bearer ${adminAccessToken}`)
                .send({
                    bookId: book._id,
                    memberId: member._id,
                })
                .expect(httpStatus.CREATED);

            expect(res.body).toHaveProperty('id');
            expect(res.body.status).toBe('issued');

            const dbBook = await Book.findById(book._id);
            expect(dbBook.availableCopies).toBe(0);
        });

        test('should return 400 if book is not available', async () => {
            book.availableCopies = 0;
            await book.save();

            await request(app)
                .post('/api/loans/checkout')
                .set('Authorization', `Bearer ${adminAccessToken}`)
                .send({
                    bookId: book._id,
                    memberId: member._id,
                })
                .expect(httpStatus.BAD_REQUEST);
        });
    });
});
