import { Routes, Route, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import LandingPage from '../pages/LandingPage';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import DashboardLayout from '../layouts/DashboardLayout';
import DashboardPage from '../pages/DashboardPage';
import IntroPage from '../pages/IntroPage';
import PreviewPage from '../pages/PreviewPage';
import ReflectionPage from '../pages/ReflectionPage';
import CareerPlanPage from '../pages/CareerPlanPage';
import CVPage from '../pages/CVPage';
import CertificatesPage from '../pages/CertificatesPage';

const ProtectedRoute = ({ children }) => {
    const { user, loading } = useContext(AuthContext);
    if (loading) return <div>Loading...</div>;
    return user ? children : <Navigate to="/login" />;
};

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            <Route path="/app" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
                <Route index element={<DashboardPage />} />
                <Route path="intro" element={<IntroPage />} />
                <Route path="reflection" element={<ReflectionPage />} />
                <Route path="career-plan" element={<CareerPlanPage />} />
                <Route path="cv" element={<CVPage />} />
                <Route path="certificates" element={<CertificatesPage />} />
                <Route path="preview" element={<PreviewPage />} />
            </Route>
        </Routes>
    );
};

export default AppRoutes;
