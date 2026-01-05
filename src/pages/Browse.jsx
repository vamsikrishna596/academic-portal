import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Download, ShoppingCart } from 'lucide-react';
import TiltCard from '../components/TiltCard';

const Browse = () => {
    const { resources, buyResource, user } = useApp();
    const navigate = useNavigate();
    const [filterSubject, setFilterSubject] = useState('All');
    const [filterSem, setFilterSem] = useState('All');
    const [searchTerm, setSearchTerm] = useState('');
    const [purchasing, setPurchasing] = useState(null); // ID of resource being bought

    const filtered = resources.filter(r => {
        return (
            r.status === 'approved' &&
            (filterSubject === 'All' || r.subject === filterSubject) &&
            (filterSem === 'All' || r.semester.toString() === filterSem) &&
            (r.title.toLowerCase().includes(searchTerm.toLowerCase()) || r.subject.toLowerCase().includes(searchTerm.toLowerCase()))
        );
    });

    const subjects = ['All', ...new Set(resources.map(r => r.subject))];
    const semesters = ['All', '1', '2', '3', '4', '5', '6', '7', '8'];

    const handleBuy = async (resource) => {
        if (!user) {
            alert("Please login to purchase notes.");
            navigate('/login');
            return;
        }
        const confirm = window.confirm(`Simulate payment of $${resource.price} for "${resource.title}"?`);
        if (confirm) {
            setPurchasing(resource.id);
            // Simulate network delay
            setTimeout(() => {
                const success = buyResource(resource);
                if (success) {
                    alert(`Payment Successful! \n\nCommission: $${(resource.price * 0.1).toFixed(2)} (Platform)\nEarnings: $${(resource.price * 0.9).toFixed(2)} (Seller)\n\nFile downloaded!`);
                }
                setPurchasing(null);
            }, 1500);
        }
    };

    return (
        <div className="pt-24 pb-12 container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                <h1 className="text-3xl font-bold">Browse Notes</h1>

                <div className="flex items-center gap-2 bg-white p-2 rounded-xl shadow-sm border border-gray-200">
                    <Search size={20} className="text-gray-400 ml-2" />
                    <input
                        type="text"
                        placeholder="Search topics..."
                        className="outline-none text-sm px-2 py-1 w-64"
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="flex flex-wrap gap-4 mb-8">
                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg shadow-sm">
                    <Filter size={16} className="text-gray-500" />
                    <select value={filterSubject} onChange={(e) => setFilterSubject(e.target.value)} className="bg-transparent outline-none text-sm font-medium">
                        {subjects.map(s => <option key={s} value={s}>{s === 'All' ? 'All Subjects' : s}</option>)}
                    </select>
                </div>

                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg shadow-sm">
                    <span className="text-sm text-gray-500">Semester:</span>
                    <select value={filterSem} onChange={(e) => setFilterSem(e.target.value)} className="bg-transparent outline-none text-sm font-medium">
                        {semesters.map(s => <option key={s} value={s}>{s === 'All' ? 'All' : s}</option>)}
                    </select>
                </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.length === 0 && <p className="text-gray-500 col-span-3 text-center py-20">No resources found.</p>}
                {filtered.map(resource => (
                    <TiltCard key={resource.id} className="h-full">
                        <div className="glass-card flex flex-col p-6 animate-fade-in h-full border border-white/40 hover:shadow-2xl transition-all">
                            <div className="flex justify-between items-start mb-4">
                                <span className="bg-purple-100 text-purple-700 text-xs font-bold px-2 py-1 rounded shadow-sm">{resource.subject}</span>
                                <span className="text-gray-400 text-xs">Simulated PDF</span>
                            </div>
                            <h3 className="font-bold text-xl mb-2 text-gray-800">{resource.title}</h3>
                            <p className="text-gray-500 text-sm mb-4 line-clamp-3 flex-grow">{resource.description}</p>

                            <div className="flex items-center justify-between mt-4 border-t border-gray-100 pt-4">
                                <div>
                                    <span className="text-2xl font-bold text-gray-900">${resource.price}</span>
                                    <p className="text-xs text-gray-400">by {resource.sellerName}</p>
                                </div>
                                <button
                                    onClick={() => handleBuy(resource)}
                                    disabled={purchasing === resource.id}
                                    className="btn btn-primary px-5 py-2 rounded-lg text-sm shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5"
                                >
                                    {purchasing === resource.id ? 'Processing...' : (
                                        <span className="flex items-center gap-2">
                                            Buy <ShoppingCart size={16} />
                                        </span>
                                    )}
                                </button>
                            </div>
                        </div>
                    </TiltCard>
                ))}
            </div>
        </div>
    );
};

export default Browse;
