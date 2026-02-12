'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useFinance } from '@/contexts/FinanceContext';
import { MainLayout } from '@/components/MainLayout';
import { motion } from 'framer-motion';
import {
    Users, DollarSign, FileText, TrendingUp, CheckCircle,
    Clock, AlertCircle, Receipt, ArrowUpRight, UserCheck,
    Mail, Phone, LogOut, ChevronRight
} from 'lucide-react';
import Link from 'next/link';

export default function ManagerDashboard() {
    const router = useRouter();
    const { user, isAuthenticated, isLoading, logout } = useAuth();
    const { expenses, invoices, getDashboardStats } = useFinance();
    const stats = getDashboardStats();

    // Replace hardcoded team with state
    const [team, setTeam] = React.useState<any[]>([]);
    const [teamLoading, setTeamLoading] = React.useState(true);
    const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

    useEffect(() => {
        if (!isLoading && (!isAuthenticated || !user)) {
            router.push('/login');
            return;
        } else if (!isLoading && user?.role !== 'manager') {
            router.push('/accounts/employee');
            return;
        }

        // Fetch actual team from API
        if (isAuthenticated) {
            const fetchTeam = async () => {
                try {
                    const token = localStorage.getItem('karyam_auth_token');
                    const response = await fetch(`${API_BASE_URL}/employees?department=Accounts`, {
                        headers: {
                            'Authorization': `Bearer ${token}`
                        }
                    });
                    if (response.ok) {
                        const data = await response.json();
                        // Filter to show only employees (not the manager themselves)
                        setTeam(data.filter((u: any) => u.role === 'employee'));
                    }
                } catch (error) {
                    console.error('Error fetching team:', error);
                } finally {
                    setTeamLoading(false);
                }
            };
            fetchTeam();
        }
    }, [user, isAuthenticated, isLoading, router]);

    const handleLogout = () => {
        logout();
        router.push('/login');
    };

    if (isLoading || !user) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
            </div>
        );
    }

    const pendingExpenses = expenses.filter(e => e.status === 'Submitted');
    const pendingInvoices = invoices.filter(i => i.status === 'Pending');
    const overdueInvoices = invoices.filter(i => i.status === 'Overdue');

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
        }).format(value);
    };

    return (
        <MainLayout>
            <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-purple-50/30 dark:from-gray-900 dark:via-gray-900 dark:to-purple-900/10 p-6">
                {/* Header with Profile */}
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                    <div className="flex items-center space-x-4">
                        <div>
                            <motion.h1
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white"
                            >
                                Welcome back, {user.name.split(' ')[0]}!
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.1 }}
                                className="text-gray-500 dark:text-gray-400"
                            >
                                {user.position} • {user.department} Department
                            </motion.p>
                        </div>
                    </div>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    {[
                        { label: 'Total Revenue', value: formatCurrency(stats.totalRevenue), icon: TrendingUp, color: 'emerald', change: '+12.5%' },
                        { label: 'Pending Approvals', value: pendingExpenses.length, icon: Clock, color: 'amber', sublabel: 'expenses' },
                        { label: 'Cash Balance', value: formatCurrency(stats.cashBalance), icon: DollarSign, color: 'blue', change: '+5.1%' },
                        { label: 'Team Members', value: team.length, icon: Users, color: 'purple', sublabel: 'active' },
                    ].map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow"
                        >
                            <div className="flex items-center justify-between mb-3">
                                <div className={`p-2.5 rounded-xl bg-${stat.color}-50 dark:bg-${stat.color}-900/20`}>
                                    <stat.icon className={`w-5 h-5 text-${stat.color}-600 dark:text-${stat.color}-400`} />
                                </div>
                                {stat.change && (
                                    <span className="text-xs font-medium text-emerald-600 flex items-center">
                                        <ArrowUpRight className="w-3 h-3" />
                                        {stat.change}
                                    </span>
                                )}
                            </div>
                            <div className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</div>
                            <div className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1">
                                {stat.label}
                                {stat.sublabel && <span className="text-xs opacity-70">({stat.sublabel})</span>}
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Action Items */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 shadow-sm"
                    >
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                            <AlertCircle className="w-5 h-5 text-amber-500" />
                            Action Required
                        </h2>
                        <div className="space-y-3">
                            {pendingExpenses.length > 0 && (
                                <Link href="/finance/expenses" className="flex items-center justify-between p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-100 dark:border-amber-900/30 hover:bg-amber-100 dark:hover:bg-amber-900/30 transition-colors group">
                                    <div className="flex items-center space-x-3">
                                        <Receipt className="w-5 h-5 text-amber-600" />
                                        <div>
                                            <p className="font-medium text-amber-800 dark:text-amber-300">{pendingExpenses.length} Expense(s) Pending Approval</p>
                                            <p className="text-sm text-amber-600 dark:text-amber-400">
                                                Total: {formatCurrency(pendingExpenses.reduce((sum, e) => sum + e.amount, 0))}
                                            </p>
                                        </div>
                                    </div>
                                    <ChevronRight className="w-5 h-5 text-amber-500 group-hover:translate-x-1 transition-transform" />
                                </Link>
                            )}

                            {overdueInvoices.length > 0 && (
                                <Link href="/finance/accounts-receivable" className="flex items-center justify-between p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/30 hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors group">
                                    <div className="flex items-center space-x-3">
                                        <AlertCircle className="w-5 h-5 text-red-600" />
                                        <div>
                                            <p className="font-medium text-red-800 dark:text-red-300">{overdueInvoices.length} Overdue Invoice(s)</p>
                                            <p className="text-sm text-red-600 dark:text-red-400">
                                                Outstanding: {formatCurrency(overdueInvoices.reduce((sum, i) => sum + i.amount, 0))}
                                            </p>
                                        </div>
                                    </div>
                                    <ChevronRight className="w-5 h-5 text-red-500 group-hover:translate-x-1 transition-transform" />
                                </Link>
                            )}

                            {pendingInvoices.length > 0 && (
                                <Link href="/finance/accounts-payable" className="flex items-center justify-between p-4 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900/30 hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors group">
                                    <div className="flex items-center space-x-3">
                                        <FileText className="w-5 h-5 text-blue-600" />
                                        <div>
                                            <p className="font-medium text-blue-800 dark:text-blue-300">{pendingInvoices.length} Pending Invoice(s)</p>
                                            <p className="text-sm text-blue-600 dark:text-blue-400">
                                                To process: {formatCurrency(pendingInvoices.reduce((sum, i) => sum + i.amount, 0))}
                                            </p>
                                        </div>
                                    </div>
                                    <ChevronRight className="w-5 h-5 text-blue-500 group-hover:translate-x-1 transition-transform" />
                                </Link>
                            )}

                            <div className="flex items-center p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-900/30">
                                <CheckCircle className="w-5 h-5 text-emerald-600 mr-3" />
                                <div>
                                    <p className="font-medium text-emerald-800 dark:text-emerald-300">All Accounts Balanced</p>
                                    <p className="text-sm text-emerald-600 dark:text-emerald-400">Last reconciled: Today, 9:15 AM</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Team Overview */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 shadow-sm"
                    >
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                            <Users className="w-5 h-5 text-purple-500" />
                            Your Team
                        </h2>
                        <div className="space-y-4">
                            {team.map((member, i) => (
                                <motion.div
                                    key={member.id}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.6 + i * 0.1 }}
                                    className="flex items-center space-x-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors cursor-pointer group"
                                >
                                    <img
                                        src={member.avatar}
                                        alt={member.name}
                                        className="w-10 h-10 rounded-xl object-cover border-2 border-gray-100 dark:border-gray-600"
                                    />
                                    <div className="flex-1 min-w-0">
                                        <p className="font-medium text-gray-900 dark:text-white truncate">{member.name}</p>
                                        <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{member.position}</p>
                                    </div>
                                    <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button className="p-1.5 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                                            <Mail className="w-4 h-4 text-gray-500" />
                                        </button>
                                        <button className="p-1.5 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                                            <Phone className="w-4 h-4 text-gray-500" />
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                        <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-gray-500 dark:text-gray-400">Team Status</span>
                                <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                                    <UserCheck className="w-4 h-4" />
                                    All Online
                                </span>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Quick Links */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4"
                >
                    {[
                        { label: 'General Ledger', href: '/finance/general-ledger', icon: FileText, color: 'blue' },
                        { label: 'Accounts Payable', href: '/finance/accounts-payable', icon: Receipt, color: 'orange' },
                        { label: 'Budgeting', href: '/finance/budgeting', icon: DollarSign, color: 'emerald' },
                        { label: 'Expenses', href: '/finance/expenses', icon: TrendingUp, color: 'purple' },
                    ].map((link) => (
                        <Link
                            key={link.label}
                            href={link.href}
                            className={`flex items-center space-x-3 p-4 rounded-xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 hover:border-${link.color}-200 dark:hover:border-${link.color}-800 hover:shadow-md transition-all group`}
                        >
                            <div className={`p-2 rounded-lg bg-${link.color}-50 dark:bg-${link.color}-900/20`}>
                                <link.icon className={`w-5 h-5 text-${link.color}-600 dark:text-${link.color}-400`} />
                            </div>
                            <span className="font-medium text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                                {link.label}
                            </span>
                        </Link>
                    ))}
                </motion.div>
            </div>
        </MainLayout>
    );
}
