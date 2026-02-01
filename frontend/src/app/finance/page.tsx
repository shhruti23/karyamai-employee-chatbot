'use client';

import { useState } from 'react';
import { MainLayout } from '@/components/MainLayout';
import { useFinance } from '@/contexts/FinanceContext';
import { useAuth } from '@/contexts/AuthContext';
import { motion } from 'framer-motion';
import {
    TrendingUp, TrendingDown, DollarSign, CreditCard, Building2,
    ArrowUpRight, ArrowDownRight, FileText, Receipt, AlertCircle,
    CheckCircle, Clock, PiggyBank
} from 'lucide-react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, BarChart, Bar, Legend
} from 'recharts';
import Link from 'next/link';

const revenueData = [
    { month: 'Jul', revenue: 85000, expenses: 62000 },
    { month: 'Aug', revenue: 92000, expenses: 68000 },
    { month: 'Sep', revenue: 88000, expenses: 65000 },
    { month: 'Oct', revenue: 105000, expenses: 72000 },
    { month: 'Nov', revenue: 115000, expenses: 78000 },
    { month: 'Dec', revenue: 125000, expenses: 82000 },
    { month: 'Jan', revenue: 118000, expenses: 75000 },
];

const expensesByCategory = [
    { name: 'Salaries', value: 180000, color: '#6366f1' },
    { name: 'Operations', value: 48000, color: '#10b981' },
    { name: 'Marketing', value: 35000, color: '#f59e0b' },
    { name: 'Technology', value: 42000, color: '#3b82f6' },
    { name: 'Other', value: 15000, color: '#8b5cf6' },
];

const cashFlowData = [
    { month: 'Jul', inflow: 95000, outflow: 72000 },
    { month: 'Aug', inflow: 102000, outflow: 78000 },
    { month: 'Sep', inflow: 88000, outflow: 82000 },
    { month: 'Oct', inflow: 115000, outflow: 85000 },
    { month: 'Nov', inflow: 128000, outflow: 92000 },
    { month: 'Dec', inflow: 135000, outflow: 98000 },
    { month: 'Jan', inflow: 142000, outflow: 88000 },
];

