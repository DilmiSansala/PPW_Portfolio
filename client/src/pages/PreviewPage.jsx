import { useState, useEffect, useRef } from 'react';
import api from '../api/axios';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const PreviewPage = () => {
    const [portfolio, setPortfolio] = useState(null);
    const [loading, setLoading] = useState(true);
    const pdfRef = useRef();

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

    const handleDownloadPDF = async () => {
        const element = pdfRef.current;
        const canvas = await html2canvas(element, { scale: 2 });
        const data = canvas.toDataURL('image/png');

        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

        pdf.addImage(data, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save(`${portfolio?.intro?.fullName || 'Portfolio'}_PPW.pdf`);
    };

    if (loading) return <div>Loading...</div>;

    const { intro, reflection, careerPlan, cv, certificates } = portfolio || {};

    return (
        <div className="max-w-5xl mx-auto">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-900">Portfolio Preview</h1>
                <button
                    onClick={handleDownloadPDF}
                    className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 shadow-sm font-medium transition flex items-center"
                >
                    Export as PDF
                </button>
            </div>

            <div className="bg-white p-12 shadow-lg border rounded-sm" ref={pdfRef}>
                {/* 1. Cover Page */}
                <div className="min-h-[800px] flex flex-col justify-center items-center text-center border-b-2 pb-12 mb-12">
                    <h1 className="text-5xl font-bold text-gray-900 mb-6">IT4070 Preparation for Professional World</h1>
                    <h2 className="text-3xl font-semibold text-gray-700 mb-12">Final Portfolio</h2>
                    <div className="text-xl text-gray-600 space-y-2 mt-24">
                        <p className="font-bold">{intro?.fullName || 'Student Name'}</p>
                        <p>{intro?.degree || 'Degree Program'}</p>
                        <p>{intro?.academicYear || 'Academic Year'}</p>
                    </div>
                </div>

                {/* 2. Introduction */}
                <div className="mb-12 page-break-after">
                    <h2 className="text-2xl font-bold text-blue-800 border-b pb-2 mb-6 uppercase">1. Introduction</h2>
                    <div className="space-y-4 text-gray-800 leading-relaxed">
                        <p>{intro?.bio}</p>
                        <div className="bg-gray-50 p-4 rounded mt-4">
                            <h3 className="font-semibold text-lg mb-2">Contact Details</h3>
                            <p><strong>Email:</strong> {intro?.email} | <strong>Phone:</strong> {intro?.phone}</p>
                            <p><strong>LinkedIn:</strong> {intro?.linkedin} | <strong>GitHub:</strong> {intro?.github}</p>
                        </div>
                        <div className="mt-4">
                            <h3 className="font-bold text-lg mb-2">Skills & Interests</h3>
                            <p><strong>Skills:</strong> {intro?.skills?.join(', ')}</p>
                            <p><strong>Interests:</strong> {intro?.interests?.join(', ')}</p>
                        </div>
                        <div className="mt-4">
                            <h3 className="font-bold text-lg mb-2">Career Objective</h3>
                            <p>{intro?.careerObjective}</p>
                        </div>
                    </div>
                </div>

                {/* 3. Reflective Journal */}
                <div className="mb-12 page-break-after">
                    <h2 className="text-2xl font-bold text-blue-800 border-b pb-2 mb-6 uppercase">2. Reflective Journal</h2>
                    <div className="space-y-6 text-gray-800 leading-relaxed">
                        <div>
                            <h3 className="font-bold text-lg">Lessons Learned in PPW</h3>
                            <p className="mt-2 text-justify">{reflection?.learnedTopics}</p>
                        </div>
                        <div>
                            <h3 className="font-bold text-lg">Improved Skills</h3>
                            <p className="mt-2 text-justify">{reflection?.improvedSkills}</p>
                        </div>
                        <div>
                            <h3 className="font-bold text-lg">Challenges Faced</h3>
                            <p className="mt-2 text-justify">{reflection?.challenges}</p>
                        </div>
                        <div>
                            <h3 className="font-bold text-lg">Future Improvements</h3>
                            <p className="mt-2 text-justify">{reflection?.futureImprovements}</p>
                        </div>
                    </div>
                </div>

                {/* 4. Career Plan */}
                <div className="mb-12 page-break-after">
                    <h2 className="text-2xl font-bold text-blue-800 border-b pb-2 mb-6 uppercase">3. Career Development Plan</h2>
                    <div className="space-y-6 text-gray-800 leading-relaxed">
                        <div>
                            <h3 className="font-bold text-lg mb-3">Short-Term Goals (6 months to 1 year)</h3>
                            <ul className="list-disc pl-5">
                                {careerPlan?.shortTermGoals?.map((g, i) => <li key={i}>{g}</li>)}
                            </ul>
                        </div>
                        <div>
                            <h3 className="font-bold text-lg mb-3">Medium-Term Goals (1 to 3 years)</h3>
                            <ul className="list-disc pl-5">
                                {careerPlan?.mediumTermGoals?.map((g, i) => <li key={i}>{g}</li>)}
                            </ul>
                        </div>
                        <div>
                            <h3 className="font-bold text-lg mb-3">Long-Term Goals (3 to 5 years)</h3>
                            <ul className="list-disc pl-5">
                                {careerPlan?.longTermGoals?.map((g, i) => <li key={i}>{g}</li>)}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* 5. CV */}
                <div className="mb-12 page-break-after">
                    <h2 className="text-2xl font-bold text-blue-800 border-b pb-2 mb-6 uppercase">4. Curriculum Vitae</h2>
                    <div className="space-y-6 text-gray-800 leading-relaxed">
                        <div>
                            <h3 className="font-bold text-lg bg-gray-100 p-2">Professional Summary</h3>
                            <p className="mt-2">{cv?.summary}</p>
                        </div>
                        <div>
                            <h3 className="font-bold text-lg bg-gray-100 p-2">Technical Skills</h3>
                            <p className="mt-2">{cv?.technicalSkills?.join(' • ')}</p>
                        </div>
                        <div>
                            <h3 className="font-bold text-lg bg-gray-100 p-2">Soft Skills</h3>
                            <p className="mt-2">{cv?.softSkills?.join(' • ')}</p>
                        </div>
                        <div>
                            <h3 className="font-bold text-lg bg-gray-100 p-2">Projects</h3>
                            <ul className="list-disc pl-5 mt-2">
                                {cv?.projects?.map((p, i) => <li key={i}>{p.title}</li>)}
                            </ul>
                        </div>
                        <div>
                            <h3 className="font-bold text-lg bg-gray-100 p-2">Experience</h3>
                            <ul className="list-disc pl-5 mt-2">
                                {cv?.experience?.map((e, i) => <li key={i}>{e.company}</li>)}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* 6. Certificates */}
                <div className="mb-12">
                    <h2 className="text-2xl font-bold text-blue-800 border-b pb-2 mb-6 uppercase">5. Certificates</h2>
                    <div className="space-y-8 text-gray-800 leading-relaxed">
                        {certificates?.length > 0 ? certificates.map((cert, i) => (
                            <div key={i} className="border p-4 rounded-lg bg-gray-50 flex items-start gap-4">
                                {cert.fileUrl && cert.fileUrl.match(/\.(jpeg|jpg|gif|png)$/) && (
                                    <img src={cert.fileUrl} alt="Certificate" className="w-48 h-auto border shadow-sm" />
                                )}
                                <div>
                                    <h3 className="font-bold text-lg">{cert.title}</h3>
                                    <p className="text-gray-600">{cert.issuer} • {cert.completionDate}</p>
                                    <p className="mt-2"><span className="font-semibold">Skill Improved ({cert.skillType}):</span> {cert.note}</p>
                                    {cert.fileUrl && !cert.fileUrl.match(/\.(jpeg|jpg|gif|png)$/) && (
                                        <p className="mt-2 text-blue-600 font-medium">Certificate Document Attached</p>
                                    )}
                                </div>
                            </div>
                        )) : (
                            <p>No certificates uploaded.</p>
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default PreviewPage;
