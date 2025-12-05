import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, Loader2 } from 'lucide-react';
import * as memberApi from '../api/members';
import { useToast } from '../components/UI/Toast';
import Button from '../components/UI/Button';

const MemberForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToast } = useToast();
    const isEditMode = !!id;

    const [isLoading, setIsLoading] = useState(false);
    const [isFetching, setIsFetching] = useState(isEditMode);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        role: 'Student',
        joinDate: new Date().toISOString().split('T')[0],
    });

    useEffect(() => {
        if (isEditMode) {
            const fetchMember = async () => {
                try {
                    const member = await memberApi.getMember(id);
                    setFormData({
                        name: member.name,
                        email: member.email,
                        role: member.role,
                        joinDate: member.joinDate ? member.joinDate.split('T')[0] : new Date().toISOString().split('T')[0],
                    });
                } catch (error) {
                    console.error('Failed to fetch member:', error);
                    addToast('Failed to load member details', 'error');
                    navigate('/members');
                } finally {
                    setIsFetching(false);
                }
            };
            fetchMember();
        }
    }, [id, isEditMode, navigate, addToast]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            if (isEditMode) {
                await memberApi.updateMember(id, formData);
                addToast('Member updated successfully', 'success');
            } else {
                await memberApi.createMember(formData);
                addToast('Member added successfully', 'success');
            }
            navigate('/members');
        } catch (error) {
            console.error('Save failed:', error);
            addToast(error.response?.data?.message || 'Failed to save member', 'error');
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
                        {isEditMode ? 'Edit Member' : 'Add New Member'}
                    </h1>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 rounded-xl bg-white p-6 shadow-sm border border-gray-100">
                <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Full Name</label>
                        <input
                            type="text"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full rounded-lg border border-gray-300 p-2.5 focus:border-primary-500 focus:ring-primary-500"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Email Address</label>
                        <input
                            type="email"
                            name="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full rounded-lg border border-gray-300 p-2.5 focus:border-primary-500 focus:ring-primary-500"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Role</label>
                        <select
                            name="role"
                            required
                            value={formData.role}
                            onChange={handleChange}
                            className="w-full rounded-lg border border-gray-300 p-2.5 focus:border-primary-500 focus:ring-primary-500"
                        >
                            <option value="Student">Student</option>
                            <option value="Faculty">Faculty</option>
                            <option value="Staff">Staff</option>
                            <option value="Alumni">Alumni</option>
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Join Date</label>
                        <input
                            type="date"
                            name="joinDate"
                            required
                            value={formData.joinDate}
                            onChange={handleChange}
                            className="w-full rounded-lg border border-gray-300 p-2.5 focus:border-primary-500 focus:ring-primary-500"
                        />
                    </div>
                </div>

                <div className="flex justify-end pt-4">
                    <Button type="submit" isLoading={isLoading}>
                        <Save className="mr-2 h-4 w-4" />
                        {isEditMode ? 'Update Member' : 'Save Member'}
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default MemberForm;
