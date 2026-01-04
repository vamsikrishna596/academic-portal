import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { BookOpen, Upload, User, LogOut, Menu, X } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useApp();
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                {/* Logo */}
                <Link to="/" className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-pink-500 flex items-center gap-2">
                    <BookOpen className="text-indigo-600" />
                    <span>EduShare</span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    <Link to="/browse" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">
                        Browse Notes
                    </Link>
                    <Link to="/upload" className="flex items-center gap-2 text-gray-600 hover:text-indigo-600 font-medium transition-colors">
                        <Upload size={18} />
                        Sell Notes
                    </Link>

                    {user ? (
                        <div className="flex items-center gap-4">
                            <Link to="/dashboard" className="px-4 py-2 rounded-full hidden md:block text-sm font-semibold bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition-colors">
                                {user.role === 'admin' ? 'Admin Panel' : 'Dashboard'}
                            </Link>
                            <button onClick={handleLogout} className="text-gray-500 hover:text-red-500" title="Logout">
                                <LogOut size={20} />
                            </button>
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-white font-bold text-sm">
                                {user.name[0]}
                            </div>
                        </div>
                    ) : (
                        <Link to="/login" className="px-6 py-2.5 rounded-full bg-indigo-600 text-white font-medium shadow-lg shadow-indigo-200 hover:shadow-indigo-300 transform hover:-translate-y-0.5 transition-all">
                            Login
                        </Link>
                    )}
                </div>

                {/* Mobile Toggle */}
                <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-gray-700">
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden glass border-t border-gray-200 absolute w-full p-4 flex flex-col gap-4 animate-fade-in shadow-xl">
                    <Link to="/browse" className="py-2 text-gray-700 font-medium" onClick={() => setIsOpen(false)}>Browse Resources</Link>
                    <Link to="/upload" className="py-2 text-gray-700 font-medium" onClick={() => setIsOpen(false)}>Upload & Sell</Link>
                    {user ? (
                        <>
                            <Link to="/dashboard" className="py-2 text-indigo-600 font-medium" onClick={() => setIsOpen(false)}>Dashboard</Link>
                            <button onClick={() => { handleLogout(); setIsOpen(false); }} className="py-2 text-red-500 font-medium text-left">Logout</button>
                        </>
                    ) : (
                        <Link to="/login" className="py-2 text-indigo-600 font-bold" onClick={() => setIsOpen(false)}>Login / Sign Up</Link>
                    )}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
