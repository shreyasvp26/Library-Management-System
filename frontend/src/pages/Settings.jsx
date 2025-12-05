import { useState } from 'react';
import { Save, Bell, Lock, Globe, Moon } from 'lucide-react';
import Button from '../components/UI/Button';
import Card from '../components/UI/Card';
import { useToast } from '../components/UI/Toast';

const Settings = () => {
    const { addToast } = useToast();
    const [isLoading, setIsLoading] = useState(false);

    const handleSave = () => {
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            addToast('Settings saved successfully', 'success');
        }, 1000);
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
                <p className="text-gray-500">Manage library configuration and preferences</p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                <div className="space-y-1">
                    <h3 className="font-medium text-gray-900">General Settings</h3>
                    <p className="text-sm text-gray-500">Configure basic library parameters.</p>
                </div>
                <Card className="md:col-span-2 p-6 space-y-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Library Name</label>
                            <input type="text" defaultValue="Libra Central Library" className="w-full rounded-lg border-gray-300 border p-2.5" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Currency</label>
                            <select className="w-full rounded-lg border-gray-300 border p-2.5">
                                <option>INR (₹)</option>
                                <option>USD ($)</option>
                                <option>EUR (€)</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Fine per Day</label>
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">₹</span>
                                <input type="number" defaultValue="10" className="w-full rounded-lg border-gray-300 border p-2.5 pl-8" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Loan Period (Days)</label>
                            <input type="number" defaultValue="14" className="w-full rounded-lg border-gray-300 border p-2.5" />
                        </div>
                    </div>
                </Card>
            </div>

            <div className="border-t border-gray-200 pt-6 grid gap-6 md:grid-cols-3">
                <div className="space-y-1">
                    <h3 className="font-medium text-gray-900">Notifications</h3>
                    <p className="text-sm text-gray-500">Manage email alerts and notifications.</p>
                </div>
                <Card className="md:col-span-2 p-6 space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                                <Bell className="h-5 w-5" />
                            </div>
                            <div>
                                <p className="font-medium text-gray-900">Email Notifications</p>
                                <p className="text-sm text-gray-500">Receive emails for overdue books.</p>
                            </div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" className="sr-only peer" defaultChecked />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                        </label>
                    </div>
                </Card>
            </div>

            <div className="flex justify-end pt-4">
                <Button onClick={handleSave} isLoading={isLoading}>
                    <Save className="mr-2 h-4 w-4" /> Save Changes
                </Button>
            </div>
        </div>
    );
};

export default Settings;
