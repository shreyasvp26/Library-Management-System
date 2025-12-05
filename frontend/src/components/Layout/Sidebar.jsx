import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, BookOpen, Users, LogOut, Library, BarChart2, Settings, Activity } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import clsx from 'clsx';

const Sidebar = () => {
    const { pathname } = useLocation();
    const { logout } = useAuth();

    const links = [
        { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
        { name: 'Books', path: '/books', icon: BookOpen },
        { name: 'Members', path: '/members', icon: Users },
        { name: 'Reports', path: '/reports', icon: BarChart2 },
        { name: 'Activity', path: '/activity', icon: Activity },
        { name: 'Settings', path: '/settings', icon: Settings },
    ];

    return (
        <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-gray-200 bg-white transition-transform">
            <div className="flex h-full flex-col px-3 py-4">
                <div className="mb-10 flex items-center pl-2.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-600 text-white">
                        <Library size={24} />
                    </div>
                    <span className="ml-3 self-center whitespace-nowrap text-xl font-bold text-gray-900">
                        Libra
                    </span>
                </div>

                <ul className="space-y-2 font-medium">
                    {links.map((link) => {
                        const Icon = link.icon;
                        const isActive = pathname === link.path || pathname.startsWith(`${link.path}/`);
                        return (
                            <li key={link.path}>
                                <Link
                                    to={link.path}
                                    className={clsx(
                                        'flex items-center rounded-lg p-3 transition-colors group',
                                        isActive
                                            ? 'bg-primary-50 text-primary-600'
                                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                    )}
                                >
                                    <Icon
                                        className={clsx(
                                            'h-5 w-5 flex-shrink-0 transition duration-75',
                                            isActive ? 'text-primary-600' : 'text-gray-400 group-hover:text-gray-900'
                                        )}
                                    />
                                    <span className="ml-3">{link.name}</span>
                                </Link>
                            </li>
                        );
                    })}
                </ul>

                <div className="mt-auto border-t border-gray-200 pt-4">
                    <button
                        onClick={logout}
                        className="flex w-full items-center rounded-lg p-3 text-gray-600 transition-colors hover:bg-red-50 hover:text-red-600 group"
                    >
                        <LogOut className="h-5 w-5 flex-shrink-0 text-gray-400 transition duration-75 group-hover:text-red-600" />
                        <span className="ml-3">Sign Out</span>
                    </button>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
