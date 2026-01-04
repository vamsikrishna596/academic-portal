import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { User, Lock, Mail, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Login = () => {
    const { login } = useApp();
    const navigate = useNavigate();
    const [isLogin, setIsLogin] = useState(true);
    const [role, setRole] = useState('student');

    // Login State
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    // Signup State
    const [name, setName] = useState('');
    const [signupEmail, setSignupEmail] = useState('');
    const [signupPassword, setSignupPassword] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        if (!email.includes('@')) {
            alert("Please enter a valid email");
            return;
        }
        login(email, role);
        navigate('/dashboard');
    };

    const handleSignup = (e) => {
        e.preventDefault();
        alert("Account created successfully! Please login.");
        setIsLogin(true);
    };

    const inputVariants = {
        hidden: { opacity: 0, x: -20 },
        visible: (i) => ({
            opacity: 1,
            x: 0,
            transition: { delay: i * 0.1, duration: 0.3 }
        })
    };

    return (
        <div className="min-h-screen flex items-center justify-center pt-24 pb-12 px-6 perspective-1000">
            {/* Background Decoration */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500 rounded-full blur-[128px] opacity-20 animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500 rounded-full blur-[128px] opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
            </div>

            <div className="relative w-full max-w-md h-[600px]" style={{ perspective: '1000px' }}>
                <motion.div
                    className="w-full h-full relative preserve-3d"
                    animate={{ rotateY: isLogin ? 0 : 180 }}
                    transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
                    style={{ transformStyle: 'preserve-3d' }}
                >
                    {/* FRONT FACE - LOGIN */}
                    <div className="absolute w-full h-full backface-hidden glass-card p-8 flex flex-col justify-center" style={{ backfaceVisibility: 'hidden' }}>
                        <motion.h2
                            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                            className="text-3xl font-bold text-center mb-2 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"
                        >
                            Welcome Back
                        </motion.h2>
                        <p className="text-center text-gray-500 mb-8">Login to access your resources</p>

                        <form onSubmit={handleLogin} className="space-y-5">
                            <motion.div custom={0} variants={inputVariants} initial="hidden" animate="visible" className="flex bg-gray-100/50 p-1 rounded-xl mb-4 border border-white/20">
                                {['student', 'admin'].map(r => (
                                    <button
                                        key={r}
                                        type="button"
                                        onClick={() => setRole(r)}
                                        className={`flex-1 py-2 text-sm font-semibold rounded-lg capitalize transition-all ${role === r ? 'bg-white shadow text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
                                    >
                                        {r}
                                    </button>
                                ))}
                            </motion.div>

                            <motion.div custom={1} variants={inputVariants} initial="hidden" animate="visible" className="relative">
                                <Mail size={18} className="absolute top-3.5 left-3 text-gray-400" />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="input pl-10"
                                    placeholder="Email Address"
                                    required
                                />
                            </motion.div>

                            <motion.div custom={2} variants={inputVariants} initial="hidden" animate="visible" className="relative">
                                <Lock size={18} className="absolute top-3.5 left-3 text-gray-400" />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="input pl-10"
                                    placeholder="Password"
                                    required
                                />
                            </motion.div>

                            <motion.button
                                custom={3} variants={inputVariants} initial="hidden" animate="visible"
                                type="submit"
                                className="btn btn-primary w-full py-3 rounded-xl shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1"
                            >
                                <span>Login</span>
                                <ArrowRight size={18} className="inline ml-2" />
                            </motion.button>
                        </form>

                        <div className="mt-8 text-center">
                            <p className="text-gray-600">New here? <button onClick={() => setIsLogin(false)} className="text-indigo-600 font-bold hover:underline">Create Account</button></p>
                            <p className="mt-4 text-xs bg-indigo-50/50 p-2 rounded text-indigo-800 border border-indigo-100">
                                <strong>Hint:</strong> Use <b>admin@college.edu</b> for Admin view.
                            </p>
                        </div>
                    </div>

                    {/* BACK FACE - SIGNUP */}
                    <div
                        className="absolute w-full h-full backface-hidden glass-card p-8 flex flex-col justify-center"
                        style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                    >
                        <h2 className="text-3xl font-bold text-center mb-2 bg-gradient-to-r from-pink-600 to-orange-600 bg-clip-text text-transparent">Join EduShare</h2>
                        <p className="text-center text-gray-500 mb-8">Start your journey today</p>

                        <form onSubmit={handleSignup} className="space-y-5">
                            <motion.div custom={0} variants={inputVariants} initial="hidden" animate={!isLogin ? "visible" : "hidden"} className="relative">
                                <User size={18} className="absolute top-3.5 left-3 text-gray-400" />
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="input pl-10"
                                    placeholder="Full Name"
                                    required
                                />
                            </motion.div>

                            <motion.div custom={1} variants={inputVariants} initial="hidden" animate={!isLogin ? "visible" : "hidden"} className="relative">
                                <Mail size={18} className="absolute top-3.5 left-3 text-gray-400" />
                                <input
                                    type="email"
                                    value={signupEmail}
                                    onChange={(e) => setSignupEmail(e.target.value)}
                                    className="input pl-10"
                                    placeholder="Student Email"
                                    required
                                />
                            </motion.div>

                            <motion.div custom={2} variants={inputVariants} initial="hidden" animate={!isLogin ? "visible" : "hidden"} className="relative">
                                <Lock size={18} className="absolute top-3.5 left-3 text-gray-400" />
                                <input
                                    type="password"
                                    value={signupPassword}
                                    onChange={(e) => setSignupPassword(e.target.value)}
                                    className="input pl-10"
                                    placeholder="Create Password"
                                    required
                                />
                            </motion.div>

                            <motion.button
                                custom={3} variants={inputVariants} initial="hidden" animate={!isLogin ? "visible" : "hidden"}
                                type="submit"
                                className="btn w-full py-3 rounded-xl shadow-xl text-white bg-gradient-to-r from-pink-500 to-orange-500 hover:from-pink-600 hover:to-orange-600 transition-all transform hover:-translate-y-1"
                            >
                                <span>Sign Up</span>
                            </motion.button>
                        </form>

                        <div className="mt-8 text-center">
                            <p className="text-gray-600">Already have an account? <button onClick={() => setIsLogin(true)} className="text-pink-600 font-bold hover:underline">Login</button></p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Login;
