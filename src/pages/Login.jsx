import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { User, Lock, Mail, ArrowRight, BookOpen, GraduationCap, PenTool } from 'lucide-react';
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
            transition: { delay: i * 0.1, duration: 0.4, ease: "easeOut" }
        })
    };

    const floatAnimation = {
        animate: {
            y: [0, -20, 0],
            rotate: [0, 5, -5, 0],
            transition: {
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
            }
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-slate-50 selection:bg-primary selection:text-white">
            {/* Dynamic Background */}
            <div className="absolute inset-0 w-full h-full">
                <div className="absolute top-0 left-0 w-96 h-96 bg-secondary-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
                <div className="absolute -bottom-32 left-20 w-96 h-96 bg-accent-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
            </div>

            {/* Floating Academic Icons */}
            <motion.div variants={floatAnimation} animate="animate" className="absolute top-20 left-[20%] text-primary-200 hidden md:block">
                <BookOpen size={64} />
            </motion.div>
            <motion.div variants={floatAnimation} animate="animate" style={{ transitionDelay: '1s' }} className="absolute bottom-20 right-[20%] text-secondary-200 hidden md:block">
                <GraduationCap size={80} />
            </motion.div>
            <motion.div variants={floatAnimation} animate="animate" style={{ transitionDelay: '2s' }} className="absolute top-1/3 right-[10%] text-accent-200 hidden md:block">
                <PenTool size={48} />
            </motion.div>

            <div className="relative w-full max-w-md h-[650px] px-4" style={{ perspective: '1200px' }}>
                <motion.div
                    className="w-full h-full relative preserve-3d"
                    animate={{ rotateY: isLogin ? 0 : 180 }}
                    transition={{ duration: 0.8, type: "spring", stiffness: 200, damping: 25 }}
                    style={{ transformStyle: 'preserve-3d' }}
                >
                    {/* FRONT FACE - LOGIN */}
                    <div className="absolute w-full h-full backface-hidden" style={{ backfaceVisibility: 'hidden' }}>
                        <div className="h-full glass-card p-8 flex flex-col justify-center relative overflow-hidden border border-white/40 shadow-2xl">
                            {/* Decor */}
                            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary to-secondary"></div>

                            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-center mb-8">
                                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-100 to-indigo-50 mb-4 shadow-inner text-primary">
                                    <GraduationCap size={32} />
                                </div>
                                <h2 className="text-4xl font-bold font-display text-slate-800 mb-2 tracking-tight">
                                    Welcome Back
                                </h2>
                                <p className="text-slate-500 font-medium">Access your world of knowledge</p>
                            </motion.div>

                            <form onSubmit={handleLogin} className="space-y-6">
                                <motion.div custom={0} variants={inputVariants} initial="hidden" animate="visible" className="flex bg-slate-100/80 p-1.5 rounded-xl border border-slate-200/60 shadow-inner">
                                    {['student', 'admin'].map(r => (
                                        <button
                                            key={r}
                                            type="button"
                                            onClick={() => setRole(r)}
                                            className={`flex-1 py-2.5 text-sm font-bold rounded-lg capitalize transition-all duration-300 ${role === r ? 'bg-white shadow-sm text-primary' : 'text-slate-400 hover:text-slate-600'}`}
                                        >
                                            {r}
                                        </button>
                                    ))}
                                </motion.div>

                                <motion.div custom={1} variants={inputVariants} initial="hidden" animate="visible" className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Mail className="h-5 w-5 text-slate-400 group-focus-within:text-primary transition-colors" />
                                    </div>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl leading-5 bg-white/50 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300"
                                        placeholder="Email Address"
                                        required
                                    />
                                </motion.div>

                                <motion.div custom={2} variants={inputVariants} initial="hidden" animate="visible" className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Lock className="h-5 w-5 text-slate-400 group-focus-within:text-primary transition-colors" />
                                    </div>
                                    <input
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl leading-5 bg-white/50 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300"
                                        placeholder="Password"
                                        required
                                    />
                                </motion.div>

                                <motion.button
                                    custom={3} variants={inputVariants} initial="hidden" animate="visible"
                                    whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                                    type="submit"
                                    className="w-full flex justify-center py-3.5 px-4 border border-transparent text-sm font-bold rounded-xl text-white bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-indigo-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary shadow-lg shadow-primary/30 transition-all duration-300"
                                >
                                    Log In
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </motion.button>
                            </form>

                            <div className="mt-8 text-center space-y-4">
                                <p className="text-slate-600">
                                    Don't have an account?{' '}
                                    <button onClick={() => setIsLogin(false)} className="text-primary font-bold hover:text-primary-dark hover:underline transition-all">
                                        Sign up
                                    </button>
                                </p>
                                <p className="text-xs text-slate-400">
                                    Admin Demo: <b>admin@college.edu</b>
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* BACK FACE - SIGNUP */}
                    <div
                        className="absolute w-full h-full backface-hidden"
                        style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                    >
                        <div className="h-full glass-card p-8 flex flex-col justify-center relative overflow-hidden border border-white/40 shadow-2xl">
                            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-accent to-orange-500"></div>

                            <div className="text-center mb-6">
                                <h2 className="text-3xl font-bold font-display bg-gradient-to-r from-accent to-orange-500 bg-clip-text text-transparent mb-2">
                                    Join EduShare
                                </h2>
                                <p className="text-slate-500">Create your academic profile</p>
                            </div>

                            <form onSubmit={handleSignup} className="space-y-4">
                                <motion.div custom={0} variants={inputVariants} initial="hidden" animate={!isLogin ? "visible" : "hidden"} className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <User className="h-5 w-5 text-slate-400 group-focus-within:text-accent transition-colors" />
                                    </div>
                                    <input
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl leading-5 bg-white/50 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all duration-300"
                                        placeholder="Full Name"
                                        required
                                    />
                                </motion.div>

                                <motion.div custom={1} variants={inputVariants} initial="hidden" animate={!isLogin ? "visible" : "hidden"} className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Mail className="h-5 w-5 text-slate-400 group-focus-within:text-accent transition-colors" />
                                    </div>
                                    <input
                                        type="email"
                                        value={signupEmail}
                                        onChange={(e) => setSignupEmail(e.target.value)}
                                        className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl leading-5 bg-white/50 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all duration-300"
                                        placeholder="Student Email"
                                        required
                                    />
                                </motion.div>

                                <motion.div custom={2} variants={inputVariants} initial="hidden" animate={!isLogin ? "visible" : "hidden"} className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Lock className="h-5 w-5 text-slate-400 group-focus-within:text-accent transition-colors" />
                                    </div>
                                    <input
                                        type="password"
                                        value={signupPassword}
                                        onChange={(e) => setSignupPassword(e.target.value)}
                                        className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl leading-5 bg-white/50 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all duration-300"
                                        placeholder="Create Password"
                                        required
                                    />
                                </motion.div>

                                <motion.button
                                    custom={3} variants={inputVariants} initial="hidden" animate={!isLogin ? "visible" : "hidden"}
                                    whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                                    type="submit"
                                    className="w-full flex justify-center py-3.5 px-4 border border-transparent text-sm font-bold rounded-xl text-white bg-gradient-to-r from-accent to-orange-500 hover:from-orange-600 hover:to-accent focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent shadow-lg shadow-accent/30 transition-all duration-300"
                                >
                                    Start Journey
                                </motion.button>
                            </form>

                            <div className="mt-8 text-center">
                                <p className="text-slate-600">
                                    Already have an account?{' '}
                                    <button onClick={() => setIsLogin(true)} className="text-accent font-bold hover:underline">
                                        Log in
                                    </button>
                                </p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Login;
