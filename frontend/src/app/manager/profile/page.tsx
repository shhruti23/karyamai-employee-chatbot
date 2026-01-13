'use client';

import React from 'react';
import { MainLayout } from '@/components/MainLayout';
import { Avatar } from '@/components/ui/Avatar';
import { MapPin, Link as LinkIcon, Mail, Calendar, Users, Briefcase, Award, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ManagerProfile() {
    return (
        <MainLayout>
            <div className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

                    {/* Cover Image & Profile Header */}
                    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden mb-6">
                        <div className="h-48 bg-gradient-to-r from-blue-600 to-indigo-700 animate-gradient"></div>
                        <div className="px-8 pb-8">
                            <div className="relative flex justify-between items-end -mt-16 mb-6">
                                <div className="rounded-full p-1.5 bg-white dark:bg-gray-800">
                                    <Avatar
                                        src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop"
                                        alt="John Doe"
                                        size="md"
                                        className="w-24 h-24 rounded-full border-4 border-white dark:border-gray-800 shadow-md"
                                    />
                                </div>
                                <div className="flex space-x-3 mb-2">
                                    <button className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-sm">
                                        Edit Profile
                                    </button>
                                    <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-medium rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                                        More
                                    </button>
                                </div>
                            </div>

                            <div>
                                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">John Doe</h1>
                                <p className="text-lg text-gray-600 dark:text-gray-400 font-medium mb-4">Senior Engineering Manager at Karyam.ai</p>

                                <div className="flex flex-wrap gap-4 text-sm text-gray-500 dark:text-gray-400">
                                    <div className="flex items-center">
                                        <Briefcase className="w-4 h-4 mr-1.5" />
                                        Engineering Dept
                                    </div>
                                    <div className="flex items-center">
                                        <MapPin className="w-4 h-4 mr-1.5" />
                                        San Francisco, CA
                                    </div>
                                    <div className="flex items-center">
                                        <LinkIcon className="w-4 h-4 mr-1.5" />
                                        <span className="text-blue-600 dark:text-blue-400 hover:underline cursor-pointer">linkedin.com/in/johndoe</span>
                                    </div>
                                    <div className="flex items-center">
                                        <Mail className="w-4 h-4 mr-1.5" />
                                        john.doe@karyam.ai
                                    </div>
                                    <div className="flex items-center">
                                        <Calendar className="w-4 h-4 mr-1.5" />
                                        Joined March 2019
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                        {/* Left Column: Stats & About */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Stats Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <motion.div whileHover={{ y: -2 }} className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
                                    <div className="flex items-center space-x-3 mb-2">
                                        <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-blue-600 dark:text-blue-400">
                                            <Users className="w-5 h-5" />
                                        </div>
                                        <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Direct Reports</span>
                                    </div>
                                    <p className="text-3xl font-bold text-gray-900 dark:text-white">12</p>
                                    <p className="text-xs text-green-600 mt-1 font-medium flex items-center">
                                        <TrendingUp className="w-3 h-3 mr-1" /> +2 this quarter
                                    </p>
                                </motion.div>
                                <motion.div whileHover={{ y: -2 }} className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
                                    <div className="flex items-center space-x-3 mb-2">
                                        <div className="p-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg text-purple-600 dark:text-purple-400">
                                            <Briefcase className="w-5 h-5" />
                                        </div>
                                        <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Projects Leads</span>
                                    </div>
                                    <p className="text-3xl font-bold text-gray-900 dark:text-white">8</p>
                                    <p className="text-xs text-gray-500 mt-1">Across 3 teams</p>
                                </motion.div>
                                <motion.div whileHover={{ y: -2 }} className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
                                    <div className="flex items-center space-x-3 mb-2">
                                        <div className="p-2 bg-orange-50 dark:bg-orange-900/20 rounded-lg text-orange-600 dark:text-orange-400">
                                            <Award className="w-5 h-5" />
                                        </div>
                                        <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Team Velocity</span>
                                    </div>
                                    <p className="text-3xl font-bold text-gray-900 dark:text-white">94%</p>
                                    <p className="text-xs text-green-600 mt-1 font-medium flex items-center">
                                        <TrendingUp className="w-3 h-3 mr-1" /> Top 5% in Org
                                    </p>
                                </motion.div>
                            </div>

                            {/* About Section */}
                            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">About</h3>
                                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                                    Experienced Engineering Manager with over 10 years of experience in building scalable distributed systems and leading high-performing teams. Passionate about fostering a culture of technical excellence, continuous learning, and psychological safety. Currently leading the Platform Engineering group at Karyam.ai, focusing on developer productivity and core infrastructure.
                                </p>
                            </div>

                            {/* Experience Section */}
                            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Experience</h3>
                                <div className="space-y-8">
                                    <div className="flex gap-4">
                                        <div className="mt-1">
                                            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-700 dark:text-blue-400 font-bold text-xl">
                                                K
                                            </div>
                                        </div>
                                        <div>
                                            <h4 className="text-base font-bold text-gray-900 dark:text-white">Senior Engineering Manager</h4>
                                            <p className="text-sm text-gray-600 dark:text-gray-400">Karyam.ai · Full-time</p>
                                            <p className="text-xs text-gray-400 mb-2">Mar 2019 - Present · 4 yrs 10 mos</p>
                                            <p className="text-sm text-gray-600 dark:text-gray-300">Leading the Core Platform team. Improved system uptime to 99.99% and reduced deployment time by 40%.</p>
                                        </div>
                                    </div>

                                    <div className="flex gap-4">
                                        <div className="mt-1">
                                            <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700/50 rounded-lg flex items-center justify-center text-gray-600 dark:text-gray-400 font-bold text-xl">
                                                T
                                            </div>
                                        </div>
                                        <div>
                                            <h4 className="text-base font-bold text-gray-900 dark:text-white">Engineering Lead</h4>
                                            <p className="text-sm text-gray-600 dark:text-gray-400">TechCorp Inc. · Full-time</p>
                                            <p className="text-xs text-gray-400 mb-2">Jun 2015 - Feb 2019 · 3 yrs 9 mos</p>
                                            <p className="text-sm text-gray-600 dark:text-gray-300">Led a team of 6 engineers building the flagship mobile application. Managed sprint planning and architectural reviews.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Skills & Recent Activity */}
                        <div className="space-y-6">
                            {/* Skills */}
                            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
                                <h3 className="text-base font-bold text-gray-900 dark:text-white mb-4">Top Skills</h3>
                                <div className="flex flex-wrap gap-2">
                                    {['Leadership', 'System Design', 'React', 'Node.js', 'Team Building', 'Agile', 'Cloud Architecture', 'Mentoring'].map((skill) => (
                                        <span key={skill} className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm font-medium">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Team Distribution (Mock Graph) */}
                            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
                                <h3 className="text-base font-bold text-gray-900 dark:text-white mb-4">Team Focus</h3>
                                <div className="space-y-4">
                                    <div>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span className="text-gray-600 dark:text-gray-300">Feature Dev</span>
                                            <span className="font-bold text-gray-900 dark:text-white">45%</span>
                                        </div>
                                        <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2">
                                            <div className="bg-blue-500 h-2 rounded-full w-[45%]"></div>
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span className="text-gray-600 dark:text-gray-300">Maintenance</span>
                                            <span className="font-bold text-gray-900 dark:text-white">30%</span>
                                        </div>
                                        <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2">
                                            <div className="bg-orange-500 h-2 rounded-full w-[30%]"></div>
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span className="text-gray-600 dark:text-gray-300">R&D</span>
                                            <span className="font-bold text-gray-900 dark:text-white">25%</span>
                                        </div>
                                        <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2">
                                            <div className="bg-purple-500 h-2 rounded-full w-[25%]"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
