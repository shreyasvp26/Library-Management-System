import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, Loader2 } from 'lucide-react';
import * as bookApi from '../api/books';
import { useToast } from '../components/UI/Toast';
import Button from '../components/UI/Button';

const BookForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToast } = useToast();
    const isEditMode = !!id;

    const [isLoading, setIsLoading] = useState(false);
    const [isFetching, setIsFetching] = useState(isEditMode);
    const [formData, setFormData] = useState({
        title: '',
        authors: '',
        isbn: '',
        category: '',
        description: '',
        coverUrl: '',
        totalCopies: 1,
    });

    useEffect(() => {
        if (isEditMode) {
            const fetchBook = async () => {
                try {
                    const book = await bookApi.getBook(id);
                    setFormData({
                        title: book.title,
                        authors: Array.isArray(book.authors) ? book.authors.join(', ') : book.authors,
                        isbn: book.isbn || '',
                        category: book.category,
                        description: book.description,
                        coverUrl: book.coverUrl || book.image, // Handle both for backward compat if needed
                        totalCopies: book.totalCopies || book.copies,
                    });
                } catch (error) {
                    console.error('Failed to fetch book:', error);
                    addToast('Failed to load book details', 'error');
                    navigate('/books');
                } finally {
                    setIsFetching(false);
                }
            };
            fetchBook();
        }
    }, [id, isEditMode, navigate, addToast]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: name === 'totalCopies' ? parseInt(value) || 0 : value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        // Prepare payload matching backend schema
        const payload = {
            ...formData,
            authors: formData.authors.split(',').map(a => a.trim()).filter(a => a), // Convert comma-separated string to array
        };

        try {
            if (isEditMode) {
                await bookApi.updateBook(id, payload);
                addToast('Book updated successfully', 'success');
            } else {
                await bookApi.createBook(payload);
                addToast('Book added successfully', 'success');
            }
            navigate('/books');
        } catch (error) {
            console.error('Save failed:', error);
            addToast(error.response?.data?.message || 'Failed to save book', 'error');
        } finally {
            setIsLoading(false);
        }
    };

    if (isFetching) {
        return (
            <div className="flex h-screen items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary-600" />
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => navigate(-1)}
                        className="rounded-full p-2 hover:bg-gray-100"
                    >
                        <ArrowLeft className="h-5 w-5 text-gray-500" />
                    </button>
                    <h1 className="text-2xl font-bold text-gray-900">
                        {isEditMode ? 'Edit Book' : 'Add New Book'}
                    </h1>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 rounded-xl bg-white p-6 shadow-sm border border-gray-100">
                <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Title</label>
                        <input
                            type="text"
                            name="title"
                            required
                            value={formData.title}
                            onChange={handleChange}
                            className="w-full rounded-lg border border-gray-300 p-2.5 focus:border-primary-500 focus:ring-primary-500"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Authors (comma separated)</label>
                        <input
                            type="text"
                            name="authors"
                            required
                            value={formData.authors}
                            onChange={handleChange}
                            placeholder="e.g. J.K. Rowling, Stephen King"
                            className="w-full rounded-lg border border-gray-300 p-2.5 focus:border-primary-500 focus:ring-primary-500"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">ISBN</label>
                        <input
                            type="text"
                            name="isbn"
                            value={formData.isbn}
                            onChange={handleChange}
                            className="w-full rounded-lg border border-gray-300 p-2.5 focus:border-primary-500 focus:ring-primary-500"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Category</label>
                        <select
                            name="category"
                            required
                            value={formData.category}
                            onChange={handleChange}
                            className="w-full rounded-lg border border-gray-300 p-2.5 focus:border-primary-500 focus:ring-primary-500"
                        >
                            <option value="">Select Category</option>
                            <option value="Fiction">Fiction</option>
                            <option value="Non-Fiction">Non-Fiction</option>
                            <option value="Sci-Fi">Sci-Fi</option>
                            <option value="Classic">Classic</option>
                            <option value="History">History</option>
                            <option value="Biography">Biography</option>
                            <option value="Technology">Technology</option>
                        </select>
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Description</label>
                    <textarea
                        name="description"
                        rows="4"
                        required
                        value={formData.description}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-gray-300 p-2.5 focus:border-primary-500 focus:ring-primary-500"
                    />
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Cover Image URL</label>
                        <input
                            type="url"
                            name="coverUrl"
                            required
                            value={formData.coverUrl}
                            onChange={handleChange}
                            placeholder="https://example.com/image.jpg"
                            className="w-full rounded-lg border border-gray-300 p-2.5 focus:border-primary-500 focus:ring-primary-500"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Total Copies</label>
                        <input
                            type="number"
                            name="totalCopies"
                            min="1"
                            required
                            value={formData.totalCopies}
                            onChange={handleChange}
                            className="w-full rounded-lg border border-gray-300 p-2.5 focus:border-primary-500 focus:ring-primary-500"
                        />
                    </div>
                </div>

                <div className="flex justify-end pt-4">
                    <Button type="submit" isLoading={isLoading}>
                        <Save className="mr-2 h-4 w-4" />
                        {isEditMode ? 'Update Book' : 'Save Book'}
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default BookForm;
