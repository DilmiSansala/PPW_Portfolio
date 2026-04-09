import { useState, useEffect } from 'react';
import api from '../api/axios';
import { toast } from 'react-toastify';

const CareerPlanPage = () => {
    const [formData, setFormData] = useState({
        shortTermGoals: '', mediumTermGoals: '', longTermGoals: ''
    });

    useEffect(() => {
        const fetchPortfolio = async () => {
            try {
                const response = await api.get('/portfolio');
                if (response.data?.careerPlan) {
                    const plan = response.data.careerPlan;
                    setFormData({
                        shortTermGoals: Array.isArray(plan.shortTermGoals) ? plan.shortTermGoals.join('\n') : plan.shortTermGoals,
                        mediumTermGoals: Array.isArray(plan.mediumTermGoals) ? plan.mediumTermGoals.join('\n') : plan.mediumTermGoals,
                        longTermGoals: Array.isArray(plan.longTermGoals) ? plan.longTermGoals.join('\n') : plan.longTermGoals,
                    });
                }
            } catch (error) {
                console.error(error);
            }
        };
        fetchPortfolio();
    }, []);

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const dataToSave = {
                shortTermGoals: formData.shortTermGoals.split('\n').filter(s => s.trim()),
                mediumTermGoals: formData.mediumTermGoals.split('\n').filter(s => s.trim()),
                longTermGoals: formData.longTermGoals.split('\n').filter(s => s.trim()),
            };
            await api.put('/portfolio/career-plan', dataToSave);
            toast.success('Career Plan saved successfully');
        } catch (error) {
            toast.error('Failed to save Career Plan');
        }
    };

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Career Development Plan</h1>
            <p className="text-gray-600 mb-6">State your short-term, medium-term, and long-term career goals, and explain the steps you will take to achieve them.</p>

            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-sm border space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Short-Term Goals (6 months to 1 year) - one per line</label>
                    <textarea name="shortTermGoals" rows="4" value={formData.shortTermGoals} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2 focus:border-blue-500 focus:ring-blue-500"></textarea>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Medium-Term Goals (1 to 3 years) - one per line</label>
                    <textarea name="mediumTermGoals" rows="4" value={formData.mediumTermGoals} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2 focus:border-blue-500 focus:ring-blue-500"></textarea>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Long-Term Goals (3 to 5 years) - one per line</label>
                    <textarea name="longTermGoals" rows="4" value={formData.longTermGoals} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2 focus:border-blue-500 focus:ring-blue-500"></textarea>
                </div>

                <div className="flex justify-end">
                    <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 shadow-sm font-medium transition">
                        Save Career Plan
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CareerPlanPage;
