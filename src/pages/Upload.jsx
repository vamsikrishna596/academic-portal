import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { Upload as UploadIcon, FileText } from 'lucide-react';

const Upload = () => {
    const { user, uploadResource } = useApp();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        title: '',
        subject: '',
        semester: '',
        price: '',
        description: ''
    });

    if (!user) {
        return (
            <div className="pt-32 text-center container mx-auto">
                <h2 className="text-2xl font-bold mb-4">Please Login to Sell Notes</h2>
                <button onClick={() => navigate('/login')} className="btn btn-primary">Go to Login</button>
            </div>
        );
    }

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        // Simulate upload delay
        setTimeout(() => {
            uploadResource({
                ...formData,
                price: Number(formData.price),
                semester: Number(formData.semester)
            });
            alert("Notes uploaded successfully! Waiting for Admin approval.");
            navigate('/dashboard');
            setLoading(false);
        }, 1500);
    };

    return (
        <div className="pt-24 pb-12 container mx-auto px-6 max-w-2xl">
            <div className="glass-card p-8 md:p-10 animate-fade-in">
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4 text-indigo-600">
                        <UploadIcon size={32} />
                    </div>
                    <h1 className="text-3xl font-bold">Upload Study Material</h1>
                    <p className="text-gray-500 mt-2">Share your knowledge and earn money.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="label">Resource Title</label>
                        <input name="title" required className="input" placeholder="e.g. Advanced Calculus Notes" onChange={handleChange} />
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        <div>
                            <label className="label">Subject</label>
                            <input name="subject" required className="input" placeholder="e.g. Mathematics" onChange={handleChange} />
                        </div>
                        <div>
                            <label className="label">Semester</label>
                            <select name="semester" required className="input" onChange={handleChange}>
                                <option value="">Select</option>
                                {[1, 2, 3, 4, 5, 6, 7, 8].map(n => <option key={n} value={n}>{n}</option>)}
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="label">Price ($)</label>
                        <input name="price" type="number" min="0" required className="input" placeholder="0.00" onChange={handleChange} />
                        <p className="text-xs text-gray-400 mt-1">Platform takes 10% commission on sales.</p>
                    </div>

                    <div>
                        <label className="label">Description</label>
                        <textarea name="description" required className="input h-32" placeholder="Describe the contents..." onChange={handleChange}></textarea>
                    </div>

                    <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center cursor-pointer hover:bg-gray-50 transition-colors">
                        <FileText className="mx-auto text-gray-400 mb-2" />
                        <p className="text-sm font-medium text-gray-600">Click to upload PDF</p>
                        <p className="text-xs text-gray-400">Mock file upload (Any file handled as dummy)</p>
                    </div>

                    <button type="submit" disabled={loading} className="btn btn-primary w-full py-4 rounded-xl text-lg shadow-xl">
                        {loading ? 'Uploading...' : 'Submit for Approval'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Upload;
