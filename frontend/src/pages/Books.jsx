import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Filter, Plus, Loader2 } from 'lucide-react';
import * as bookApi from '../api/books';
import Button from '../components/UI/Button';
import Badge from '../components/UI/Badge';

const Books = () => {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filter, setFilter] = useState('All');
    const [categories, setCategories] = useState(['All', 'Fiction', 'Non-Fiction', 'Science', 'History', 'Technology']); // Default categories or fetch from API

    useEffect(() => {
        const fetchBooks = async () => {
            setLoading(true);
            try {
                // Pass search and filter to backend
                // If backend doesn't support filtering yet, we might need to filter client side.
                // Assuming backend supports query params: search, category
                const params = {};
                if (searchTerm) params.search = searchTerm;
                if (filter !== 'All') params.category = filter;

                const data = await bookApi.getBooks(params);
                // If data is array, set it. If it's paginated object { data: [], ... }, handle it.
                // Assuming array for now based on typical simple API, or check response structure.
                // If backend follows standard, it might be data.books or just data.
                // Backend returns { results: [], page, limit, ... }
                setBooks(Array.isArray(data) ? data : data.results || data.books || []);

                // Extract categories dynamically if needed, or keep static
                // const uniqueCategories = ['All', ...new Set(data.map(b => b.category))];
                // setCategories(uniqueCategories);
            } catch (error) {
                console.error('Failed to fetch books:', error);
            } finally {
                setLoading(false);
            }
        };

        const timeoutId = setTimeout(() => {
            fetchBooks();
        }, 300); // Debounce

        return () => clearTimeout(timeoutId);
    }, [searchTerm, filter]);

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Books</h1>
                    <p className="text-gray-500">Manage and view your library collection</p>
                </div>
                <div className="flex flex-col gap-2 sm:flex-row">
                    <div className="flex gap-2">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search books..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="h-10 w-full rounded-lg border border-gray-200 bg-white pl-10 pr-4 text-sm focus:border-primary-500 focus:ring-primary-500 sm:w-64"
                            />
                        </div>
                        <div className="relative">
                            <Filter className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                            <select
                                value={filter}
                                onChange={(e) => setFilter(e.target.value)}
                                className="h-10 rounded-lg border border-gray-200 bg-white pl-10 pr-8 text-sm focus:border-primary-500 focus:ring-primary-500 appearance-none cursor-pointer"
                            >
                                {categories.map(cat => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                    <Link to="/books/add">
                        <Button>
                            <Plus className="mr-2 h-4 w-4" /> Add Book
                        </Button>
                    </Link>
                </div>
            </div>

            {loading ? (
                <div className="flex h-64 items-center justify-center">
                    <Loader2 className="h-8 w-8 animate-spin text-primary-600" />
                </div>
            ) : books.length === 0 ? (
                <div className="flex h-64 flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-200 bg-gray-50 text-center">
                    <p className="text-gray-500">No books found matching your criteria.</p>
                </div>
            ) : (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {books.map((book, index) => (
                        <motion.div
                            key={book._id || book.id} // Handle MongoDB _id
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="group relative overflow-hidden rounded-xl bg-white shadow-sm border border-gray-100 transition-shadow hover:shadow-md"
                        >
                            <div className="aspect-[2/3] w-full overflow-hidden bg-gray-100">
                                <img
                                    src={book.coverUrl || book.image || 'https://via.placeholder.com/300x450?text=No+Image'}
                                    alt={book.title}
                                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                                <div className="absolute top-2 right-2">
                                    <Badge variant={book.availableCopies > 0 ? 'green' : 'red'}>
                                        {book.availableCopies > 0 ? 'Available' : 'Out of Stock'}
                                    </Badge>
                                </div>
                            </div>
                            <div className="p-4">
                                <h3 className="mb-1 truncate text-lg font-semibold text-gray-900" title={book.title}>
                                    {book.title}
                                </h3>
                                <p className="mb-2 text-sm text-gray-500">
                                    {Array.isArray(book.authors) ? book.authors.join(', ') : book.author}
                                </p>
                                <div className="flex items-center justify-between">
                                    <Badge variant="blue">{book.category}</Badge>
                                    <Link
                                        to={`/books/${book._id || book.id}`}
                                        className="text-sm font-medium text-gray-900 hover:text-primary-600"
                                    >
                                        View Details →
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Books;
