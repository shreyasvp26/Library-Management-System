import { useAuth } from '../../context/AuthContext';
import { Bell, Search } from 'lucide-react';

const Topbar = () => {
    const { user } = useAuth();

    return (
        <header className="fixed left-0 right-0 top-0 z-30 ml-64 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-6">
            <div className="flex items-center">
                <div className="relative hidden md:block">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                        <Search className="h-4 w-4 text-gray-400" />
                    </div>
                    <input
                        type="text"
                        className="block w-64 rounded-lg border border-gray-200 bg-gray-50 p-2 pl-10 text-sm text-gray-900 focus:border-primary-500 focus:ring-primary-500"
                        placeholder="Search..."
                    />
                </div>
            </div>

            <div className="flex items-center gap-4">
                <button className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900">
                    <Bell className="h-5 w-5" />
                </button>
                <div className="flex items-center gap-3 border-l border-gray-200 pl-4">
                    <div className="text-right hidden sm:block">
                        <div className="text-sm font-medium text-gray-900">{user?.name}</div>
                        <div className="text-xs text-gray-500">{user?.role}</div>
                    </div>
                    <div className="h-8 w-8 overflow-hidden rounded-full bg-primary-100">
                        <img
                            src={`https://ui-avatars.com/api/?name=${user?.name}&background=0ea5e9&color=fff`}
                            alt="User avatar"
                            className="h-full w-full object-cover"
                        />
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Topbar;
