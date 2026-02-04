'use client';

import React, { useState, useEffect } from 'react';
import { MainLayout } from '@/components/MainLayout';
import { useAuth } from '@/contexts/AuthContext';
import { motion } from 'framer-motion';
import {
    Users, Shield, Building2, TrendingUp, DollarSign,
    FileText, Briefcase, CheckCircle, AlertCircle, Clock,
    UserPlus, Settings, Activity, BarChart3, PieChart,
    ArrowUpRight, ArrowDownRight, Search, Filter, MoreHorizontal,
    Eye, Edit, Trash2, Plus, Download, Upload
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

// Types
interface AdminStats {
    total_users: number;
    admin_count: number;
    manager_count: number;
    employee_count: number;
    total_employees: number;
    total_candidates: number;
    active_candidates: number;
    pending_expenses: number;
    total_expense_amount: number;
    pending_invoices: number;
    overdue_invoices: number;
    total_projects: number;
    total_tasks: number;
    in_progress_tasks: number;
    total_assets: number;
    total_liabilities: number;
}

interface User {
    id: string;
    name: string;
    email: string;
    role: string;
    department: string;
    position?: string;
    avatar?: string;
}

export default function AdminDashboard() {
    // API Configuration
    const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
    const { user } = useAuth();
    const router = useRouter();
    const [stats, setStats] = useState<AdminStats | null>(null);
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedRole, setSelectedRole] = useState<string>('all');

    // Mock data for now - will be replaced with API calls
    useEffect(() => {
        // Check if user is admin
        if (user && user.role !== 'admin') {
            router.push('/login');
            return;
        }

        // Fetch stats and users from API
        const fetchData = async () => {
            try {
                const token = localStorage.getItem('karyam_auth_token');
                const headers = {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                };

                // Fetch dashboard stats
                const statsRes = await fetch(`${API_BASE_URL}/admin/dashboard/stats`, { headers });
                if (statsRes.ok) {
                    const statsData = await statsRes.json();
                    setStats(statsData);
                }

                // Fetch all users
                const usersRes = await fetch(`${API_BASE_URL}/admin/users`, { headers });
                if (usersRes.ok) {
                    const usersData = await usersRes.json();
                    setUsers(usersData);
                }
            } catch (error) {
                console.error('Error fetching admin data:', error);
                // Set mock data as fallback
                setStats({
                    total_users: 8,
                    admin_count: 1,
                    manager_count: 2,
                    employee_count: 5,
                    total_employees: 5,
                    total_candidates: 3,
                    active_candidates: 2,
                    pending_expenses: 2,
                    total_expense_amount: 1454,
                    pending_invoices: 2,
                    overdue_invoices: 1,
                    total_projects: 3,
                    total_tasks: 7,
                    in_progress_tasks: 2,
                    total_assets: 955000,
                    total_liabilities: 257000
                });
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [user, router]);

    const filteredUsers = users.filter(u => {
        const matchesSearch = u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            u.email.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesRole = selectedRole === 'all' || u.role === selectedRole;
        return matchesSearch && matchesRole;
    });

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(value);
    };

    const kpiCards = [
        {
            title: 'Total Users',
            value: stats?.total_users || 0,
            subtitle: `${stats?.admin_count || 0} admins, ${stats?.manager_count || 0} managers, ${stats?.employee_count || 0} employees`,
            icon: Users,
            color: 'blue',
            href: '/admin/users'
        },
        {
            title: 'Active Candidates',
            value: stats?.active_candidates || 0,
            subtitle: `${stats?.total_candidates || 0} total candidates`,
            icon: Briefcase,
            color: 'purple',
            href: '/hr/recruitment'
        },
        {
            title: 'Pending Approvals',
            value: (stats?.pending_expenses || 0) + (stats?.pending_invoices || 0),
            subtitle: `${stats?.pending_expenses || 0} expenses, ${stats?.pending_invoices || 0} invoices`,
            icon: Clock,
            color: 'amber',
            href: '/finance/expenses'
        },
        {
            title: 'Total Assets',
            value: formatCurrency(stats?.total_assets || 0),
            subtitle: `Liabilities: ${formatCurrency(stats?.total_liabilities || 0)}`,
            icon: DollarSign,
            color: 'emerald',
            href: '/finance/general-ledger'
        }
    ];

    const quickActions = [
        { label: 'Add User', icon: UserPlus, href: '/admin/users/new', color: 'blue' },
        { label: 'View Reports', icon: BarChart3, href: '/admin/reports', color: 'purple' },
        { label: 'System Settings', icon: Settings, href: '/admin/settings', color: 'gray' },
        { label: 'Activity Log', icon: Activity, href: '/admin/activity', color: 'emerald' }
    ];

    const moduleCards = [
        { title: 'Human Resources', description: 'Manage recruitment, onboarding, and performance', icon: Users, href: '/hr/dashboard', color: 'purple' },
        { title: 'Finance & Accounting', description: 'Manage ledger, expenses, payroll, and taxes', icon: DollarSign, href: '/finance', color: 'emerald' },
        { title: 'Workstream', description: 'Projects, tasks, and sprints management', icon: Briefcase, href: '/workstream', color: 'blue' },
        { title: 'User Management', description: 'Create, update, and manage system users', icon: Shield, href: '/admin/users', color: 'red' },
        { title: 'Documents', description: 'Company policies and document management', icon: FileText, href: '/documents', color: 'orange' },
        { title: 'Team Calendar', description: 'Events, holidays, and schedules', icon: Building2, href: '/team-calendar', color: 'cyan' }
    ];

    const getColorClasses = (color: string) => {
        const colors: Record<string, { bg: string; text: string; border: string }> = {
            blue: { bg: 'bg-blue-50 dark:bg-blue-900/20', text: 'text-blue-600 dark:text-blue-400', border: 'border-blue-200 dark:border-blue-800' },
            purple: { bg: 'bg-purple-50 dark:bg-purple-900/20', text: 'text-purple-600 dark:text-purple-400', border: 'border-purple-200 dark:border-purple-800' },
            emerald: { bg: 'bg-emerald-50 dark:bg-emerald-900/20', text: 'text-emerald-600 dark:text-emerald-400', border: 'border-emerald-200 dark:border-emerald-800' },
            amber: { bg: 'bg-amber-50 dark:bg-amber-900/20', text: 'text-amber-600 dark:text-amber-400', border: 'border-amber-200 dark:border-amber-800' },
            red: { bg: 'bg-red-50 dark:bg-red-900/20', text: 'text-red-600 dark:text-red-400', border: 'border-red-200 dark:border-red-800' },
            orange: { bg: 'bg-orange-50 dark:bg-orange-900/20', text: 'text-orange-600 dark:text-orange-400', border: 'border-orange-200 dark:border-orange-800' },
            cyan: { bg: 'bg-cyan-50 dark:bg-cyan-900/20', text: 'text-cyan-600 dark:text-cyan-400', border: 'border-cyan-200 dark:border-cyan-800' },
            gray: { bg: 'bg-gray-50 dark:bg-gray-900/20', text: 'text-gray-600 dark:text-gray-400', border: 'border-gray-200 dark:border-gray-800' }
        };
        return colors[color] || colors.blue;
    };

    if (loading) {
        return (
            <MainLayout>
                <div className="min-h-screen flex items-center justify-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                </div>
            </MainLayout>
        );
    }

    return (
        <MainLayout>
            <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-red-50/30 dark:from-gray-900 dark:via-gray-900 dark:to-red-900/10 p-6">
                {/* Header */}
                <div className="bg-gradient-to-r from-red-600 to-rose-700 rounded-2xl p-8 text-white relative overflow-hidden shadow-lg mb-8">
                    <div className="relative z-10 flex items-center justify-between">
                        <div className="flex items-center space-x-6">
                            <img
                                src={user?.avatar || "https://ui-avatars.com/api/?name=Admin&background=dc2626&color=fff"}
                                alt="Profile"
                                className="w-20 h-20 rounded-full border-4 border-white/20 shadow-xl"
                            />
                            <div>
                                <h1 className="text-3xl font-bold mb-2">Welcome, Administrator!</h1>
                                <p className="text-red-100 text-lg">
                                    Full system access • {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                                </p>
                            </div>
                        </div>
                        <div className="hidden md:flex items-center space-x-3">
                            <Link
                                href="/admin/users/new"
                                className="flex items-center space-x-2 px-6 py-3 bg-white/20 hover:bg-white/30 text-white rounded-xl transition-all font-semibold backdrop-blur-sm border border-white/30 shadow-lg"
                            >
                                <UserPlus className="w-5 h-5" />
                                <span>Add User</span>
                            </Link>
                        </div>
                    </div>
                    {/* Decorative elements */}
                    <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-48 h-48 bg-black/10 rounded-full blur-3xl"></div>
                </div>

                {/* KPI Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {kpiCards.map((kpi, index) => {
                        const colors = getColorClasses(kpi.color);
                        return (
                            <motion.div
                                key={kpi.title}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Link href={kpi.href}>
                                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all cursor-pointer group">
                                        <div className="flex items-center justify-between mb-4">
                                            <div className={`p-3 rounded-xl ${colors.bg}`}>
                                                <kpi.icon className={`w-6 h-6 ${colors.text}`} />
                                            </div>
                                            <ArrowUpRight className="w-5 h-5 text-gray-400 group-hover:text-blue-500 transition-colors" />
                                        </div>
                                        <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                                            {kpi.value}
                                        </div>
                                        <div className="text-sm font-medium text-gray-600 dark:text-gray-300">{kpi.title}</div>
                                        <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">{kpi.subtitle}</div>
                                    </div>
                                </Link>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Quick Actions */}
                <div className="mb-8">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {quickActions.map((action, index) => {
                            const colors = getColorClasses(action.color);
                            return (
                                <motion.div
                                    key={action.label}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.3 + index * 0.1 }}
                                >
                                    <Link href={action.href}>
                                        <div className={`p-4 rounded-xl border ${colors.border} ${colors.bg} hover:shadow-md transition-all cursor-pointer group`}>
                                            <div className="flex items-center space-x-3">
                                                <action.icon className={`w-5 h-5 ${colors.text}`} />
                                                <span className={`font-medium ${colors.text}`}>{action.label}</span>
                                            </div>
                                        </div>
                                    </Link>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                {/* Module Access Cards */}
                <div className="mb-8">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">System Modules</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {moduleCards.map((module, index) => {
                            const colors = getColorClasses(module.color);
                            return (
                                <motion.div
                                    key={module.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.4 + index * 0.1 }}
                                >
                                    <Link href={module.href}>
                                        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-700 hover:shadow-xl hover:border-gray-200 dark:hover:border-gray-600 transition-all cursor-pointer group h-full">
                                            <div className="flex items-start space-x-4">
                                                <div className={`p-3 rounded-xl ${colors.bg} shrink-0`}>
                                                    <module.icon className={`w-6 h-6 ${colors.text}`} />
                                                </div>
                                                <div className="flex-1">
                                                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                                        {module.title}
                                                    </h3>
                                                    <p className="text-sm text-gray-500 dark:text-gray-400">
                                                        {module.description}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                {/* Recent Users Table */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-700 overflow-hidden"
                >
                    <div className="p-6 border-b border-gray-100 dark:border-gray-700">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">System Users</h2>
                            <div className="flex items-center space-x-3">
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                                    <input
                                        type="text"
                                        placeholder="Search users..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="pl-9 pr-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <select
                                    value={selectedRole}
                                    onChange={(e) => setSelectedRole(e.target.value)}
                                    className="px-3 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="all">All Roles</option>
                                    <option value="admin">Admins</option>
                                    <option value="manager">Managers</option>
                                    <option value="employee">Employees</option>
                                </select>
                                <Link
                                    href="/admin/users"
                                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors"
                                >
                                    View All
                                </Link>
                            </div>
                        </div>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50 dark:bg-gray-900/50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">User</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Role</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Department</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Position</th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                                {filteredUsers.slice(0, 5).map((u) => (
                                    <tr key={u.id} className="hover:bg-gray-50 dark:hover:bg-gray-900/30 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center space-x-3">
                                                <img
                                                    src={u.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(u.name)}&background=random`}
                                                    alt={u.name}
                                                    className="w-10 h-10 rounded-full"
                                                />
                                                <div>
                                                    <div className="text-sm font-medium text-gray-900 dark:text-white">{u.name}</div>
                                                    <div className="text-xs text-gray-500 dark:text-gray-400">{u.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${u.role === 'admin'
                                                ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                                                : u.role === 'manager'
                                                    ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400'
                                                    : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                                                }`}>
                                                {u.role.charAt(0).toUpperCase() + u.role.slice(1)}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                                            {u.department}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                                            {u.position || '-'}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <div className="flex items-center justify-end space-x-2">
                                                <button className="p-1 text-gray-400 hover:text-blue-600 transition-colors">
                                                    <Eye className="w-4 h-4" />
                                                </button>
                                                <button className="p-1 text-gray-400 hover:text-emerald-600 transition-colors">
                                                    <Edit className="w-4 h-4" />
                                                </button>
                                                {u.id !== user?.id && (
                                                    <button className="p-1 text-gray-400 hover:text-red-600 transition-colors">
                                                        <Trash2 className="w-4 h-4" />
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {filteredUsers.length === 0 && (
                        <div className="p-8 text-center text-gray-500 dark:text-gray-400">
                            No users found matching your criteria.
                        </div>
                    )}
                </motion.div>

                {/* System Status Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7 }}
                        className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-700"
                    >
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-4">HR Overview</h3>
                        <div className="space-y-3">
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600 dark:text-gray-400">Total Employees</span>
                                <span className="font-semibold text-gray-900 dark:text-white">{stats?.total_employees || 0}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600 dark:text-gray-400">Open Positions</span>
                                <span className="font-semibold text-gray-900 dark:text-white">{stats?.active_candidates || 0}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600 dark:text-gray-400">Total Candidates</span>
                                <span className="font-semibold text-gray-900 dark:text-white">{stats?.total_candidates || 0}</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 }}
                        className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-700"
                    >
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Finance Overview</h3>
                        <div className="space-y-3">
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600 dark:text-gray-400">Total Assets</span>
                                <span className="font-semibold text-emerald-600">{formatCurrency(stats?.total_assets || 0)}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600 dark:text-gray-400">Total Liabilities</span>
                                <span className="font-semibold text-red-600">{formatCurrency(stats?.total_liabilities || 0)}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600 dark:text-gray-400">Net Worth</span>
                                <span className="font-semibold text-gray-900 dark:text-white">{formatCurrency((stats?.total_assets || 0) - (stats?.total_liabilities || 0))}</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.9 }}
                        className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-700"
                    >
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Workstream Overview</h3>
                        <div className="space-y-3">
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600 dark:text-gray-400">Active Projects</span>
                                <span className="font-semibold text-gray-900 dark:text-white">{stats?.total_projects || 0}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600 dark:text-gray-400">Total Tasks</span>
                                <span className="font-semibold text-gray-900 dark:text-white">{stats?.total_tasks || 0}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600 dark:text-gray-400">In Progress</span>
                                <span className="font-semibold text-blue-600">{stats?.in_progress_tasks || 0}</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </MainLayout>
    );
}
