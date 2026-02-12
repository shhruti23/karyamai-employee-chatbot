'use client';

import React, { useState, useEffect } from 'react';
import { MainLayout } from '@/components/MainLayout';
import { useAuth } from '@/contexts/AuthContext';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
    ChevronLeft, BarChart2, Users, Building2, Activity,
    TrendingUp, TrendingDown, Clock, CheckCircle, AlertCircle,
    Briefcase, UserCheck, UserX, RefreshCw
} from 'lucide-react';

interface DashboardStats {
    total_users: number;
    total_employees: number;
    total_departments: number;
    total_tasks: number;
    pending_tasks: number;
    completed_tasks: number;
    active_projects: number;
}

interface DepartmentOverview {
    name: string;
    employee_count: number;
    manager_count: number;
}

interface ActivityItem {
    id: string;
    action: string;
    user: string;
    timestamp: string;
    details?: string;
}

export default function AdminReportsPage() {
    const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
    const { user } = useAuth();
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [departments, setDepartments] = useState<DepartmentOverview[]>([]);
    const [activities, setActivities] = useState<ActivityItem[]>([]);
    const [refreshing, setRefreshing] = useState(false);

    useEffect(() => {
        if (user && user.role !== 'admin') {
            router.push('/login');
            return;
        }
        fetchReportData();
    }, [user, router]);

    const fetchReportData = async () => {
        try {
            setRefreshing(true);
            setError(null);
            const token = localStorage.getItem('karyam_auth_token');

            // Fetch dashboard stats
            const statsResponse = await fetch(`${API_BASE_URL}/admin/dashboard`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (statsResponse.ok) {
                const statsData = await statsResponse.json();
                setStats(statsData);
            }

            // Fetch departments overview
            const deptResponse = await fetch(`${API_BASE_URL}/admin/departments`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (deptResponse.ok) {
                const deptData = await deptResponse.json();
                setDepartments(deptData);
            }

            // Fetch recent activity
            const activityResponse = await fetch(`${API_BASE_URL}/admin/activity?limit=10`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (activityResponse.ok) {
                const activityData = await activityResponse.json();
                setActivities(activityData);
            }

        } catch (err) {
            console.error('Error fetching report data:', err);
            setError('Failed to load report data');
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    const StatCard = ({ title, value, icon: Icon, trend, trendValue, color }: {
        title: string;
        value: number | string;
        icon: React.ElementType;
        trend?: 'up' | 'down' | 'neutral';
        trendValue?: string;
        color: string;
    }) => (
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl ${color}`}>
                    <Icon className="w-6 h-6 text-white" />
                </div>
                {trend && trendValue && (
                    <div className={`flex items-center space-x-1 text-sm ${trend === 'up' ? 'text-green-600' : trend === 'down' ? 'text-red-600' : 'text-gray-500'
                        }`}>
                        {trend === 'up' ? <TrendingUp className="w-4 h-4" /> :
                            trend === 'down' ? <TrendingDown className="w-4 h-4" /> : null}
                        <span>{trendValue}</span>
                    </div>
                )}
            </div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{value}</div>
            <div className="text-sm text-gray-500 dark:text-gray-400">{title}</div>
        </div>
    );

    if (loading) {
        return (
            <MainLayout>
                <div className="min-h-screen flex items-center justify-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
                </div>
            </MainLayout>
        );
    }

    return (
        <MainLayout>
            <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-red-50/30 dark:from-gray-900 dark:via-gray-900 dark:to-red-900/10 p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center space-x-4">
                        <Link href="/admin/dashboard" className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
                            <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                        </Link>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">System Reports</h1>
                            <p className="text-gray-600 dark:text-gray-400">View system-wide analytics and reports</p>
                        </div>
                    </div>
                    <button
                        onClick={fetchReportData}
                        disabled={refreshing}
                        className="flex items-center space-x-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl font-medium transition-colors disabled:opacity-50"
                    >
                        <RefreshCw className={`w-5 h-5 ${refreshing ? 'animate-spin' : ''}`} />
                        <span>Refresh</span>
                    </button>
                </div>

                {error && (
                    <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-xl flex items-center space-x-2">
                        <AlertCircle className="w-5 h-5" />
                        <span>{error}</span>
                    </div>
                )}

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <StatCard
                        title="Total Users"
                        value={stats?.total_users || 0}
                        icon={Users}
                        color="bg-blue-600"
                        trend="up"
                        trendValue="+5%"
                    />
                    <StatCard
                        title="Total Employees"
                        value={stats?.total_employees || 0}
                        icon={UserCheck}
                        color="bg-green-600"
                    />
                    <StatCard
                        title="Departments"
                        value={stats?.total_departments || departments.length}
                        icon={Building2}
                        color="bg-purple-600"
                    />
                    <StatCard
                        title="Active Projects"
                        value={stats?.active_projects || 0}
                        icon={Briefcase}
                        color="bg-orange-600"
                    />
                </div>

                {/* Task Statistics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <StatCard
                        title="Total Tasks"
                        value={stats?.total_tasks || 0}
                        icon={Activity}
                        color="bg-indigo-600"
                    />
                    <StatCard
                        title="Completed Tasks"
                        value={stats?.completed_tasks || 0}
                        icon={CheckCircle}
                        color="bg-emerald-600"
                        trend="up"
                        trendValue="+12%"
                    />
                    <StatCard
                        title="Pending Tasks"
                        value={stats?.pending_tasks || 0}
                        icon={Clock}
                        color="bg-amber-600"
                    />
                </div>

                {/* Departments Overview & Recent Activity */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Departments */}
                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
                        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center space-x-2">
                            <Building2 className="w-5 h-5 text-purple-600" />
                            <span>Department Overview</span>
                        </h2>
                        {departments.length > 0 ? (
                            <div className="space-y-4">
                                {departments.map((dept, index) => (
                                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900/50 rounded-xl">
                                        <div>
                                            <div className="font-medium text-gray-900 dark:text-white">{dept.name}</div>
                                            <div className="text-sm text-gray-500 dark:text-gray-400">
                                                {dept.employee_count} employees • {dept.manager_count} managers
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <div className="w-24 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                                <div
                                                    className="bg-purple-600 h-2 rounded-full"
                                                    style={{ width: `${Math.min((dept.employee_count / 20) * 100, 100)}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                                <Building2 className="w-12 h-12 mx-auto mb-2 opacity-50" />
                                <p>No department data available</p>
                            </div>
                        )}
                    </div>

                    {/* Recent Activity */}
                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
                        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center space-x-2">
                            <Activity className="w-5 h-5 text-blue-600" />
                            <span>Recent Activity</span>
                        </h2>
                        {activities.length > 0 ? (
                            <div className="space-y-3 max-h-80 overflow-y-auto">
                                {activities.map((activity) => (
                                    <div key={activity.id} className="flex items-start space-x-3 p-3 hover:bg-gray-50 dark:hover:bg-gray-900/30 rounded-lg transition-colors">
                                        <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                                            <Activity className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-sm text-gray-900 dark:text-white">{activity.action}</p>
                                            <div className="flex items-center space-x-2 text-xs text-gray-500 dark:text-gray-400">
                                                <span>{activity.user}</span>
                                                <span>•</span>
                                                <span>{activity.timestamp}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                                <Activity className="w-12 h-12 mx-auto mb-2 opacity-50" />
                                <p>No recent activity</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}

