'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ClipboardList, BookOpen, Clock, Calendar, CheckSquare, Bell } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

export default function HREmployeeDashboard() {
    const { user } = useAuth();

    // Mock user if context is empty during initial load
    const displayUser = user || {
        name: 'John Krasinski',
        position: 'Recruitment Specialist',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop'
    };

    const tasks = [
        { id: 1, title: 'Screen 5 new Data Analyst candidates', due: 'Today', priority: 'High', completed: false },
        { id: 2, title: 'Update Holiday Policy document', due: 'Tomorrow', priority: 'Medium', completed: false },
        { id: 3, title: 'Call with Michael Scott regarding branch merger', due: 'Jan 15', priority: 'Low', completed: true },
    ];

    const announcements = [
        { id: 1, title: 'New Health Benefits Portal', date: 'Jan 10', content: 'We have migrated to a new provider. Please update your details.' },
        { id: 2, title: 'Quarterly Review Cycle', date: 'Jan 05', content: 'Performance reviews will begin next week.' },
    ];

    return (
        <div className="space-y-6">
            {/* Wellbeing / Welcome Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 text-white relative overflow-hidden shadow-lg">
                <div className="relative z-10 flex items-center space-x-6">
                    <img
                        src={displayUser.avatar}
                        alt="Profile"
                        className="w-20 h-20 rounded-full border-4 border-white/20 shadow-xl"
                    />
                    <div>
                        <h1 className="text-3xl font-bold mb-2">Hello, {displayUser.name?.split(' ')[0]}!</h1>
                        <p className="text-blue-100 text-lg">You have <span className="font-bold text-white">2 pending tasks</span> for today. Keep up the good work!</p>
                    </div>
                </div>
                {/* Decorative circles */}
                <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-48 h-48 bg-black/10 rounded-full blur-3xl"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* My Tasks */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex justify-between items-center">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">My Tasks</h3>
                        <div className="flex space-x-2">
                            <button className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300">View All</button>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                        {tasks.map((task) => (
                            <div key={task.id} className="p-4 border-b border-gray-100 dark:border-gray-700 last:border-0 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors flex items-center justify-between group">
                                <div className="flex items-center space-x-4">
                                    <button className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors
                                        ${task.completed ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-gray-300 dark:border-gray-600 text-transparent hover:border-emerald-500'}`}>
                                        <CheckSquare className="w-3 h-3" />
                                    </button>
                                    <div>
                                        <p className={`font-medium ${task.completed ? 'text-gray-400 line-through' : 'text-gray-900 dark:text-white'}`}>
                                            {task.title}
                                        </p>
                                        <div className="flex items-center space-x-3 mt-1 text-xs text-gray-500 dark:text-gray-400">
                                            <span className="flex items-center text-orange-500">
                                                <Clock className="w-3 h-3 mr-1" />
                                                {task.due}
                                            </span>
                                            <span className={`px-1.5 py-0.5 rounded-md ${task.priority === 'High' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                                                    'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                                                }`}>
                                                {task.priority} Priority
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-orange-50 dark:bg-orange-900/10 p-5 rounded-2xl border border-orange-100 dark:border-orange-900/30">
                            <Clock className="w-6 h-6 text-orange-600 dark:text-orange-400 mb-3" />
                            <h4 className="text-2xl font-bold text-gray-900 dark:text-white">32h</h4>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Hours Logged This Week</p>
                        </div>
                        <div className="bg-purple-50 dark:bg-purple-900/10 p-5 rounded-2xl border border-purple-100 dark:border-purple-900/30">
                            <Calendar className="w-6 h-6 text-purple-600 dark:text-purple-400 mb-3" />
                            <h4 className="text-2xl font-bold text-gray-900 dark:text-white">12</h4>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Days of Leave Available</p>
                        </div>
                    </div>
                </div>

                {/* Right Column - Announcements & Quick Links */}
                <div className="space-y-6">
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="font-bold text-gray-900 dark:text-white">Announcements</h3>
                            <Bell className="w-5 h-5 text-gray-400" />
                        </div>
                        <div className="space-y-4">
                            {announcements.map((item) => (
                                <div key={item.id} className="pb-4 border-b border-gray-100 dark:border-gray-700 last:border-0 last:pb-0">
                                    <p className="text-xs text-blue-600 dark:text-blue-400 font-semibold mb-1">{item.date}</p>
                                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">{item.title}</h4>
                                    <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2">{item.content}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
                        <h3 className="font-bold text-gray-900 dark:text-white mb-4">Quick Links</h3>
                        <div className="space-y-2">
                            <button className="w-full text-left px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-700/50 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-sm font-medium text-gray-700 dark:text-gray-200 transition-colors flex items-center">
                                <ClipboardList className="w-4 h-4 mr-3 text-gray-500" />
                                Review Policies
                            </button>
                            <button className="w-full text-left px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-700/50 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-sm font-medium text-gray-700 dark:text-gray-200 transition-colors flex items-center">
                                <BookOpen className="w-4 h-4 mr-3 text-gray-500" />
                                Training Portal
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
