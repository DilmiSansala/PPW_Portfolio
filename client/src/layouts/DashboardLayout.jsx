import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { LogOut, Home, User, BookOpen, Briefcase, FileText, Award, Eye } from 'lucide-react';

const DashboardLayout = () => {
    const { logout, user } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const navItems = [
        { name: 'Dashboard', path: '/app', icon: Home },
        { name: 'Introduction', path: '/app/intro', icon: User },
        { name: 'Reflection', path: '/app/reflection', icon: BookOpen },
        { name: 'Career Plan', path: '/app/career-plan', icon: Briefcase },
        { name: 'CV Builder', path: '/app/cv', icon: FileText },
        { name: 'Certificates', path: '/app/certificates', icon: Award },
        { name: 'Preview', path: '/app/preview', icon: Eye },
    ];

    return (
        <div className="flex h-screen bg-gray-50">
            <aside className="w-64 bg-white border-r">
                <div className="p-6">
                    <h1 className="text-2xl font-bold text-blue-600">PPW Builder</h1>
                    <p className="text-sm text-gray-500 mt-1">Hello, {user?.name}</p>
                </div>
                <nav className="mt-6">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = location.pathname === item.path;
                        return (
                            <Link
                                key={item.name}
                                to={item.path}
                                className={`flex items-center px-6 py-3 text-sm font-medium ${isActive ? 'text-blue-600 bg-blue-50 border-r-4 border-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}
                            >
                                <Icon className="w-5 h-5 mr-3" />
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>
                <div className="absolute bottom-0 w-64 p-4 border-t">
                    <button
                        onClick={handleLogout}
                        className="flex items-center w-full px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-md"
                    >
                        <LogOut className="w-5 h-5 mr-3" />
                        Logout
                    </button>
                </div>
            </aside>
            <main className="flex-1 overflow-y-auto bg-gray-50 p-8">
                <Outlet />
            </main>
        </div>
    );
};

export default DashboardLayout;
