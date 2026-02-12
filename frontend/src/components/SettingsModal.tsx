'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTheme } from 'next-themes';
import { Lock, Key, Smartphone, FileText, CheckCircle, AlertCircle, X, User, Bell, Shield, Palette } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

interface SettingsModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
    const [mounted, setMounted] = useState(false);
    const [activeTab, setActiveTab] = useState('profile');
    const { theme, setTheme } = useTheme();
    const { user } = useAuth();

    React.useEffect(() => {
        setMounted(true);
    }, []);

    if (!isOpen) return null;

    const tabs = [
        { id: 'profile', icon: User, label: 'Profile' },
        { id: 'appearance', icon: Palette, label: 'Appearance' },
        { id: 'notifications', icon: Bell, label: 'Notifications' },
        { id: 'security', icon: Shield, label: 'Security' },
    ];

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                {/* Backdrop */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                />

                {/* Glass Modal */}
                <motion.div
                    initial={{ scale: 0.95, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.95, opacity: 0, y: 20 }}
                    className="relative w-full max-w-4xl h-[600px] bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border border-white/20 dark:border-gray-700/50 rounded-3xl shadow-2xl flex overflow-hidden ring-1 ring-black/5"
                >
                    {/* Close Button */}
                    <button onClick={onClose} className="absolute top-4 right-4 p-2 text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors z-20">
                        <X className="w-6 h-6" />
                    </button>

                    {/* Sidebar */}
                    <div className="w-64 bg-white/50 dark:bg-black/20 border-r border-gray-200/50 dark:border-gray-700/50 p-6 flex flex-col backdrop-blur-md">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">Settings</h2>
                        <nav className="space-y-2">
                            {tabs.map(tab => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`
                                    w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                                    ${activeTab === tab.id
                                            ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                                            : 'text-gray-600 dark:text-gray-300 hover:bg-white/50 dark:hover:bg-white/10'}
                                `}
                                >
                                    <tab.icon className="w-5 h-5" />
                                    <span className="font-medium">{tab.label}</span>
                                </button>
                            ))}
                        </nav>
                    </div>

                    {/* Content Area */}
                    <div className="flex-1 p-8 overflow-y-auto custom-scrollbar bg-white/30 dark:bg-gray-900/30">
                        {activeTab === 'profile' && (
                            <div className="space-y-6 max-w-lg animate-fadeIn">
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 p-1">
                                        <img
                                            src={user?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'U')}&background=random`}
                                            className="w-full h-full rounded-full object-cover border-2 border-white dark:border-gray-900"
                                            alt={user?.name || 'Profile'}
                                        />
                                    </div>
                                    <button className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                                        Change Photo
                                    </button>
                                </div>

                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Display Name</label>
                                        <input type="text" defaultValue={user?.name || ''} className="w-full px-4 py-2 bg-white/50 dark:bg-black/20 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none backdrop-blur-sm" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email Address</label>
                                        <input type="email" defaultValue={user?.email || ''} className="w-full px-4 py-2 bg-white/50 dark:bg-black/20 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none backdrop-blur-sm" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Job Title</label>
                                        <input type="text" defaultValue={user?.position || ''} className="w-full px-4 py-2 bg-white/50 dark:bg-black/20 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none backdrop-blur-sm" />
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'appearance' && (
                            <div className="space-y-6 animate-fadeIn">
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Theme Preferences</h3>
                                <div className="grid grid-cols-3 gap-4">
                                    <button
                                        onClick={() => setTheme('system')}
                                        className={`border-2 rounded-xl p-4 bg-white dark:bg-gray-800 text-center cursor-pointer shadow-sm transition-all ${mounted && theme === 'system' ? 'border-blue-500 ring-2 ring-blue-500/20' : 'border-gray-200 dark:border-gray-700 hover:border-blue-400'}`}
                                    >
                                        <div className="w-full h-20 bg-gray-100 dark:bg-gray-900 rounded-lg mb-2 flex items-center justify-center text-xs text-gray-500">Auto</div>
                                        <span className={`font-medium ${mounted && theme === 'system' ? 'text-blue-600' : 'text-gray-900 dark:text-white'}`}>System</span>
                                    </button>
                                    <button
                                        onClick={() => setTheme('light')}
                                        className={`border-2 rounded-xl p-4 bg-white dark:bg-gray-800 text-center cursor-pointer shadow-sm transition-all ${mounted && theme === 'light' ? 'border-blue-500 ring-2 ring-blue-500/20' : 'border-gray-200 dark:border-gray-700 hover:border-blue-400'}`}
                                    >
                                        <div className="w-full h-20 bg-gray-50 rounded-lg mb-2 border border-gray-200 flex items-center justify-center text-xs text-gray-500">Light</div>
                                        <span className={`font-medium ${mounted && theme === 'light' ? 'text-blue-600' : 'text-gray-900 dark:text-white'}`}>Light</span>
                                    </button>
                                    <button
                                        onClick={() => setTheme('dark')}
                                        className={`border-2 rounded-xl p-4 bg-gray-900 text-center cursor-pointer shadow-sm transition-all ${mounted && theme === 'dark' ? 'border-blue-500 ring-2 ring-blue-500/20' : 'border-gray-700 hover:border-blue-400'}`}
                                    >
                                        <div className="w-full h-20 bg-black rounded-lg mb-2 border border-gray-700 flex items-center justify-center text-xs text-gray-500">Dark</div>
                                        <span className={`font-medium ${mounted && theme === 'dark' ? 'text-blue-400' : 'text-white'}`}>Dark</span>
                                    </button>
                                </div>
                            </div>
                        )}

                        {activeTab === 'notifications' && (
                            <div className="space-y-6 animate-fadeIn">
                                <div className="space-y-4">
                                    {['Email Notifications', 'Desktop Push', 'Task Updates', 'Team Mentions'].map((item, i) => (
                                        <div key={i} className="flex items-center justify-between p-4 bg-white/50 dark:bg-black/20 rounded-xl border border-gray-200 dark:border-gray-700/50 backdrop-blur-sm">
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-lg">
                                                    {i % 2 === 0 ? <Bell className="w-5 h-5" /> : <Smartphone className="w-5 h-5" />}
                                                </div>
                                                <span className="font-medium text-gray-900 dark:text-white">{item}</span>
                                            </div>
                                            <div className="relative inline-block w-12 h-6 transition duration-200 ease-in-out bg-blue-600 rounded-full cursor-pointer">
                                                <span className="absolute left-6 top-1 w-4 h-4 bg-white rounded-full transition-transform"></span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === 'security' && (
                            <div className="space-y-6 animate-fadeIn">
                                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-800 flex items-start gap-4">
                                    <Shield className="w-6 h-6 text-blue-600 dark:text-blue-400 mt-1" />
                                    <div>
                                        <h4 className="font-semibold text-gray-900 dark:text-white">Security Strength: Strong</h4>
                                        <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">Your account uses 2-factor authentication and a strong password.</p>
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <h4 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">Login & Recovery</h4>

                                    <button className="w-full flex items-center justify-between p-4 bg-white/50 dark:bg-black/20 rounded-xl border border-gray-200 dark:border-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg">
                                                <Key className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                                            </div>
                                            <div className="text-left">
                                                <p className="font-medium text-gray-900 dark:text-white">Change Password</p>
                                                <p className="text-xs text-gray-500">Last changed 3 months ago</p>
                                            </div>
                                        </div>
                                        <div className="text-blue-600 text-sm font-medium">Update</div>
                                    </button>

                                    <button className="w-full flex items-center justify-between p-4 bg-white/50 dark:bg-black/20 rounded-xl border border-gray-200 dark:border-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg">
                                                <Smartphone className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                                            </div>
                                            <div className="text-left">
                                                <p className="font-medium text-gray-900 dark:text-white">Two-Factor Authentication</p>
                                                <p className="text-xs text-green-600 flex items-center gap-1"><CheckCircle className="w-3 h-3" /> Enabled</p>
                                            </div>
                                        </div>
                                        <div className="relative inline-block w-12 h-6 bg-green-500 rounded-full cursor-pointer">
                                            <span className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full transition-transform"></span>
                                        </div>
                                    </button>
                                </div>

                                <div className="space-y-1">
                                    <h4 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">Device History</h4>
                                    <div className="p-4 bg-white/50 dark:bg-black/20 rounded-xl border border-gray-200 dark:border-gray-700/50">
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                                <div>
                                                    <p className="text-sm font-medium text-gray-900 dark:text-white">Windows PC (Chrome)</p>
                                                    <p className="text-xs text-gray-500">San Francisco, US • Active Now</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                                                <div>
                                                    <p className="text-sm font-medium text-gray-900 dark:text-white">iPhone 14 Pro</p>
                                                    <p className="text-xs text-gray-500">San Francisco, US • 2 hours ago</p>
                                                </div>
                                            </div>
                                            <button className="text-xs text-red-500 hover:text-red-600 font-medium">Log out</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
