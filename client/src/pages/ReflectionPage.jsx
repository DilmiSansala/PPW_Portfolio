import { useState, useEffect } from 'react';
import api from '../api/axios';
import { toast } from 'react-toastify';

const ReflectionPage = () => {
    const [formData, setFormData] = useState({
        learnedTopics: '', improvedSkills: '', challenges: '', futureImprovements: ''
    });

    useEffect(() => {
        const fetchPortfolio = async () => {
            try {
                const response = await api.get('/portfolio');
                if (response.data?.reflection) {
                    setFormData(response.data.reflection);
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
            await api.put('/portfolio/reflection', formData);
            toast.success('Reflection saved successfully');
        } catch (error) {
            toast.error('Failed to save reflection');
        }
    };

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Reflective Journal</h1>
            <p className="text-gray-600 mb-6">Reflect on what you learned in PPW, how your communication and professional skills improved, and how this module supports your future career.</p>

            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-sm border space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700">What did you learn from PPW? (e.g. business writing, email writing, presentation skills)</label>
                    <textarea name="learnedTopics" rows="4" value={formData.learnedTopics} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2 focus:border-blue-500 focus:ring-blue-500"></textarea>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Which professional skills improved the most and how?</label>
                    <textarea name="improvedSkills" rows="4" value={formData.improvedSkills} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2 focus:border-blue-500 focus:ring-blue-500"></textarea>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">What challenges or difficulties did you face initially?</label>
                    <textarea name="challenges" rows="4" value={formData.challenges} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2 focus:border-blue-500 focus:ring-blue-500"></textarea>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">How will you use these skills in the industry and what will you improve in the future?</label>
                    <textarea name="futureImprovements" rows="4" value={formData.futureImprovements} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2 focus:border-blue-500 focus:ring-blue-500"></textarea>
                </div>

                <div className="flex justify-end">
                    <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 shadow-sm font-medium transition">
                        Save Reflection
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ReflectionPage;
