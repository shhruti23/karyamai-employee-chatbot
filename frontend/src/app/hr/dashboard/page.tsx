'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Users, FileText, Calendar, Briefcase, TrendingUp, UserPlus, Clock, CheckCircle, Loader2 } from 'lucide-react';
import PostJobModal from '@/components/hr/PostJobModal';
import { useAuth } from '@/contexts/AuthContext';
import { hrApi, employeeApi, Candidate } from '@/lib/api';



export default function HRManagerDashboard() {
    const { user, isAuthenticated, isLoading } = useAuth();
    const router = useRouter();
    const [isPostJobModalOpen, setIsPostJobModalOpen] = useState(false);
    const [candidates, setCandidates] = useState<Candidate[]>([]);
    const [statsData, setStatsData] = useState({
        openPositions: 0,
        totalApplications: 0,
        interviewsScheduled: 0,
        totalEmployees: 0,
    });
    const [dataLoading, setDataLoading] = useState(true);

    useEffect(() => {
        if (!isLoading) {
            if (!isAuthenticated) {
                router.push('/login');
            } else if (user?.role !== 'manager' && user?.role !== 'admin') {
                router.push('/hr/employee-dashboard');
            }
        }
    }, [user, isAuthenticated, isLoading, router]);

    useEffect(() => {
        if (isAuthenticated && user) {
            fetchDashboardData();
        }
    }, [isAuthenticated, user]);

    const fetchDashboardData = async () => {
        setDataLoading(true);
        try {
            const [candidatesRes, employeesRes, jobsRes] = await Promise.all([
                hrApi.listCandidates(),
                employeeApi.list(),
                hrApi.listJobs(),
            ]);

            if (candidatesRes.data) {
                setCandidates(candidatesRes.data);
                const interviewCount = candidatesRes.data.filter(c => c.status === 'interview').length;
                setStatsData(prev => ({
                    ...prev,
                    totalApplications: candidatesRes.data!.length,
                    interviewsScheduled: interviewCount,
                }));
            }

            if (employeesRes.data) {
                setStatsData(prev => ({ ...prev, totalEmployees: employeesRes.data!.length }));
            }

            if (jobsRes.data) {
                const openJobs = jobsRes.data.filter(j => j.status === 'Open').length;
                setStatsData(prev => ({ ...prev, openPositions: openJobs || jobsRes.data!.length }));
            }
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        } finally {
            setDataLoading(false);
        }
    };

    const handleJobPosted = () => {
        fetchDashboardData();
    };

    const getStatusLabel = (status: string) => {
        switch (status) {
            case 'applied': return 'New';
            case 'screening': return 'Screening';
            case 'interview': return 'Interview';
            case 'offer': return 'Offer';
            case 'hired': return 'Hired';
            case 'rejected': return 'Rejected';
            default: return status;
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'applied': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
            case 'screening': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
            case 'interview': return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400';
            case 'offer': return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400';
            case 'hired': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
            case 'rejected': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
            default: return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400';
        }
    };

    if (isLoading || !user) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
            </div>
        );
    }

    const stats = [
        { label: 'Open Positions', value: dataLoading ? '...' : String(statsData.openPositions), change: '+2', icon: Briefcase, color: 'blue' },
        { label: 'Total Applications', value: dataLoading ? '...' : String(statsData.totalApplications), change: '+15%', icon: FileText, color: 'purple' },
        { label: 'Interviews Scheduled', value: dataLoading ? '...' : String(statsData.interviewsScheduled), change: '+5', icon: Calendar, color: 'orange' },
        { label: 'Total Employees', value: dataLoading ? '...' : String(statsData.totalEmployees), change: '+12%', icon: Users, color: 'emerald' },
    ];

    const recentApplications = candidates.slice(0, 4);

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
                    {dataLoading ? (
                        <div className="flex items-center justify-center py-8">
                            <Loader2 className="w-6 h-6 text-blue-500 animate-spin" />
                        </div>
                    ) : recentApplications.length > 0 ? (
                        <div className="space-y-4">
                            {recentApplications.map((candidate) => (
                                <div key={candidate.id} className="flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded-xl transition-colors cursor-pointer"
                                    onClick={() => router.push('/hr/recruitment')}>
                                    <div className="flex items-center space-x-3">
                                        <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(candidate.name)}&background=random`} alt={candidate.name} className="w-10 h-10 rounded-full" />
                                        <div>
                                            <p className="text-sm font-semibold text-gray-900 dark:text-white">{candidate.name}</p>
                                            <p className="text-xs text-gray-500 dark:text-gray-400">{candidate.position}</p>
                                        </div>
                                    </div>
                                    <span className={`px-2 py-1 text-xs font-medium rounded-lg ${getStatusColor(candidate.status)}`}>
                                        {getStatusLabel(candidate.status)}
                                    </span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-8 text-gray-500">
                            <FileText className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                            <p className="text-sm">No applications yet</p>
                        </div>
                    )}
                    <button
                        onClick={() => router.push('/hr/recruitment')}
                        className="w-full mt-4 py-2 text-sm text-blue-600 dark:text-blue-400 font-medium hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                    >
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
