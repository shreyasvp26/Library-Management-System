import { useState, useEffect } from 'react';
import * as loanApi from '../api/loans';
import { useToast } from '../components/UI/Toast';
import Modal from '../components/UI/Modal';
import Button from '../components/UI/Button';

const ReturnBookModal = ({ isOpen, onClose, onReturnSuccess }) => {
    const { addToast } = useToast();
    const [activeIssues, setActiveIssues] = useState([]);
    const [loading, setLoading] = useState(false);

    const [selectedTransaction, setSelectedTransaction] = useState('');
    const [fine, setFine] = useState(null);
    const [isProcessing, setIsProcessing] = useState(false);

    useEffect(() => {
        if (isOpen) {
            const fetchActiveLoans = async () => {
                setLoading(true);
                try {
                    // Fetch all active loans
                    // Assuming getLoans supports filtering by status
                    const data = await loanApi.getLoans({ status: 'Issued' });
                    setActiveIssues(Array.isArray(data) ? data : data.loans || []);
                } catch (error) {
                    console.error('Failed to fetch active loans:', error);
                    addToast('Failed to load active loans', 'error');
                } finally {
                    setLoading(false);
                }
            };
            fetchActiveLoans();
        }
    }, [isOpen, addToast]);

    const handleReturn = async (e) => {
        e.preventDefault();
        setIsProcessing(true);

        try {
            const result = await loanApi.returnBook({ loanId: selectedTransaction });

            setFine(result.fine || 0);
            addToast(
                result.fine > 0
                    ? `Book returned. Fine: ₹${result.fine}`
                    : 'Book returned successfully',
                result.fine > 0 ? 'warning' : 'success'
            );

            if (onReturnSuccess) onReturnSuccess();
            // Don't close immediately if there is a fine to show
            if (!result.fine || result.fine === 0) {
                handleClose();
            }
        } catch (error) {
            console.error('Return failed:', error);
            addToast(error.response?.data?.message || 'Failed to return book', 'error');
            setIsProcessing(false);
        }
    };

    const handleClose = () => {
        setFine(null);
        setSelectedTransaction('');
        setIsProcessing(false);
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={handleClose} title="Return Book">
            {fine !== null ? (
                <div className="text-center space-y-4">
                    <div className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ${fine > 0 ? 'bg-red-100' : 'bg-green-100'}`}>
                        <span className={`text-2xl font-bold ${fine > 0 ? 'text-red-600' : 'text-green-600'}`}>
                            {fine > 0 ? '₹' : '✓'}
                        </span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">
                        {fine > 0 ? 'Fine Due' : 'Returned Successfully'}
                    </h3>
                    {fine > 0 && (
                        <p className="text-gray-600">
                            This book is overdue. Please collect a fine of <strong className="text-red-600">₹{fine}</strong> from the member.
                        </p>
                    )}
                    <Button onClick={handleClose} className="w-full">
                        {fine > 0 ? 'Mark Fine as Paid & Close' : 'Close'}
                    </Button>
                </div>
            ) : (
                <form onSubmit={handleReturn} className="space-y-4">
                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Select Issued Book
                        </label>
                        <select
                            required
                            value={selectedTransaction}
                            onChange={(e) => setSelectedTransaction(e.target.value)}
                            className="w-full rounded-lg border border-gray-300 p-2.5 focus:border-primary-500 focus:ring-primary-500"
                            disabled={loading}
                        >
                            <option value="">{loading ? 'Loading...' : 'Choose a transaction...'}</option>
                            {activeIssues.map((t) => {
                                const bookTitle = t.book?.title || t.bookTitle || 'Unknown Book';
                                const memberName = t.member?.name || t.memberName || 'Unknown Member';
                                return (
                                    <option key={t._id || t.id} value={t._id || t.id}>
                                        {bookTitle} - {memberName} (Due: {new Date(t.dueDate).toLocaleDateString()})
                                    </option>
                                );
                            })}
                        </select>
                    </div>

                    {!loading && activeIssues.length === 0 && (
                        <p className="text-sm text-gray-500 text-center py-2">
                            No books are currently issued.
                        </p>
                    )}

                    <div className="flex justify-end gap-3 pt-2">
                        <Button variant="secondary" type="button" onClick={handleClose}>
                            Cancel
                        </Button>
                        <Button type="submit" isLoading={isProcessing} disabled={!selectedTransaction || loading}>
                            Confirm Return
                        </Button>
                    </div>
                </form>
            )}
        </Modal>
    );
};

export default ReturnBookModal;
