import React, { useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { Check, X, DollarSign, FileText, Users, Clock, Upload as UploadIcon, Book as BookIcon } from 'lucide-react';
import TiltCard from '../components/TiltCard';
import { motion } from 'framer-motion';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
};

const StatCard = ({ title, value, sub, icon: Icon, color }) => (
    <motion.div variants={itemVariants} className="h-full">
        <TiltCard className="h-full">
            <div className="glass-card p-6 flex items-center justify-between h-full border border-white/40 shadow-lg hover:shadow-2xl transition-all">
                <div>
                    <p className="text-gray-500 font-medium mb-1">{title}</p>
                    <h3 className="text-3xl font-bold">{value}</h3>
                    {sub && <p className="text-xs text-gray-400 mt-1">{sub}</p>}
                </div>
                <div className={`p-4 rounded-2xl ${color} bg-opacity-20`}>
                    <Icon size={24} className={color.replace('bg-', 'text-')} />
                </div>
            </div>
        </TiltCard>
    </motion.div>
);

const Dashboard = () => {
    const { user, resources, transactions, approveResource, rejectResource } = useApp();
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            navigate('/login');
        }
    }, [user, navigate]);

    if (!user) return null;

    // Admin View
    if (user.role === 'admin') {
        const pendingResources = resources.filter(r => r.status === 'pending');
        const totalCommission = transactions.reduce((acc, t) => acc + t.commission, 0);

        return (
            <motion.div
                initial="hidden" animate="visible" variants={containerVariants}
                className="pt-24 pb-12 container mx-auto px-6"
            >
                <motion.h1 variants={itemVariants} className="text-3xl font-bold mb-8">Admin Dashboard</motion.h1>

                {/* Stats */}
                <motion.div variants={containerVariants} className="grid md:grid-cols-4 gap-6 mb-12">
                    <StatCard title="Pending Approvals" value={pendingResources.length} icon={Clock} color="bg-orange-500 text-orange-600" />
                    <StatCard title="Total Earnings" value={`$${totalCommission.toFixed(2)}`} sub="Platform Commission" icon={DollarSign} color="bg-green-500 text-green-600" />
                    <StatCard title="Total Resources" value={resources.length} icon={FileText} color="bg-indigo-500 text-indigo-600" />
                    <StatCard title="Transactions" value={transactions.length} icon={Users} color="bg-blue-500 text-blue-600" />
                </motion.div>

                {/* Pending Approvals Section */}
                <motion.div variants={itemVariants}>
                    <TiltCard className="mb-8">
                        <div className="glass-card p-8 border border-white/40 shadow-lg">
                            <h2 className="text-xl font-bold mb-6">Pending Approvals</h2>
                            {pendingResources.length === 0 ? (
                                <p className="text-gray-500">No pending resources.</p>
                            ) : (
                                <div className="space-y-4">
                                    {pendingResources.map(r => (
                                        <div key={r.id} className="flex flex-col md:flex-row justify-between items-center p-4 bg-white/50 rounded-xl border border-gray-100 hover:bg-white/80 transition-colors">
                                            <div>
                                                <h4 className="font-bold text-gray-800">{r.title}</h4>
                                                <p className="text-sm text-gray-500">{r.subject} | Sem {r.semester} | by {r.sellerName}</p>
                                                <p className="text-xs text-gray-400 mt-1">{r.description}</p>
                                            </div>
                                            <div className="flex gap-3 mt-4 md:mt-0">
                                                <button onClick={() => approveResource(r.id)} className="btn bg-green-100 text-green-700 hover:bg-green-200 px-4 py-2 rounded-lg text-sm transition-colors">
                                                    <Check size={16} /> Approve
                                                </button>
                                                <button onClick={() => rejectResource(r.id)} className="btn bg-red-100 text-red-700 hover:bg-red-200 px-4 py-2 rounded-lg text-sm transition-colors">
                                                    <X size={16} /> Reject
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </TiltCard>
                </motion.div>

                {/* Recent Transactions */}
                <motion.div variants={itemVariants}>
                    <TiltCard>
                        <div className="glass-card p-8 border border-white/40 shadow-lg">
                            <h2 className="text-xl font-bold mb-6">Recent Transactions</h2>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="border-b border-gray-200 text-gray-500 text-sm">
                                            <th className="pb-3">ID</th>
                                            <th className="pb-3">Buyer ID</th>
                                            <th className="pb-3">Item ID</th>
                                            <th className="pb-3">Price</th>
                                            <th className="pb-3">Commission</th>
                                            <th className="pb-3">Date</th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-sm">
                                        {transactions.slice(0, 5).map(t => (
                                            <tr key={t.id} className="border-b border-gray-100 hover:bg-gray-50/50 transition-colors">
                                                <td className="py-3 text-gray-600">#{t.id}</td>
                                                <td className="py-3">{t.buyerId}</td>
                                                <td className="py-3">{t.resourceId}</td>
                                                <td className="py-3">${t.price}</td>
                                                <td className="py-3 text-green-600">+${t.commission.toFixed(2)}</td>
                                                <td className="py-3 text-gray-500">{t.date}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </TiltCard>
                </motion.div>
            </motion.div>
        );
    }

    // Student View
    const myUploads = resources.filter(r => r.sellerId === user.id);
    const myPurchases = transactions.filter(t => t.buyerId === user.id);
    const totalEarned = myUploads.reduce((acc, r) => acc + (r.downloads * (r.price * 0.9)), 0);

    return (
        <motion.div
            initial="hidden" animate="visible" variants={containerVariants}
            className="pt-24 pb-12 container mx-auto px-6"
        >
            <div className="flex justify-between items-center mb-8">
                <motion.h1 variants={itemVariants} className="text-3xl font-bold">Student Dashboard</motion.h1>
                <div className="text-right">
                    <p className="text-gray-500">Wallet Balance</p>
                    <h2 className="text-3xl font-bold text-indigo-600">${user.balance.toFixed(2)}</h2>
                </div>
            </div>

            {/* Stats */}
            <motion.div variants={containerVariants} className="grid md:grid-cols-3 gap-6 mb-12">
                <StatCard title="My Earnings" value={`$${totalEarned.toFixed(2)}`} icon={DollarSign} color="bg-green-500 text-green-600" />
                <StatCard title="Notes Uploaded" value={myUploads.length} icon={UploadIcon} color="bg-indigo-500 text-indigo-600" />
                <StatCard title="Notes Purchased" value={myPurchases.length} icon={BookIcon} color="bg-pink-500 text-pink-600" />
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-8">
                {/* My Uploads */}
                <motion.div variants={itemVariants} className="h-full">
                    <TiltCard className="h-full">
                        <div className="glass-card p-8 h-full border border-white/40 shadow-lg">
                            <h2 className="text-xl font-bold mb-6">My Uploads</h2>
                            {myUploads.length === 0 ? <p className="text-gray-500">You haven't uploaded anything yet.</p> : (
                                <div className="space-y-4">
                                    {myUploads.map(r => (
                                        <div key={r.id} className="flex justify-between items-center p-3 hover:bg-white/50 rounded-lg transition-colors border border-transparent hover:border-gray-100">
                                            <div>
                                                <h4 className="font-bold">{r.title}</h4>
                                                <div className="flex gap-2 text-xs mt-1">
                                                    <span className={`px-2 py-0.5 rounded ${r.status === 'approved' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                                        {r.status}
                                                    </span>
                                                    <span className="text-gray-500">{r.downloads} downloads</span>
                                                </div>
                                            </div>
                                            <span className="font-bold text-indigo-600">${r.price}</span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </TiltCard>
                </motion.div>

                {/* My Purchases */}
                <motion.div variants={itemVariants} className="h-full">
                    <TiltCard className="h-full">
                        <div className="glass-card p-8 h-full border border-white/40 shadow-lg">
                            <h2 className="text-xl font-bold mb-6">My Library</h2>
                            {myPurchases.length === 0 ? <p className="text-gray-500">No purchases yet.</p> : (
                                <div className="space-y-4">
                                    {myPurchases.map(t => {
                                        const resource = resources.find(r => r.id === t.resourceId) || { title: 'Unknown Resource' };
                                        return (
                                            <div key={t.id} className="flex justify-between items-center p-3 hover:bg-white/50 rounded-lg transition-colors border border-transparent hover:border-gray-100">
                                                <div>
                                                    <h4 className="font-bold">{resource.title}</h4>
                                                    <p className="text-xs text-gray-500">Bought on {t.date}</p>
                                                </div>
                                                <button className="btn btn-secondary px-3 py-1 text-xs hover:bg-indigo-50 hover:text-indigo-600 transition-colors">Download</button>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    </TiltCard>
                </motion.div>
            </div>
        </motion.div>
    );
};

export default Dashboard;
