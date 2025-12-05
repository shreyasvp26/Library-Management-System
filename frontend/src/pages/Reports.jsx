import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart, PieChart, Download, Loader2 } from 'lucide-react';
import * as reportApi from '../api/reports';
import Button from '../components/UI/Button';
import Card from '../components/UI/Card';

const Reports = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchReports = async () => {
            try {
                // Fetch stats and charts data
                // Assuming getStats returns { totalBooks, issuedBooks, etc. }
                // and we might need a separate endpoint for charts if not included
                // For now, let's assume getStats returns everything or we mock charts based on stats
                const data = await reportApi.getStats();
                setStats(data);
            } catch (error) {
                console.error('Failed to fetch reports:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchReports();
    }, []);

    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary-600" />
            </div>
        );
    }

    // Mock chart data if not provided by API yet
    const monthlyCirculation = stats?.monthlyCirculation || [65, 40, 75, 55, 80, 95, 60];
    const categoryDistribution = stats?.categoryDistribution || {
        Fiction: 30,
        'Non-Fiction': 20,
        'Sci-Fi': 15,
        History: 10,
        Other: 25
    };
    const mostIssuedBooks = stats?.mostIssuedBooks || [];

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
                    <p className="text-gray-500">View library performance and statistics</p>
                </div>
                <Button variant="secondary">
                    <Download className="mr-2 h-4 w-4" /> Export CSV
                </Button>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                <Card className="p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-semibold text-gray-900">Monthly Circulation</h3>
                        <BarChart className="h-5 w-5 text-gray-400" />
                    </div>
                    <div className="h-64 flex items-end justify-between gap-2 px-4">
                        {monthlyCirculation.map((height, i) => (
                            <div key={i} className="w-full bg-primary-100 rounded-t-lg relative group">
                                <div
                                    className="absolute bottom-0 left-0 right-0 bg-primary-500 rounded-t-lg transition-all duration-500"
                                    style={{ height: `${height}%` }}
                                />
                                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-gray-500">
                                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]}
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>

                <Card className="p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-semibold text-gray-900">Book Categories</h3>
                        <PieChart className="h-5 w-5 text-gray-400" />
                    </div>
                    <div className="h-64 flex items-center justify-center">
                        <div className="relative h-48 w-48 rounded-full border-[16px] border-primary-500 border-r-purple-500 border-b-green-500 border-l-orange-500">
                            <div className="absolute inset-0 flex items-center justify-center flex-col">
                                <span className="text-3xl font-bold text-gray-900">{stats?.totalBooks || 0}</span>
                                <span className="text-xs text-gray-500">Total Books</span>
                            </div>
                        </div>
                    </div>
                    <div className="mt-6 flex justify-center gap-4 text-xs text-gray-500 flex-wrap">
                        {Object.keys(categoryDistribution).map((cat, i) => (
                            <div key={cat} className="flex items-center">
                                <div className={`w-2 h-2 rounded-full mr-1 ${['bg-primary-500', 'bg-purple-500', 'bg-green-500', 'bg-orange-500', 'bg-gray-500'][i % 5]}`} />
                                {cat}
                            </div>
                        ))}
                    </div>
                </Card>
            </div>

            <Card className="overflow-hidden">
                <div className="p-6 border-b border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900">Most Issued Books</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-gray-500">
                        <thead className="bg-gray-50 text-xs uppercase text-gray-700">
                            <tr>
                                <th className="px-6 py-3">Book Title</th>
                                <th className="px-6 py-3">Author</th>
                                <th className="px-6 py-3">Category</th>
                                <th className="px-6 py-3">Total Issues</th>
                            </tr>
                        </thead>
                        <tbody>
                            {mostIssuedBooks.length > 0 ? mostIssuedBooks.map((book, i) => (
                                <tr key={i} className="border-b last:border-0 hover:bg-gray-50">
                                    <td className="px-6 py-4 font-medium text-gray-900">{book.title}</td>
                                    <td className="px-6 py-4">{book.author}</td>
                                    <td className="px-6 py-4">
                                        <span className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-800">
                                            {book.category}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 font-medium text-primary-600">{book.issueCount}</td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="4" className="px-6 py-4 text-center text-gray-500">No data available</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};

export default Reports;
