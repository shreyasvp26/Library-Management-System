import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Mail, Calendar, BookOpen, Edit, Trash2, AlertTriangle, Clock, Loader2 } from 'lucide-react';
import * as memberApi from '../api/members';
import * as loanApi from '../api/loans';
import { useToast } from '../components/UI/Toast';
import Button from '../components/UI/Button';
import Badge from '../components/UI/Badge';
import Modal from '../components/UI/Modal';

const MemberDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToast } = useToast();

    const [member, setMember] = useState(null);
    const [loans, setLoans] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Fetch member details and their loans
                // Assuming getLoans supports filtering by memberId
                const [memberData, loansData] = await Promise.all([
                    memberApi.getMember(id),
                    loanApi.getLoans({ memberId: id })
                ]);
                setMember(memberData);
                setLoans(Array.isArray(loansData) ? loansData : loansData.loans || []);
            } catch (error) {
                console.error('Failed to fetch data:', error);
                addToast('Failed to load member details', 'error');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [id, addToast]);

    const handleDelete = async () => {
        try {
            await memberApi.deleteMember(id);
            addToast('Member deleted successfully', 'success');
            navigate('/members');
        } catch (error) {
            console.error('Delete failed:', error);
            addToast('Failed to delete member', 'error');
        }
    };

    const handleReturn = async (loanId) => {
        if (!window.confirm('Are you sure you want to return this book?')) return;

        try {
            await loanApi.returnBook({ loanId });
            addToast('Book returned successfully', 'success');

            // Refresh loans
            const updatedLoans = await loanApi.getLoans({ memberId: id });
            setLoans(Array.isArray(updatedLoans) ? updatedLoans : updatedLoans.loans || []);
        } catch (error) {
            console.error('Return failed:', error);
            addToast(error.response?.data?.message || 'Failed to return book', 'error');
        }
    };

    const handleRenew = async (loanId) => {
        try {
            await loanApi.renewBook({ loanId });
            addToast('Book renewed successfully (+14 days)', 'success');

            // Refresh loans
            const updatedLoans = await loanApi.getLoans({ memberId: id });
            setLoans(Array.isArray(updatedLoans) ? updatedLoans : updatedLoans.loans || []);
        } catch (error) {
            console.error('Renew failed:', error);
            addToast(error.response?.data?.message || 'Failed to renew book', 'error');
        }
    };

    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary-600" />
            </div>
        );
    }

    if (!member) {
        return <div className="text-center py-10">Member not found</div>;
    }

    const activeLoans = loans.filter(t => t.status === 'Issued');

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
                <button
                    onClick={() => navigate('/members')}
                    className="flex items-center text-sm text-gray-500 hover:text-gray-900"
                >
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back to Members
                </button>
                <div className="flex gap-2">
                    <Link to={`/members/edit/${member._id || member.id}`}>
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
                <div className="bg-primary-600 h-32"></div>
                <div className="px-8 pb-8">
                    <div className="relative -mt-16 mb-6">
                        <img
                            src={member.avatar || `https://ui-avatars.com/api/?name=${member.name}&background=random&color=fff`}
                            alt={member.name}
                            className="h-32 w-32 rounded-full border-4 border-white shadow-md bg-white"
                        />
                    </div>

                    <div className="flex items-start justify-between">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">{member.name}</h1>
                            <p className="text-gray-500">{member.role}</p>
                        </div>
                        <div className="text-right">
                            <Badge variant={activeLoans.length > 0 ? 'yellow' : 'green'}>
                                {activeLoans.length > 0 ? `${activeLoans.length} Active Loans` : 'No Active Loans'}
                            </Badge>
                        </div>
                    </div>

                    <div className="mt-8 grid gap-6 sm:grid-cols-3">
                        <div className="flex items-center p-4 rounded-lg bg-gray-50">
                            <Mail className="h-5 w-5 text-gray-400 mr-3" />
                            <div>
                                <p className="text-sm font-medium text-gray-500">Email Address</p>
                                <p className="text-gray-900 truncate max-w-[150px]" title={member.email}>{member.email}</p>
                            </div>
                        </div>
                        <div className="flex items-center p-4 rounded-lg bg-gray-50">
                            <Calendar className="h-5 w-5 text-gray-400 mr-3" />
                            <div>
                                <p className="text-sm font-medium text-gray-500">Member Since</p>
                                <p className="text-gray-900">{new Date(member.joinDate || member.createdAt || Date.now()).toLocaleDateString()}</p>
                            </div>
                        </div>
                        <div className="flex items-center p-4 rounded-lg bg-gray-50">
                            <BookOpen className="h-5 w-5 text-gray-400 mr-3" />
                            <div>
                                <p className="text-sm font-medium text-gray-500">Total Borrowed</p>
                                <p className="text-gray-900">{loans.length} Books</p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Borrowing History</h3>
                        {loans.length > 0 ? (
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm text-gray-500">
                                    <thead className="bg-gray-50 text-xs uppercase text-gray-700">
                                        <tr>
                                            <th className="px-6 py-3">Book</th>
                                            <th className="px-6 py-3">Issued Date</th>
                                            <th className="px-6 py-3">Due Date</th>
                                            <th className="px-6 py-3">Status</th>
                                            <th className="px-6 py-3">Fine</th>
                                            <th className="px-6 py-3">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {loans.map((t) => {
                                            // Handle populated book or just bookId
                                            const bookTitle = t.book?.title || t.bookTitle || 'Unknown Book';
                                            return (
                                                <tr key={t._id || t.id} className="border-b bg-white hover:bg-gray-50">
                                                    <td className="px-6 py-4 font-medium text-gray-900">
                                                        {bookTitle}
                                                    </td>
                                                    <td className="px-6 py-4">{new Date(t.issueDate).toLocaleDateString()}</td>
                                                    <td className="px-6 py-4">{new Date(t.dueDate).toLocaleDateString()}</td>
                                                    <td className="px-6 py-4">
                                                        <Badge variant={t.status === 'Returned' ? 'green' : 'yellow'}>
                                                            {t.status}
                                                        </Badge>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        {t.fine > 0 ? <span className="text-red-600 font-medium">₹{t.fine}</span> : '-'}
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        {t.status === 'Issued' && (
                                                            <div className="flex gap-2">
                                                                <button
                                                                    onClick={() => handleRenew(t._id || t.id)}
                                                                    className="text-primary-600 hover:text-primary-800 font-medium text-sm"
                                                                >
                                                                    Renew
                                                                </button>
                                                                <button
                                                                    onClick={() => handleReturn(t._id || t.id)}
                                                                    className="text-orange-600 hover:text-orange-800 font-medium text-sm"
                                                                >
                                                                    Return
                                                                </button>
                                                            </div>
                                                        )}
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <div className="text-center py-8 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                                <Clock className="mx-auto h-8 w-8 text-gray-400 mb-2" />
                                <p className="text-gray-500">No borrowing history found.</p>
                            </div>
                        )}
                    </div>
                </div>
            </motion.div>

            {/* Delete Confirmation Modal */}
            <Modal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                title="Delete Member"
                size="sm"
            >
                <div className="space-y-4">
                    <div className="flex items-center gap-3 text-red-600 bg-red-50 p-3 rounded-lg">
                        <AlertTriangle className="h-5 w-5" />
                        <p className="text-sm font-medium">This action cannot be undone.</p>
                    </div>
                    <p className="text-gray-600">
                        Are you sure you want to delete <strong>{member.name}</strong>?
                    </p>
                    <div className="flex justify-end gap-3 pt-2">
                        <Button variant="secondary" onClick={() => setIsDeleteModalOpen(false)}>
                            Cancel
                        </Button>
                        <Button variant="danger" onClick={handleDelete}>
                            Delete Member
                        </Button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default MemberDetails;
