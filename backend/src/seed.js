const mongoose = require('mongoose');
const config = require('./config/config');
const logger = require('./config/logger');
const User = require('./models/User');
const Book = require('./models/Book');
const Member = require('./models/Member');
const Settings = require('./models/Settings');
const booksData = require('./data/seed-books.json');
const membersData = require('./data/seed-members.json');

mongoose.connect(config.mongoose.url, config.mongoose.options).then(() => {
    logger.info('Connected to MongoDB');
    seedData();
});

const seedData = async () => {
    try {
        // Clear existing data
        await User.deleteMany({});
        await Book.deleteMany({});
        await Member.deleteMany({});
        await Settings.deleteMany({});

        logger.info('Data cleared');

        // Create Admin User
        const adminUser = {
            name: 'Admin User',
            email: process.env.ADMIN_EMAIL || 'admin@libra.com',
            passwordHash: process.env.ADMIN_PASSWORD || 'admin123',
            role: 'admin',
        };
        await User.create(adminUser);
        logger.info('Admin user created');

        // Create Librarian User
        const librarianUser = {
            name: 'Librarian User',
            email: 'librarian@libra.com',
            passwordHash: 'librarian123',
            role: 'librarian',
        };
        await User.create(librarianUser);
        logger.info('Librarian user created');

        // Create Books
        const booksWithAvailability = booksData.map(book => ({
            ...book,
            availableCopies: book.totalCopies
        }));
        await Book.insertMany(booksWithAvailability);
        logger.info(`${booksData.length} books created`);

        // Create Members
        await Member.insertMany(membersData);
        logger.info(`${membersData.length} members created`);

        // Create Default Settings
        await Settings.create({});
        logger.info('Default settings created');

        logger.info('Seeding completed');
        process.exit(0);
    } catch (error) {
        logger.error('Error seeding data:', error);
        process.exit(1);
    }
};
