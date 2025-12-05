import { useState, useEffect } from 'react';
import { Clock, PlusCircle, Edit, Trash2, BookOpen, UserPlus, FileText, Loader2 } from 'lucide-react';
import * as reportApi from '../api/reports';
import Card from '../components/UI/Card';

const ActivityLogs = () => {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchLogs = async () => {
            try {
                const data = await reportApi.getLogs();
                setLogs(Array.isArray(data) ? data : data.logs || []);
            } catch (error) {
                console.error('Failed to fetch activity logs:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchLogs();
    }, []);

    const getIcon = (action) => {
        if (!action) return FileText;
        if (action.includes('ADD')) return PlusCircle;
        if (action.includes('UPDATE')) return Edit;
        if (action.includes('DELETE')) return Trash2;
        if (action.includes('ISSUE')) return BookOpen;
        if (action.includes('RETURN')) return Clock;
        return FileText;
    };

    const getColor = (action) => {
        if (!action) return 'text-gray-600 bg-gray-50';
        if (action.includes('ADD')) return 'text-green-600 bg-green-50';
        if (action.includes('UPDATE')) return 'text-blue-600 bg-blue-50';
        if (action.includes('DELETE')) return 'text-red-600 bg-red-50';
        if (action.includes('ISSUE')) return 'text-orange-600 bg-orange-50';
        if (action.includes('RETURN')) return 'text-purple-600 bg-purple-50';
        return 'text-gray-600 bg-gray-50';
    };

    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary-600" />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Activity Logs</h1>
                <p className="text-gray-500">Track all system activities and transactions</p>
            </div>

            <Card className="overflow-hidden">
                {logs.length > 0 ? (
                    <div className="divide-y divide-gray-100">
                        {logs.map((log) => {
                            const Icon = getIcon(log.action);
                            const colorClass = getColor(log.action);

                            return (
                                <div key={log._id || log.id} className="p-4 hover:bg-gray-50 transition-colors flex items-start gap-4">
                                    <div className={`p-2 rounded-lg ${colorClass}`}>
                                        <Icon className="h-5 w-5" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between">
                                            <p className="font-medium text-gray-900">{log.action?.replace(/_/g, ' ') || 'Unknown Action'}</p>
                                            <span className="text-xs text-gray-400">
                                                {new Date(log.timestamp || log.createdAt).toLocaleString()}
                                            </span>
                                        </div>
                                        <p className="text-sm text-gray-600 mt-1">{log.details || log.description}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <div className="text-center py-12">
                        <div className="mx-auto h-12 w-12 text-gray-300 mb-3">
                            <Clock className="h-full w-full" />
                        </div>
                        <h3 className="text-lg font-medium text-gray-900">No Activity Yet</h3>
                        <p className="text-gray-500">System activities will appear here.</p>
                    </div>
                )}
            </Card>
        </div>
    );
};

export default ActivityLogs;
