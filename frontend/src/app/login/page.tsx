'use client';

import React, { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth, ACCOUNTS_USERS } from '@/contexts/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, Lock, Building2, ArrowRight, Loader2 } from 'lucide-react';

// Google and Microsoft SVG icons
const GoogleIcon = () => (
    <svg className="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
);

const MicrosoftIcon = () => (
    <svg className="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M11.4 11.4H0V0h11.4v11.4z" fill="#F25022" />
        <path d="M24 11.4H12.6V0H24v11.4z" fill="#7FBA00" />
        <path d="M11.4 24H0V12.6h11.4V24z" fill="#00A4EF" />
        <path d="M24 24H12.6V12.6H24V24z" fill="#FFB900" />
    </svg>
);

function LoginContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { loginWithApi, isAuthenticated, user } = useAuth();
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    // Check for OAuth callback token
    React.useEffect(() => {
        const token = searchParams.get('token');
        const errorParam = searchParams.get('error');
        const role = searchParams.get('role');
        const department = searchParams.get('department');

        if (errorParam) {
            setError(decodeURIComponent(errorParam));
        }

        if (token) {
            localStorage.setItem('karyam_auth_token', token);

            // Determine redirect based on role and department
            let redirectUrl = '/accounts';

            if (role === 'admin') {
                redirectUrl = '/admin/dashboard';
            } else if (department === 'HR') {
                redirectUrl = role === 'manager' ? '/hr/dashboard' : '/hr/employee-dashboard';
            } else if (department === 'Accounts' || department === 'Finance') {
                redirectUrl = role === 'manager' ? '/finance' : '/accounts/employee';
            } else {
                redirectUrl = '/accounts/employee';
            }

            // Force a reload/redirect to ensure AuthContext picks up the new token from storage
            // Note: Need to prepend /app since we're using window.location.href directly
            window.location.href = `/app${redirectUrl}`;
        }
    }, [searchParams]);

    // If already logged in, redirect
    React.useEffect(() => {
        if (isAuthenticated && user) {
            if (user.role === 'admin') {
                router.push('/admin/dashboard');
            } else if (user.department === 'HR') {
                router.push(user.role === 'manager' ? '/hr/dashboard' : '/hr/employee-dashboard');
            } else if (user.department === 'Accounts' || user.department === 'Finance') {
                router.push(user.role === 'manager' ? '/finance' : '/accounts/employee');
            } else {
                router.push('/accounts/employee');
            }
        }
    }, [isAuthenticated, user, router]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        // Simulate slight delay for UX
        await new Promise(resolve => setTimeout(resolve, 500));

        const result = await loginWithApi(password);

        if (result.success) {
            const loggedInUser = ACCOUNTS_USERS.find(u => u.password === password.toUpperCase().trim());
            if (loggedInUser) {
                if (loggedInUser.role === 'admin') {
                    router.push('/admin/dashboard');
                } else if (loggedInUser.department === 'HR') {
                    router.push(loggedInUser.role === 'manager' ? '/hr/dashboard' : '/hr/employee-dashboard');
                } else if (loggedInUser.department === 'Accounts' || loggedInUser.department === 'Finance') {
                    router.push(loggedInUser.role === 'manager' ? '/finance' : '/accounts/employee');
                } else {
                    router.push('/accounts/employee');
                }
            } else {
                router.push('/accounts/employee');
            }
        } else {
            setError(result.error || 'Login failed');
        }

        setIsLoading(false);
    };

    const handleSocialLogin = (provider: string) => {
        setError('');
        setIsLoading(true);
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
        window.location.href = `${apiUrl}/auth/login/${provider.toLowerCase()}`;
    };

    return (
        <React.Fragment>
            {/* Login Card */}
            <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="relative z-10 w-full max-w-md mx-4"
            >
                <div className="backdrop-blur-xl bg-gray-800/50 rounded-3xl border border-gray-700/50 shadow-2xl shadow-black/20 p-8 md:p-10">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 mb-4 shadow-lg shadow-blue-500/20"
                        >
                            <Building2 className="w-8 h-8 text-white" />
                        </motion.div>
                        <motion.h1
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="text-3xl font-bold text-white mb-2"
                        >
                            Karyam Accounts
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="text-gray-400 text-sm"
                        >
                            Sign in to access your dashboard
                        </motion.p>
                    </div>

                    {/* Social Login Buttons */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.45 }}
                        className="space-y-3 mb-6"
                    >
                        <button
                            type="button"
                            onClick={() => handleSocialLogin('Google')}
                            className="w-full flex items-center justify-center space-x-3 py-3 px-4 rounded-xl bg-white hover:bg-gray-100 text-gray-800 font-medium transition-all duration-300 shadow-sm"
                        >
                            <GoogleIcon />
                            <span>Continue with Google</span>
                        </button>
                        <button
                            type="button"
                            onClick={() => handleSocialLogin('Microsoft')}
                            className="w-full flex items-center justify-center space-x-3 py-3 px-4 rounded-xl bg-gray-700 hover:bg-gray-600 text-white font-medium transition-all duration-300 border border-gray-600"
                        >
                            <MicrosoftIcon />
                            <span>Continue with Microsoft</span>
                        </button>
                    </motion.div>

                    {/* Divider */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="flex items-center gap-4 mb-6"
                    >
                        <div className="flex-1 h-px bg-gray-600/50"></div>
                        <span className="text-xs text-gray-500 uppercase tracking-wider">or</span>
                        <div className="flex-1 h-px bg-gray-600/50"></div>
                    </motion.div>

                    {/* Login Form */}
                    <motion.form
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.55 }}
                        onSubmit={handleSubmit}
                        className="space-y-6"
                    >
                        {/* Password Field */}
                        <div className="space-y-2">
                            <label className="block text-sm font-medium text-gray-300">
                                Password
                            </label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Lock className="w-5 h-5 text-gray-500 group-focus-within:text-blue-400 transition-colors" />
                                </div>
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter your password"
                                    className="w-full pl-12 pr-12 py-4 bg-gray-700/50 border border-gray-600/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-300"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-500 hover:text-gray-300 transition-colors"
                                >
                                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                </button>
                            </div>
                        </div>

                        {/* Error Message */}
                        <AnimatePresence>
                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="flex items-center space-x-2 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm"
                                >
                                    <span className="w-2 h-2 rounded-full bg-red-500"></span>
                                    <span>{error}</span>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Submit Button */}
                        <motion.button
                            type="submit"
                            disabled={isLoading}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full py-4 px-6 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 shadow-lg shadow-blue-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center space-x-2"
                        >
                            {isLoading ? (
                                <Loader2 className="w-5 h-5 animate-spin" />
                            ) : (
                                <>
                                    <span>Sign In</span>
                                    <ArrowRight className="w-5 h-5" />
                                </>
                            )}
                        </motion.button>
                    </motion.form>

                    {/* Demo Credentials */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.7 }}
                        className="mt-8 pt-6 border-t border-gray-700/50"
                    >
                        <p className="text-center text-gray-500 text-xs mb-4">Demo Credentials</p>
                        <div className="grid grid-cols-2 gap-3">
                            <div className="col-span-2 p-3 rounded-lg bg-red-900/30 border border-red-700/50 text-center">
                                <p className="text-xs text-red-400 mb-1">Admin (Full Access)</p>
                                <p className="text-sm font-mono text-red-300">ABC123 or Google: itadmin@deepsoft.io</p>
                            </div>
                            <div className="p-3 rounded-lg bg-gray-700/30 border border-gray-600/30 text-center">
                                <p className="text-xs text-gray-400 mb-1">Accounts Manager</p>
                                <p className="text-sm font-mono text-blue-400">AM1</p>
                                <p className="text-xs font-mono text-gray-500 mt-1">Google: accounthead@deepsoft.io</p>
                            </div>
                            <div className="p-3 rounded-lg bg-gray-700/30 border border-gray-600/30 text-center">
                                <p className="text-xs text-gray-400 mb-1">Accounts Employees</p>
                                <p className="text-sm font-mono text-emerald-400">AE1, AE2, AE3</p>
                            </div>
                            <div className="p-3 rounded-lg bg-gray-700/30 border border-gray-600/30 text-center">
                                <p className="text-xs text-gray-400 mb-1">HR Manager</p>
                                <p className="text-sm font-mono text-purple-400">HRM1</p>
                                <p className="text-xs font-mono text-gray-500 mt-1">Google: hrmanager@deepsoft.io</p>
                            </div>
                            <div className="p-3 rounded-lg bg-gray-700/30 border border-gray-600/30 text-center">
                                <p className="text-xs text-gray-400 mb-1">HR Employee</p>
                                <p className="text-sm font-mono text-pink-400">HRE1</p>
                                <p className="text-xs font-mono text-gray-500 mt-1">Google: hremployee@deepsoft.io</p>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Footer */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="text-center text-gray-600 text-xs mt-6"
                >
                    © 2026 Karyam.ai • Accounts Module
                </motion.p>
            </motion.div>
        </React.Fragment>
    );
}

export default function LoginPage() {
    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
            {/* Dark theme gradient background matching app dark mode */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-40"></div>

                {/* Subtle floating orbs matching dark theme */}
                <motion.div
                    animate={{
                        x: [0, 100, 0],
                        y: [0, -50, 0],
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
                />
                <motion.div
                    animate={{
                        x: [0, -80, 0],
                        y: [0, 80, 0],
                    }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl"
                />
                <motion.div
                    animate={{
                        x: [0, 60, 0],
                        y: [0, -40, 0],
                    }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    className="absolute top-1/2 right-1/3 w-64 h-64 bg-gray-500/10 rounded-full blur-3xl"
                />
            </div>

            <Suspense fallback={
                <div className="flex items-center justify-center z-20">
                    <Loader2 className="w-8 h-8 animate-spin text-white" />
                </div>
            }>
                <LoginContent />
            </Suspense>
        </div>
    );
}
