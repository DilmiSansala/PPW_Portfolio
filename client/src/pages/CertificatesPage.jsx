import { useState, useEffect } from 'react';
import api from '../api/axios';
import { toast } from 'react-toastify';

const CertificatesPage = () => {
    const [certificates, setCertificates] = useState([]);
    const [formData, setFormData] = useState({
        title: '', issuer: '', completionDate: '', skillType: 'Technical', note: ''
    });
    const [file, setFile] = useState(null);

    const fetchPortfolio = async () => {
        try {
            const response = await api.get('/portfolio');
            if (response.data?.certificates) {
                setCertificates(response.data.certificates);
            }
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchPortfolio();
    }, []);

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
    const handleFileChange = (e) => setFile(e.target.files[0]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const data = new FormData();
        Object.keys(formData).forEach(key => data.append(key, formData[key]));
        if (file) data.append('file', file);

        try {
            await api.post('/portfolio/certificates', data, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            toast.success('Certificate added successfully');
            setFormData({ title: '', issuer: '', completionDate: '', skillType: 'Technical', note: '' });
            setFile(null);
            fetchPortfolio();
        } catch (error) {
            toast.error('Failed to add certificate');
        }
    };

    const handleDelete = async (id) => {
        try {
            await api.delete(`/portfolio/certificates/${id}`);
            toast.success('Certificate deleted');
            fetchPortfolio();
        } catch (error) {
            toast.error('Failed to delete certificate');
        }
    };

    return (
        <div className="max-w-4xl mx-auto border-gray-200">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Certificates</h1>
            <p className="text-gray-600 mb-6">Upload a certificate earned within the last year and explain the technical or soft skill you improved.</p>

            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-sm border space-y-4 mb-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Certificate Title</label>
                        <input type="text" name="title" required value={formData.title} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2 focus:border-blue-500" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Issuing Organization</label>
                        <input type="text" name="issuer" required value={formData.issuer} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2 focus:border-blue-500" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Completion Date</label>
                        <input type="date" name="completionDate" required value={formData.completionDate} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2 focus:border-blue-500" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Skill Type</label>
                        <select name="skillType" value={formData.skillType} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2 focus:border-blue-500">
                            <option>Technical</option>
                            <option>Soft Skill</option>
                        </select>
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Upload Certificate (Image or PDF)</label>
                    <input type="file" accept="image/*,.pdf" onChange={handleFileChange} className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Note (What did you improve?)</label>
                    <textarea name="note" rows="2" value={formData.note} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2 focus:border-blue-500"></textarea>
                </div>
                <div className="flex justify-end mt-4">
                    <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium">Add Certificate</button>
                </div>
            </form>

            <div className="space-y-4">
                <h2 className="text-xl font-semibold text-gray-900">Uploaded Certificates</h2>
                {certificates.map(cert => (
                    <div key={cert._id} className="bg-white p-4 rounded-lg shadow-sm border flex justify-between items-center">
                        <div>
                            <h3 className="font-semibold">{cert.title} <span className="text-sm font-normal text-gray-500">({cert.skillType})</span></h3>
                            <p className="text-sm text-gray-600">{cert.issuer} • {cert.completionDate}</p>
                            {cert.fileUrl && <a href={cert.fileUrl} target="_blank" rel="noreferrer" className="text-blue-600 text-sm hover:underline">View File</a>}
                        </div>
                        <button onClick={() => handleDelete(cert._id)} className="text-red-600 hover:text-red-800 text-sm font-medium">Delete</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CertificatesPage;
