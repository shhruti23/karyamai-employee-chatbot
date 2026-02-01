'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, FileText, Calendar, Briefcase, TrendingUp, UserPlus, Clock, CheckCircle } from 'lucide-react';
import PostJobModal from '@/components/hr/PostJobModal';
import { useAuth } from '@/contexts/AuthContext';

const stats = [
    { label: 'Open Positions', value: '12', change: '+2', icon: Briefcase, color: 'blue' },
    { label: 'Total Applications', value: '1,234', change: '+15%', icon: FileText, color: 'purple' },
    { label: 'Interviews Scheduled', value: '45', change: '+5', icon: Calendar, color: 'orange' },
    { label: 'Total Employees', value: '156', change: '+12%', icon: Users, color: 'emerald' },
];

const recentApplications = [
    { id: 1, name: 'John Doe', role: 'Senior Developer', status: 'Reviewing', date: '2h ago', avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=random' },
    { id: 2, name: 'Alice Smith', role: 'UX Designer', status: 'Interview', date: '4h ago', avatar: 'https://ui-avatars.com/api/?name=Alice+Smith&background=random' },
    { id: 3, name: 'Bob Johnson', role: 'Product Manager', status: 'New', date: '1d ago', avatar: 'https://ui-avatars.com/api/?name=Bob+Johnson&background=random' },
    { id: 4, name: 'Eva Brown', role: 'Data Analyst', status: 'Rejected', date: '2d ago', avatar: 'https://ui-avatars.com/api/?name=Eva+Brown&background=random' },
];

export default function HRManagerDashboard() {
    const { user } = useAuth();
    const [isPostJobModalOpen, setIsPostJobModalOpen] = useState(false);

    const handleJobPosted = () => {
        // Here we would ideally refresh the stats or show a toast
        console.log('Job posted successfully!');
    };

    return (
        <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 text-white relative overflow-hidden shadow-lg">
                <div className="relative z-10 flex items-center justify-between">
                    <div className="flex items-center space-x-6">
                        <img
                            src={user?.avatar || "https://ui-avatars.com/api/?name=HR+Manager&background=random"}
                            alt="Profile"
                            className="w-20 h-20 rounded-full border-4 border-white/20 shadow-xl"
                        />
                        <div>
                            <h1 className="text-3xl font-bold mb-2">Hello, {user?.name?.split(' ')[0] || 'HR Team'}!</h1>
                            <p className="text-blue-100 text-lg">
                                Manage your recruitment pipeline and employees
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={() => setIsPostJobModalOpen(true)}
                        className="hidden md:flex items-center space-x-2 px-6 py-3 bg-white/20 hover:bg-white/30 text-white rounded-xl transition-all font-semibold backdrop-blur-sm border border-white/30 shadow-lg"
                    >
                        <UserPlus className="w-5 h-5" />
                        <span>Post Job</span>
                    </button>
                </div>
                {/* Mobile button */}
                <div className="md:hidden mt-6">
                    <button
                        onClick={() => setIsPostJobModalOpen(true)}
                        className="w-full flex items-center justify-center space-x-2 px-6 py-3 bg-white/20 hover:bg-white/30 text-white rounded-xl transition-all font-semibold backdrop-blur-sm border border-white/30 shadow-lg"
                    >
                        <UserPlus className="w-5 h-5" />
                        <span>Post Job</span>
                    </button>
                </div>
                {/* Decorative circles */}
                <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-48 h-48 bg-black/10 rounded-full blur-3xl"></div>
            </div>

            {/* KPI Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700"
                    >
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{stat.label}</p>
                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stat.value}</h3>
                            </div>
                            <div className={`p-3 rounded-xl bg-${stat.color}-50 dark:bg-${stat.color}-900/20 text-${stat.color}-600 dark:text-${stat.color}-400`}>
                                <stat.icon className="w-5 h-5" />
                            </div>
                        </div>
                        <div className="mt-4 flex items-center text-sm">
                            <span className="text-emerald-500 font-medium">{stat.change}</span>
                            <span className="text-gray-400 ml-1">vs last month</span>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Hiring Pipeline Chart Placeholder */}
                <div className="lg:col-span-2 bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">Hiring Pipeline</h3>
                        <select className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-1 text-sm">
                            <option>This Month</option>
                            <option>Last Month</option>
                        </select>
                    </div>
                    <div className="h-64 flex items-end justify-between space-x-2 px-4">
                        {[40, 65, 45, 80, 55, 70, 60].map((height, i) => (
                            <div key={i} className="w-full bg-blue-100 dark:bg-blue-900/20 rounded-t-lg relative group">
                                <div
                                    className="absolute bottom-0 w-full bg-blue-500 rounded-t-lg transition-all duration-500 group-hover:bg-blue-600"
                                    style={{ height: `${height}%` }}
                                ></div>
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between mt-4 text-xs text-gray-500">
                        <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                    </div>
                </div>

                {/* Recent Applications */}
                <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Recent Applications</h3>
                    <div className="space-y-4">
                        {recentApplications.map((app) => (
                            <div key={app.id} className="flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded-xl transition-colors">
                                <div className="flex items-center space-x-3">
                                    <img src={app.avatar} alt={app.name} className="w-10 h-10 rounded-full" />
                                    <div>
                                        <p className="text-sm font-semibold text-gray-900 dark:text-white">{app.name}</p>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">{app.role}</p>
                                    </div>
                                </div>
                                <span className={`px-2 py-1 text-xs font-medium rounded-lg 
                                    ${app.status === 'New' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                                        app.status === 'Reviewing' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                                            app.status === 'Interview' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' :
                                                'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400'}`}>
                                    {app.status}
                                </span>
                            </div>
                        ))}
                    </div>
                    <button className="w-full mt-4 py-2 text-sm text-blue-600 dark:text-blue-400 font-medium hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors">
                        View All Applications
                    </button>
                </div>
            </div>

            <PostJobModal
                isOpen={isPostJobModalOpen}
                onClose={() => setIsPostJobModalOpen(false)}
                onSuccess={handleJobPosted}
            />
        </div>
    );
}