export default function FinanceDashboard() {
    const { user } = useAuth();
    const { getDashboardStats, invoices, expenses } = useFinance();
    const stats = getDashboardStats();

    const pendingInvoices = invoices.filter(i => i.status === 'Pending');
    const overdueInvoices = invoices.filter(i => i.status === 'Overdue');
    const pendingExpenses = expenses.filter(e => e.status === 'Submitted');

    const kpiCards = [
        {
            title: 'Total Revenue',
            value: stats.totalRevenue,
            change: '+12.5%',
            trend: 'up',
            icon: TrendingUp,
            color: 'emerald',
        },
        {
            title: 'Total Expenses',
            value: stats.totalExpenses,
            change: '+8.2%',
            trend: 'up',
            icon: TrendingDown,
            color: 'red',
        },
        {
            title: 'Net Income',
            value: stats.netIncome,
            change: '+18.3%',
            trend: 'up',
            icon: DollarSign,
            color: 'blue',
        },
        {
            title: 'Cash Balance',
            value: stats.cashBalance,
            change: '+5.1%',
            trend: 'up',
            icon: PiggyBank,
            color: 'violet',
        },
    ];

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(value);
    };

    const getColorClasses = (color: string) => {
        const colors: Record<string, { bg: string; text: string; icon: string }> = {
            emerald: { bg: 'bg-emerald-50 dark:bg-emerald-900/20', text: 'text-emerald-600 dark:text-emerald-400', icon: 'text-emerald-500' },
            red: { bg: 'bg-red-50 dark:bg-red-900/20', text: 'text-red-600 dark:text-red-400', icon: 'text-red-500' },
            blue: { bg: 'bg-blue-50 dark:bg-blue-900/20', text: 'text-blue-600 dark:text-blue-400', icon: 'text-blue-500' },
            violet: { bg: 'bg-violet-50 dark:bg-violet-900/20', text: 'text-violet-600 dark:text-violet-400', icon: 'text-violet-500' },
        };
        return colors[color] || colors.blue;
    };

    return (
        <MainLayout>
            <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-emerald-50/30 dark:from-gray-900 dark:via-gray-900 dark:to-emerald-900/10 p-6">
                {/* Header */}
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 text-white relative overflow-hidden shadow-lg mb-8">
                    <div className="relative z-10 flex items-center space-x-6">
                        <img
                            src={user?.avatar || "https://ui-avatars.com/api/?name=Finance+User&background=random"}
                            alt="Profile"
                            className="w-20 h-20 rounded-full border-4 border-white/20 shadow-xl"
                        />
                        <div>
                            <h1 className="text-3xl font-bold mb-2">Hello, {user?.name?.split(' ')[0] || 'Finance Team'}!</h1>
                            <p className="text-blue-100 text-lg">
                                Financial overview for {user?.department || 'Accounting'} Department
                            </p>
                        </div>
                    </div>
                    {/* Decorative circles */}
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
                                className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-700"
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <div className={`p-3 rounded-xl ${colors.bg}`}>
                                        <kpi.icon className={`w-6 h-6 ${colors.icon}`} />
                                    </div>
                                    <div className={`flex items-center space-x-1 text-sm font-medium ${kpi.trend === 'up' ? 'text-emerald-600' : 'text-red-600'}`}>
                                        {kpi.trend === 'up' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                                        <span>{kpi.change}</span>
                                    </div>
                                </div>
                                <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                                    {formatCurrency(kpi.value)}
                                </div>
                                <div className="text-sm text-gray-500 dark:text-gray-400">{kpi.title}</div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Charts Row */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                    {/* Revenue vs Expenses Chart */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-700"
                    >
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Revenue vs Expenses</h3>
                        <div className="h-72">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={revenueData}>
                                    <defs>
                                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                                    <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
                                    <YAxis stroke="#9ca3af" fontSize={12} tickFormatter={(v) => `$${v / 1000}k`} />
                                    <Tooltip
                                        formatter={(value: number) => formatCurrency(value)}
                                        contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }}
                                    />
                                    <Area type="monotone" dataKey="revenue" stroke="#10b981" fillOpacity={1} fill="url(#colorRevenue)" strokeWidth={2} />
                                    <Area type="monotone" dataKey="expenses" stroke="#ef4444" fillOpacity={1} fill="url(#colorExpenses)" strokeWidth={2} />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>

                    {/* Expenses by Category */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-700"
                    >
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Expenses by Category</h3>
                        <div className="h-56">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={expensesByCategory}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={50}
                                        outerRadius={80}
                                        paddingAngle={2}
                                        dataKey="value"
                                    >
                                        {expensesByCategory.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip formatter={(value: number) => formatCurrency(value)} />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="grid grid-cols-2 gap-2 mt-4">
                            {expensesByCategory.map((item) => (
                                <div key={item.name} className="flex items-center space-x-2">
                                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                                    <span className="text-xs text-gray-600 dark:text-gray-400">{item.name}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Bottom Row */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Cash Flow */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-700"
                    >
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Cash Flow</h3>
                        <div className="h-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={cashFlowData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                                    <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
                                    <YAxis stroke="#9ca3af" fontSize={12} tickFormatter={(v) => `$${v / 1000}k`} />
                                    <Tooltip
                                        formatter={(value: number) => formatCurrency(value)}
                                        contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }}
                                    />
                                    <Legend />
                                    <Bar dataKey="inflow" name="Cash In" fill="#10b981" radius={[4, 4, 0, 0]} />
                                    <Bar dataKey="outflow" name="Cash Out" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>

                    {/* Quick Actions & Alerts */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7 }}
                        className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-700"
                    >
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Action Items</h3>
                        <div className="space-y-3">
                            {overdueInvoices.length > 0 && (
                                <div className="flex items-center space-x-3 p-3 bg-red-50 dark:bg-red-900/20 rounded-xl">
                                    <AlertCircle className="w-5 h-5 text-red-500" />
                                    <div>
                                        <div className="text-sm font-medium text-red-700 dark:text-red-400">
                                            {overdueInvoices.length} Overdue Invoice{overdueInvoices.length > 1 ? 's' : ''}
                                        </div>
                                        <div className="text-xs text-red-600 dark:text-red-500">
                                            {formatCurrency(overdueInvoices.reduce((sum, i) => sum + i.amount, 0))} outstanding
                                        </div>
                                    </div>
                                </div>
                            )}

                            {pendingInvoices.length > 0 && (
                                <div className="flex items-center space-x-3 p-3 bg-amber-50 dark:bg-amber-900/20 rounded-xl">
                                    <Clock className="w-5 h-5 text-amber-500" />
                                    <div>
                                        <div className="text-sm font-medium text-amber-700 dark:text-amber-400">
                                            {pendingInvoices.length} Pending Invoice{pendingInvoices.length > 1 ? 's' : ''}
                                        </div>
                                        <div className="text-xs text-amber-600 dark:text-amber-500">
                                            {formatCurrency(pendingInvoices.reduce((sum, i) => sum + i.amount, 0))} to process
                                        </div>
                                    </div>
                                </div>
                            )}

                            {pendingExpenses.length > 0 && (
                                <Link href="/finance/expenses?tab=approvals" className="block">
                                    <div className="flex items-center space-x-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors cursor-pointer">
                                        <Receipt className="w-5 h-5 text-blue-500" />
                                        <div>
                                            <div className="text-sm font-medium text-blue-700 dark:text-blue-400">
                                                {pendingExpenses.length} Expense{pendingExpenses.length > 1 ? 's' : ''} Pending Approval
                                            </div>
                                            <div className="text-xs text-blue-600 dark:text-blue-500">
                                                {formatCurrency(pendingExpenses.reduce((sum, e) => sum + e.amount, 0))} awaiting review
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            )}

                            <div className="flex items-center space-x-3 p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl">
                                <CheckCircle className="w-5 h-5 text-emerald-500" />
                                <div>
                                    <div className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
                                        Accounts Balanced
                                    </div>
                                    <div className="text-xs text-emerald-600 dark:text-emerald-500">
                                        Last reconciled: Today
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Quick Stats */}
                        <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-700">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <div className="text-xs text-gray-500 dark:text-gray-400">A/R Balance</div>
                                    <div className="text-lg font-semibold text-gray-900 dark:text-white">{formatCurrency(stats.accountsReceivable)}</div>
                                </div>
                                <div>
                                    <div className="text-xs text-gray-500 dark:text-gray-400">A/P Balance</div>
                                    <div className="text-lg font-semibold text-gray-900 dark:text-white">{formatCurrency(stats.accountsPayable)}</div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </MainLayout>
    );
}
