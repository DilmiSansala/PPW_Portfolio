import { useState, useEffect } from 'react';
import api from '../api/axios';
import { toast } from 'react-toastify';

const CVPage = () => {
    const [formData, setFormData] = useState({
        summary: '', technicalSkills: '', softSkills: '', projects: '', experience: ''
    });

    useEffect(() => {
        const fetchPortfolio = async () => {
            try {
                const response = await api.get('/portfolio');
                if (response.data?.cv) {
                    const cv = response.data.cv;
                    setFormData({
                        summary: cv.summary || '',
                        technicalSkills: Array.isArray(cv.technicalSkills) ? cv.technicalSkills.join(', ') : '',
                        softSkills: Array.isArray(cv.softSkills) ? cv.softSkills.join(', ') : '',
                        projects: Array.isArray(cv.projects) ? cv.projects.map(p => p.title).join(', ') : '',
                        experience: Array.isArray(cv.experience) ? cv.experience.map(e => e.company).join(', ') : ''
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
                summary: formData.summary,
                technicalSkills: formData.technicalSkills.split(',').map(s => s.trim()).filter(s => s),
                softSkills: formData.softSkills.split(',').map(s => s.trim()).filter(s => s),
                projects: formData.projects.split(',').map(p => ({ title: p.trim() })).filter(p => p.title),
                experience: formData.experience.split(',').map(e => ({ company: e.trim() })).filter(e => e.company),
            };
            await api.put('/portfolio/cv', dataToSave);
            toast.success('CV saved successfully');
        } catch (error) {
            toast.error('Failed to save CV');
        }
    };

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">CV Builder</h1>
            <p className="text-gray-600 mb-6">Include your professional summary, technical skills, soft skills, projects, and experience.</p>

            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-sm border space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Professional Summary</label>
                    <textarea name="summary" rows="4" value={formData.summary} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2 focus:border-blue-500 focus:ring-blue-500"></textarea>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Technical Skills (comma separated)</label>
                    <textarea name="technicalSkills" rows="3" value={formData.technicalSkills} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2 focus:border-blue-500 focus:ring-blue-500"></textarea>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Soft Skills (comma separated)</label>
                    <textarea name="softSkills" rows="3" value={formData.softSkills} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2 focus:border-blue-500 focus:ring-blue-500"></textarea>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Projects (comma separated titles for simplicity)</label>
                    <textarea name="projects" rows="3" value={formData.projects} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2 focus:border-blue-500 focus:ring-blue-500"></textarea>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Experience (comma separated company names)</label>
                    <textarea name="experience" rows="3" value={formData.experience} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2 focus:border-blue-500 focus:ring-blue-500"></textarea>
                </div>

                <div className="flex justify-end">
                    <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 shadow-sm font-medium transition">
                        Save CV
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CVPage;
