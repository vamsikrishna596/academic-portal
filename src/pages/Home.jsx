import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ArrowRight, Book, Shield, DollarSign } from 'lucide-react';
import TiltCard from '../components/TiltCard';

const Home = () => {
    const { resources } = useApp();
    const featured = resources.filter(r => r.status === 'approved').slice(0, 3);

    return (
        <div className="pt-24 pb-12 relative overflow-hidden">
            {/* 3D Background Elements */}
            <div className="absolute top-20 left-10 w-32 h-32 bg-purple-500/20 rounded-full blur-3xl animate-pulse -z-10"></div>
            <div className="absolute top-40 right-20 w-48 h-48 bg-blue-500/20 rounded-full blur-3xl animate-bounce -z-10" style={{ animationDuration: '3s' }}></div>
            <div className="absolute bottom-20 left-1/3 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl animate-pulse -z-10" style={{ animationDuration: '4s' }}></div>


            {/* Hero Section */}
            <section className="container mx-auto px-6 mb-20 text-center relative z-10">
                <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-indigo-100 text-indigo-700 text-sm font-semibold tracking-wide animate-fade-in shadow-sm">
                    FINAL YEAR PROJECT DEMO
                </div>
                <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-indigo-800 to-gray-900 leading-tight drop-shadow-sm">
                    The Smartest Way to <br />
                    <span className="text-indigo-600">Share & Earn</span> Knowledge
                </h1>
                <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
                    Access top-tier study notes, clear your semesters, and earn by selling your own resources. A platform built for students, by students.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <Link to="/browse" className="btn btn-primary px-8 py-4 text-lg rounded-full shadow-indigo-500/30 shadow-lg hover:shadow-indigo-500/50 transition-all transform hover:-translate-y-1">
                        Browse Notes
                    </Link>
                    <Link to="/upload" className="btn btn-secondary px-8 py-4 text-lg rounded-full hover:bg-gray-50 transition-all transform hover:-translate-y-1">
                        Become a Seller
                    </Link>
                </div>
            </section>

            {/* Features Grid */}
            <section className="container mx-auto px-6 mb-24 grid md:grid-cols-3 gap-8 relative z-10">
                {[
                    { icon: Book, title: "Quality Resources", desc: "Verified notes from top performers." },
                    { icon: DollarSign, title: "Earn Commission", desc: "Get 90% of every sale you make." },
                    { icon: Shield, title: "Secure Platform", desc: "Admin verified content and mock payments." }
                ].map((feature, i) => (
                    <TiltCard key={i} className="h-full">
                        <div className="glass-card p-8 text-center h-full hover:bg-white/50 transition-colors border border-white/40 shadow-xl">
                            <div className="w-14 h-14 mx-auto mb-6 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 shadow-inner">
                                <feature.icon size={28} />
                            </div>
                            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                            <p className="text-gray-500">{feature.desc}</p>
                        </div>
                    </TiltCard>
                ))}
            </section>

            {/* Stats Section */}
            <section className="bg-indigo-900 text-white py-16 mb-24 relative overflow-hidden shadow-inner">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
                <div className="container mx-auto px-6 relative z-10">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        {[
                            { value: "5000+", label: "Active Students" },
                            { value: "1200+", label: "Resources Shared" },
                            { value: "$15K+", label: "Earned by Students" },
                            { value: "4.9/5", label: "Average Rating" }
                        ].map((stat, i) => (
                            <div key={i} className="transform hover:scale-105 transition-transform duration-300">
                                <div className="text-4xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-indigo-200 drop-shadow-lg">{stat.value}</div>
                                <div className="text-indigo-200 text-sm font-medium uppercase tracking-wider">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="container mx-auto px-6 mb-24 relative z-10">
                <h2 className="text-3xl font-bold text-center mb-12">What Students Say</h2>
                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        { name: "Alex R.", role: "Computer Science", text: "This platform saved my semester. The notes are incredibly detailed and spot on." },
                        { name: "Sarah K.", role: "Business Admin", text: "I made $200 in my first month just by uploading my old notes. Highly recommended!" },
                        { name: "James L.", role: "Engineering", text: "Finally a place where I can find organized study materials without the hassle." }
                    ].map((user, i) => (
                        <TiltCard key={i} className="h-full">
                            <div className="glass-card p-8 relative h-full border border-white/40">
                                <div className="absolute -top-4 left-8 text-6xl text-indigo-200 font-serif leading-none opacity-50">"</div>
                                <p className="text-gray-600 mb-6 italic relative z-10">{user.text}</p>
                                <div className="flex items-center gap-4 mt-auto">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold shadow-md">
                                        {user.name[0]}
                                    </div>
                                    <div>
                                        <div className="font-bold text-gray-900">{user.name}</div>
                                        <div className="text-xs text-indigo-600 font-semibold">{user.role}</div>
                                    </div>
                                </div>
                            </div>
                        </TiltCard>
                    ))}
                </div>
            </section>

            {/* Featured Resources */}
            <section className="container mx-auto px-6 relative z-10">
                <div className="flex justify-between items-end mb-10">
                    <div>
                        <h2 className="text-3xl font-bold mb-2">Trending Notes</h2>
                        <p className="text-gray-500">Most downloaded resources this week</p>
                    </div>
                    <Link to="/browse" className="text-indigo-600 font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                        View All <ArrowRight size={18} />
                    </Link>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {featured.map(resource => (
                        <TiltCard key={resource.id} className="h-full">
                            <div className="glass-card p-6 flex flex-col h-full hover:shadow-2xl transition-all border border-white/40">
                                <div className="flex justify-between items-start mb-4">
                                    <span className="px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-wider rounded-lg shadow-sm">
                                        {resource.subject}
                                    </span>
                                    <span className="text-sm font-medium text-gray-500">Sem {resource.semester}</span>
                                </div>
                                <h3 className="text-xl font-bold mb-2 text-gray-800">{resource.title}</h3>
                                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{resource.description}</p>
                                <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
                                    <span className="text-2xl font-bold text-gray-900">${resource.price}</span>
                                    <Link to="/browse" className="btn btn-secondary text-sm px-4 py-2 rounded-lg hover:bg-indigo-50 hover:text-indigo-600 transition-colors shadow-sm">
                                        View
                                    </Link>
                                </div>
                            </div>
                        </TiltCard>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
