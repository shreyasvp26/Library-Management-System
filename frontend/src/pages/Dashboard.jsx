import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Users, CheckCircle, Clock, RotateCcw, Loader2 } from 'lucide-react';
import * as reportApi from '../api/reports';
import * as bookApi from '../api/books';
import * as memberApi from '../api/members';
import ReturnBookModal from '../components/ReturnBookModal';
import Button from '../components/UI/Button';

const StatCard = ({ title, value, icon: Icon, color, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay, duration: 0.4 }}
        className="rounded-xl bg-white p-6 shadow-sm border border-gray-100"
    >
        <div className="flex items-center justify-between">
            <div>
                <p className="text-sm font-medium text-gray-500">{title}</p>
                <p className="mt-2 text-3xl font-bold text-gray-900">{value}</p>
            </div>
            <div className={`rounded-lg p-3 ${color}`}>
                <Icon className="h-6 w-6 text-white" />
            </div>
        </div>
    </motion.div>
);

const Dashboard = () => {
    const [isReturnModalOpen, setIsReturnModalOpen] = useState(false);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        totalBooks: 0,
        availableBooks: 0,
        issuedBooks: 0,
        totalMembers: 0
    });
    const [recentBooks, setRecentBooks] = useState([]);
    const [recentMembers, setRecentMembers] = useState([]);

    const fetchData = async () => {
        try {
            const [statsData, booksData, membersData] = await Promise.all([
                reportApi.getStats(),
                bookApi.getBooks({ limit: 3, sort: 'desc' }), // Assuming API supports limit/sort
                memberApi.getMembers({ limit: 3, sort: 'desc' })
            ]);

            setStats(statsData);
            setRecentBooks(Array.isArray(booksData) ? booksData.slice(0, 3) : booksData.books?.slice(0, 3) || []);
            setRecentMembers(Array.isArray(membersData) ? membersData.slice(0, 3) : membersData.members?.slice(0, 3) || []);
        } catch (error) {
            console.error('Failed to fetch dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary-600" />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                    <p className="text-gray-500">Overview of your library statistics</p>
                </div>
                <Button onClick={() => setIsReturnModalOpen(true)}>
                    <RotateCcw className="mr-2 h-4 w-4" /> Return Book
                </Button>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                <StatCard
                    title="Total Books"
                    value={stats.totalBooks}
                    icon={BookOpen}
                    color="bg-blue-500"
                    delay={0}
                />
                <StatCard
                    title="Available Books"
                    value={stats.availableBooks}
                    icon={CheckCircle}
                    color="bg-green-500"
                    delay={0.1}
                />
                <StatCard
                    title="Issued Books"
                    value={stats.issuedBooks}
                    icon={Clock}
                    color="bg-orange-500"
                    delay={0.2}
                />
                <StatCard
                    title="Total Members"
                    value={stats.totalMembers}
                    icon={Users}
                    color="bg-purple-500"
                    delay={0.3}
                />
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="rounded-xl bg-white p-6 shadow-sm border border-gray-100"
                >
                    <h3 className="mb-4 text-lg font-semibold text-gray-900">Recently Added Books</h3>
                    <div className="space-y-4">
                        {recentBooks.map((book) => (
                            <div key={book._id || book.id} className="flex items-center gap-4 border-b border-gray-50 pb-4 last:border-0 last:pb-0">
                                <img
                                    src={book.image || 'https://via.placeholder.com/150'}
                                    alt={book.title}
                                    className="h-16 w-12 rounded object-cover shadow-sm"
                                />
                                <div>
                                    <h4 className="font-medium text-gray-900">{book.title}</h4>
                                    <p className="text-sm text-gray-500">{book.author}</p>
                                </div>
                                <div className={`ml-auto rounded-full px-2.5 py-0.5 text-xs font-medium ${book.availableCopies > 0 ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'
                                    }`}>
                                    {book.availableCopies > 0 ? 'Available' : 'Out of Stock'}
                                </div>
                            </div>
                        ))}
                        {recentBooks.length === 0 && <p className="text-gray-500 text-sm">No books found.</p>}
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="rounded-xl bg-white p-6 shadow-sm border border-gray-100"
                >
                    <h3 className="mb-4 text-lg font-semibold text-gray-900">Recent Members</h3>
                    <div className="space-y-4">
                        {recentMembers.map((member) => (
                            <div key={member._id || member.id} className="flex items-center gap-4 border-b border-gray-50 pb-4 last:border-0 last:pb-0">
                                <img
                                    src={member.avatar || `https://ui-avatars.com/api/?name=${member.name}&background=random&color=fff`}
                                    alt={member.name}
                                    className="h-10 w-10 rounded-full"
                                />
                                <div>
                                    <h4 className="font-medium text-gray-900">{member.name}</h4>
                                    <p className="text-sm text-gray-500">{member.email}</p>
                                </div>
                                <div className="ml-auto text-sm text-gray-500">
                                    Joined {new Date(member.joinDate || member.createdAt || Date.now()).toLocaleDateString()}
                                </div>
                            </div>
                        ))}
                        {recentMembers.length === 0 && <p className="text-gray-500 text-sm">No members found.</p>}
                    </div>
                </motion.div>
            </div>

            <ReturnBookModal
                isOpen={isReturnModalOpen}
                onClose={() => setIsReturnModalOpen(false)}
                onReturnSuccess={() => {
                    fetchData(); // Refresh stats on return
                }}
            />
        </div>
    );
};

export default Dashboard;
