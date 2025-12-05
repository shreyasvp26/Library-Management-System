import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle, XCircle, Edit, Trash2, AlertTriangle, Loader2 } from 'lucide-react';
import * as bookApi from '../api/books';
import * as memberApi from '../api/members';
import * as loanApi from '../api/loans';
import * as reservationApi from '../api/reservations';
import { useToast } from '../components/UI/Toast';
import Button from '../components/UI/Button';
import Badge from '../components/UI/Badge';
import Modal from '../components/UI/Modal';

const BookDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToast } = useToast();

    const [book, setBook] = useState(null);
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);

    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [isIssueModalOpen, setIsIssueModalOpen] = useState(false);
    const [isReserveModalOpen, setIsReserveModalOpen] = useState(false);
    const [selectedMember, setSelectedMember] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [bookData, membersData] = await Promise.all([
                    bookApi.getBook(id),
                    memberApi.getMembers()
                ]);
                setBook(bookData);
                // Handle members data structure (array or object with data property)
                setMembers(Array.isArray(membersData) ? membersData : membersData.members || []);
            } catch (error) {
                console.error('Failed to fetch data:', error);
                addToast('Failed to load book details', 'error');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [id, addToast]);

    const handleDelete = async () => {
        try {
            await bookApi.deleteBook(id);
            addToast('Book deleted successfully', 'success');
            navigate('/books');
        } catch (error) {
            console.error('Delete failed:', error);
            addToast('Failed to delete book', 'error');
        }
    };

    const handleIssueBook = async (e) => {
        e.preventDefault();
        setIsProcessing(true);

        try {
            await loanApi.checkoutBook({
                bookId: id,
                memberId: selectedMember,
                dueDate
            });

            addToast('Book issued successfully', 'success');
            setIsIssueModalOpen(false);

            // Refresh book data to update stock
            const updatedBook = await bookApi.getBook(id);
            setBook(updatedBook);
        } catch (error) {
            console.error('Issue failed:', error);
            addToast(error.response?.data?.message || 'Failed to issue book', 'error');
        } finally {
            setIsProcessing(false);
        }
    };

    const handleReserveBook = async (e) => {
        e.preventDefault();
        setIsProcessing(true);

        try {
            await reservationApi.createReservation({
                bookId: id,
                memberId: selectedMember
            });

            addToast('Book reserved successfully', 'success');
            setIsReserveModalOpen(false);
        } catch (error) {
            console.error('Reservation failed:', error);
            addToast(error.response?.data?.message || 'Failed to reserve book', 'error');
        } finally {
            setIsProcessing(false);
        }
    };

    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary-600" />
            </div>
        );
    }

    if (!book) {
        return <div className="text-center py-10">Book not found</div>;
    }

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
                <button
                    onClick={() => navigate('/books')}
                    className="flex items-center text-sm text-gray-500 hover:text-gray-900"
                >
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back to Books
                </button>
                <div className="flex gap-2">
                    <Link to={`/books/edit/${book._id || book.id}`}>
                        <Button variant="secondary" size="sm">
                            <Edit className="mr-2 h-4 w-4" /> Edit
                        </Button>
                    </Link>
                    <Button variant="danger" size="sm" onClick={() => setIsDeleteModalOpen(true)}>
                        <Trash2 className="mr-2 h-4 w-4" /> Delete
                    </Button>
                </div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="overflow-hidden rounded-2xl bg-white shadow-sm border border-gray-100"
            >
                <div className="grid md:grid-cols-3">
                    <div className="bg-gray-50 p-8 flex items-center justify-center">
                        <img
                            src={book.coverUrl || book.image || 'https://via.placeholder.com/300x450?text=No+Image'}
                            alt={book.title}
                            className="w-48 rounded-lg shadow-lg rotate-3 transition-transform hover:rotate-0 duration-300"
                        />
                    </div>
                    <div className="p-8 md:col-span-2 space-y-6">
                        <div>
                            <div className="flex items-center justify-between mb-2">
                                <Badge variant="blue">{book.category}</Badge>
                                <div className={`flex items-center text-sm font-medium ${book.availableCopies > 0 ? 'text-green-600' : 'text-orange-600'}`}>
                                    {book.availableCopies > 0 ? <CheckCircle className="w-4 h-4 mr-1" /> : <XCircle className="w-4 h-4 mr-1" />}
                                    {book.availableCopies > 0 ? 'Available' : 'Out of Stock'}
                                </div>
                            </div>
                            <h1 className="text-3xl font-bold text-gray-900">{book.title}</h1>
                            <p className="text-lg text-gray-600 mt-1">
                                {Array.isArray(book.authors) ? book.authors.join(', ') : book.author}
                            </p>
                        </div>

                        <div className="prose prose-sm text-gray-500">
                            <h3 className="text-gray-900 font-medium mb-2">Description</h3>
                            <p>{book.description}</p>
                        </div>

                        <div className="grid grid-cols-3 gap-4 border-t border-gray-100 pt-6">
                            <div>
                                <p className="text-sm text-gray-500">Rating</p>
                                <p className="font-medium text-gray-900">{book.rating || 'N/A'} / 5.0</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">ISBN</p>
                                <p className="font-medium text-gray-900">{book.isbn || 'N/A'}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Stock</p>
                                <p className="font-medium text-gray-900">
                                    {book.availableCopies} / {book.totalCopies || book.copies}
                                </p>
                            </div>
                        </div>

                        <div className="pt-4 flex gap-3">
                            <Button
                                onClick={() => setIsIssueModalOpen(true)}
                                disabled={book.availableCopies <= 0}
                                className="w-full sm:w-auto"
                            >
                                Issue Book
                            </Button>
                            {book.availableCopies <= 0 && (
                                <Button
                                    variant="secondary"
                                    onClick={() => setIsReserveModalOpen(true)}
                                    className="w-full sm:w-auto"
                                >
                                    Reserve Book
                                </Button>
                            )}
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Delete Confirmation Modal */}
            <Modal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                title="Delete Book"
                size="sm"
            >
                <div className="space-y-4">
                    <div className="flex items-center gap-3 text-red-600 bg-red-50 p-3 rounded-lg">
                        <AlertTriangle className="h-5 w-5" />
                        <p className="text-sm font-medium">This action cannot be undone.</p>
                    </div>
                    <p className="text-gray-600">
                        Are you sure you want to delete <strong>{book.title}</strong>?
                    </p>
                    <div className="flex justify-end gap-3 pt-2">
                        <Button variant="secondary" onClick={() => setIsDeleteModalOpen(false)}>
                            Cancel
                        </Button>
                        <Button variant="danger" onClick={handleDelete}>
                            Delete Book
                        </Button>
                    </div>
                </div>
            </Modal>

            {/* Issue Book Modal */}
            <Modal
                isOpen={isIssueModalOpen}
                onClose={() => setIsIssueModalOpen(false)}
                title="Issue Book"
            >
                <form onSubmit={handleIssueBook} className="space-y-4">
                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Select Member
                        </label>
                        <select
                            required
                            value={selectedMember}
                            onChange={(e) => setSelectedMember(e.target.value)}
                            className="w-full rounded-lg border border-gray-300 p-2.5 focus:border-primary-500 focus:ring-primary-500"
                        >
                            <option value="">Choose a member...</option>
                            {members.map((member) => (
                                <option key={member._id || member.id} value={member._id || member.id}>
                                    {member.name} ({member.role || 'Member'})
                                </option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Due Date
                        </label>
                        <input
                            type="date"
                            required
                            value={dueDate}
                            onChange={(e) => setDueDate(e.target.value)}
                            min={new Date().toISOString().split('T')[0]}
                            className="w-full rounded-lg border border-gray-300 p-2.5 focus:border-primary-500 focus:ring-primary-500"
                        />
                    </div>
                    <div className="flex justify-end gap-3 pt-2">
                        <Button variant="secondary" type="button" onClick={() => setIsIssueModalOpen(false)}>
                            Cancel
                        </Button>
                        <Button type="submit" isLoading={isProcessing}>
                            Confirm Issue
                        </Button>
                    </div>
                </form>
            </Modal>

            {/* Reserve Book Modal */}
            <Modal
                isOpen={isReserveModalOpen}
                onClose={() => setIsReserveModalOpen(false)}
                title="Reserve Book"
            >
                <form onSubmit={handleReserveBook} className="space-y-4">
                    <div className="bg-blue-50 p-3 rounded-lg text-sm text-blue-700 mb-4">
                        This book is currently out of stock. Reserving it will place the member in the waiting list.
                    </div>
                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Select Member
                        </label>
                        <select
                            required
                            value={selectedMember}
                            onChange={(e) => setSelectedMember(e.target.value)}
                            className="w-full rounded-lg border border-gray-300 p-2.5 focus:border-primary-500 focus:ring-primary-500"
                        >
                            <option value="">Choose a member...</option>
                            {members.map((member) => (
                                <option key={member._id || member.id} value={member._id || member.id}>
                                    {member.name} ({member.role || 'Member'})
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="flex justify-end gap-3 pt-2">
                        <Button variant="secondary" type="button" onClick={() => setIsReserveModalOpen(false)}>
                            Cancel
                        </Button>
                        <Button type="submit" isLoading={isProcessing}>
                            Confirm Reservation
                        </Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default BookDetails;
