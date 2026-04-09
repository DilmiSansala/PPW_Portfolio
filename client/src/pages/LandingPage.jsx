import { Link } from 'react-router-dom';

const LandingPage = () => {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center p-6">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">IT4070 PPW Portfolio Builder</h1>
            <p className="text-lg text-gray-600 max-w-2xl text-center mb-8">
                Build a clean, professional web application that helps you create, edit, preview, and export the IT4070 PPW Portfolio required for module submission.
            </p>
            <div className="flex gap-4">
                <Link to="/login" className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium transition">
                    Login
                </Link>
                <Link to="/register" className="px-6 py-3 bg-white text-blue-600 border border-blue-600 rounded-md hover:bg-blue-50 font-medium transition">
                    Register
                </Link>
            </div>
        </div>
    );
};

export default LandingPage;
