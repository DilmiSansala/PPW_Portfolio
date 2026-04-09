import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { User, BookOpen, Briefcase, FileText, Award } from 'lucide-react';

const DashboardPage = () => {
    const [portfolio, setPortfolio] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPortfolio = async () => {
            try {
                const response = await api.get('/portfolio');
                setPortfolio(response.data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchPortfolio();
    }, []);

    if (loading) return <div>Loading...</div>;

    const sections = [
        { name: 'Introduction', path: '/app/intro', icon: User, complete: !!portfolio?.intro?.fullName },
        { name: 'Reflection', path: '/app/reflection', icon: BookOpen, complete: !!portfolio?.reflection?.learnedTopics },
        { name: 'Career Plan', path: '/app/career-plan', icon: Briefcase, complete: portfolio?.careerPlan?.shortTermGoals?.length > 0 },
        { name: 'CV Builder', path: '/app/cv', icon: FileText, complete: !!portfolio?.cv?.summary },
        { name: 'Certificates', path: '/app/certificates', icon: Award, complete: portfolio?.certificates?.length > 0 },
    ];

    const completedCount = sections.filter(s => s.complete).length;
    const progress = Math.round((completedCount / sections.length) * 100);

    const handleSeedData = async () => {
        try {
            await api.post('/seed/dilmi');
            const response = await api.get('/portfolio');
            setPortfolio(response.data);
            alert("Demo data for Dilmi Sansala loaded successfully!");
        } catch (error) {
            console.error(error);
            alert("Failed to load demo data");
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-900">Portfolio Dashboard</h1>
                <button
                    onClick={handleSeedData}
                    className="px-4 py-2 bg-indigo-600 text-white rounded shadow text-sm hover:bg-indigo-700 font-medium"
                >
                    Load Dilmi's Demo Data
                </button>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border mb-8">
                <h2 className="text-lg font-medium text-gray-900 mb-2">Completion Progress ({progress}%)</h2>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sections.map(section => {
                    const Icon = section.icon;
                    return (
                        <Link key={section.name} to={section.path} className="bg-white p-6 rounded-lg shadow-sm border hover:shadow-md transition block">
                            <div className="flex items-center justify-between mb-4">
                                <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
                                    <Icon className="w-6 h-6" />
                                </div>
                                {section.complete ? (
                                    <span className="px-2 py-1 text-xs font-medium text-green-700 bg-green-100 rounded-full">Completed</span>
                                ) : (
                                    <span className="px-2 py-1 text-xs font-medium text-yellow-700 bg-yellow-100 rounded-full">Pending</span>
                                )}
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900">{section.name}</h3>
                            <p className="text-sm text-gray-500 mt-2">Manage your {section.name.toLowerCase()} section.</p>
                        </Link>
                    )
                })}
            </div>
        </div>
    );
};

export default DashboardPage;
