import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Plus, Mail, Calendar, BookOpen, Loader2 } from 'lucide-react';
import * as memberApi from '../api/members';
import Button from '../components/UI/Button';
import Badge from '../components/UI/Badge';

const Members = () => {
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchMembers = async () => {
            setLoading(true);
            try {
                const params = {};
                if (searchTerm) params.search = searchTerm;

                const data = await memberApi.getMembers(params);
                setMembers(Array.isArray(data) ? data : data.members || []);
            } catch (error) {
                console.error('Failed to fetch members:', error);
            } finally {
                setLoading(false);
            }
        };

        const timeoutId = setTimeout(() => {
            fetchMembers();
        }, 300);

        return () => clearTimeout(timeoutId);
    }, [searchTerm]);

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Members</h1>
                    <p className="text-gray-500">View and manage library members</p>
                </div>
                <div className="flex flex-col gap-2 sm:flex-row">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search members..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="h-10 w-full rounded-lg border border-gray-200 bg-white pl-10 pr-4 text-sm focus:border-primary-500 focus:ring-primary-500 sm:w-64"
                        />
                    </div>
                    <Link to="/members/add">
                        <Button>
                            <Plus className="mr-2 h-4 w-4" /> Add Member
                        </Button>
                    </Link>
                </div>
            </div>

            {loading ? (
                <div className="flex h-64 items-center justify-center">
                    <Loader2 className="h-8 w-8 animate-spin text-primary-600" />
                </div>
            ) : members.length === 0 ? (
                <div className="flex h-64 flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-200 bg-gray-50 text-center">
                    <p className="text-gray-500">No members found matching your criteria.</p>
                </div>
            ) : (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {members.map((member, index) => (
                        <motion.div
                            key={member._id || member.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex flex-col rounded-xl bg-white p-6 shadow-sm border border-gray-100 transition-shadow hover:shadow-md"
                        >
                            <div className="flex items-center gap-4 mb-4">
                                <img
                                    src={member.avatar || `https://ui-avatars.com/api/?name=${member.name}&background=random&color=fff`}
                                    alt={member.name}
                                    className="h-14 w-14 rounded-full border-2 border-white shadow-sm"
                                />
                                <div>
                                    <h3 className="font-semibold text-gray-900">{member.name}</h3>
                                    <Badge variant={member.role === 'Student' ? 'blue' : 'purple'}>
                                        {member.role}
                                    </Badge>
                                </div>
                            </div>

                            <div className="mt-auto space-y-3 pt-4 border-t border-gray-50">
                                <div className="flex items-center text-sm text-gray-500">
                                    <Mail className="mr-2 h-4 w-4 text-gray-400" />
                                    <span className="truncate">{member.email}</span>
                                </div>
                                <div className="flex items-center text-sm text-gray-500">
                                    <Calendar className="mr-2 h-4 w-4 text-gray-400" />
                                    <span>Joined {new Date(member.joinDate || member.createdAt || Date.now()).toLocaleDateString()}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center text-sm text-gray-500">
                                        <BookOpen className="mr-2 h-4 w-4 text-gray-400" />
                                        <span>History: {member.history?.length || 0} Books</span>
                                    </div>
                                    <Link
                                        to={`/members/${member._id || member.id}`}
                                        className="text-sm font-medium text-primary-600 hover:text-primary-700"
                                    >
                                        View Profile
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

export default Members;
