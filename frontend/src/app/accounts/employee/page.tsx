'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useFinance } from '@/contexts/FinanceContext';
import { MainLayout } from '@/components/MainLayout';
import { motion } from 'framer-motion';
import {
    DollarSign, FileText, TrendingUp, CheckCircle,
    Clock, Receipt, ArrowUpRight, LogOut, ChevronRight,
    Briefcase, Calendar, Target, Star
} from 'lucide-react';
import Link from 'next/link';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';

export default function EmployeeDashboard() {
    const router = useRouter();
    const { user, isAuthenticated, isLoading, logout } = useAuth();
    const { expenses, getDashboardStats } = useFinance();

    useEffect(() => {
        if (!isLoading && (!isAuthenticated || !user)) {
            router.push('/login');
        } else if (!isLoading && user?.role === 'manager') {
            router.push('/accounts/manager');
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

    // Get this employee's expenses
    const myExpenses = expenses.filter(e =>
        e.employeeName.toLowerCase().includes(user.name.split(' ')[0].toLowerCase())
    );
    const pendingExpenses = myExpenses.filter(e => e.status === 'Submitted');
    const approvedExpenses = myExpenses.filter(e => e.status === 'Approved' || e.status === 'Reimbursed');
    const totalExpensed = myExpenses.reduce((sum, e) => sum + e.amount, 0);

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
        }).format(value);
    };

    // Generate personalized tasks based on employee position
    const expenseData = [
        { month: 'Jul', amount: 1200 },
        { month: 'Aug', amount: 1900 },
        { month: 'Sep', amount: 1600 },
        { month: 'Oct', amount: 2100 },
        { month: 'Nov', amount: 1800 },
        { month: 'Dec', amount: 2400 },
    ];

    return (
        <MainLayout>
            <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50/30 dark:from-gray-900 dark:via-gray-900 dark:to-blue-900/10 p-6">
                {/* Wellbeing / Welcome Header */}
                <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 text-white relative overflow-hidden shadow-lg mb-8">
                    <div className="relative z-10 flex items-center space-x-6">
                        <img
                            src={user.avatar || "https://ui-avatars.com/api/?name=" + user.name + "&background=random"}
                            alt="Profile"
                            className="w-20 h-20 rounded-full border-4 border-white/20 shadow-xl"
                        />
                        <div>
                            <motion.h1
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="text-3xl font-bold mb-2"
                            >
                                Hello, {user.name.split(' ')[0]}!
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.1 }}
                                className="text-blue-100 text-lg"
                            >
                                {user.position} • {user.department} Department
                            </motion.p>
                        </div>
                    </div>
                    {/* Decorative circles */}
                    <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-48 h-48 bg-black/10 rounded-full blur-3xl"></div>
                </div>

                {/* Personal Stats */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    {[
                        { label: 'Total Expensed', value: formatCurrency(totalExpensed), icon: Receipt, color: 'blue', sublabel: 'This quarter' },
                        { label: 'Pending Expenses', value: pendingExpenses.length, icon: Clock, color: 'amber', sublabel: 'awaiting approval' },
                        { label: 'Approved', value: approvedExpenses.length, icon: CheckCircle, color: 'emerald', sublabel: 'expenses' },
                        { label: 'Rejected', value: myExpenses.filter(e => e.status === 'Rejected').length, icon: LogOut, color: 'red', sublabel: 'returned' },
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
                            </div>
                            <div className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</div>
                            <div className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1">
                                {stat.label}
                                <span className="text-xs opacity-70">({stat.sublabel})</span>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* My Tasks */}
                    {/* Expense Analysis Chart */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 shadow-sm"
                    >
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                            <TrendingUp className="w-5 h-5 text-blue-500" />
                            Expense Analysis
                        </h2>
                        <div className="h-72">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={expenseData}>
                                    <defs>
                                        <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                                    <XAxis
                                        dataKey="month"
                                        stroke="#9ca3af"
                                        fontSize={12}
                                        tickLine={false}
                                        axisLine={false}
                                    />
                                    <YAxis
                                        stroke="#9ca3af"
                                        fontSize={12}
                                        tickLine={false}
                                        axisLine={false}
                                        tickFormatter={(value) => `$${value}`}
                                    />
                                    <Tooltip
                                        formatter={(value: number) => [`$${value}`, 'Amount']}
                                        contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="amount"
                                        stroke="#3b82f6"
                                        strokeWidth={2}
                                        fillOpacity={1}
                                        fill="url(#colorAmount)"
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>

                    {/* My Expenses */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 shadow-sm"
                    >
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                            <Receipt className="w-5 h-5 text-amber-500" />
                            Recent Expenses
                        </h2>
                        <div className="space-y-3">
                            {myExpenses.slice(0, 4).map((expense, i) => (
                                <motion.div
                                    key={expense.id}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.6 + i * 0.1 }}
                                    className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                                >
                                    <div className="flex-1 min-w-0">
                                        <p className="font-medium text-gray-900 dark:text-white text-sm truncate">{expense.description}</p>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">{expense.category}</p>
                                    </div>
                                    <div className="text-right ml-3">
                                        <p className="font-semibold text-gray-900 dark:text-white text-sm">{formatCurrency(expense.amount)}</p>
                                        <span className={`text-xs px-1.5 py-0.5 rounded ${expense.status === 'Approved' || expense.status === 'Reimbursed'
                                            ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400'
                                            : expense.status === 'Rejected'
                                                ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                                                : 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400'
                                            }`}>
                                            {expense.status}
                                        </span>
                                    </div>
                                </motion.div>
                            ))}
                            {myExpenses.length === 0 && (
                                <p className="text-center text-gray-500 dark:text-gray-400 py-4 text-sm">No expenses yet</p>
                            )}
                        </div>
                        <Link
                            href="/finance/expenses"
                            className="mt-4 flex items-center justify-center p-3 rounded-xl border border-dashed border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700/30 hover:text-purple-600 dark:hover:text-purple-400 transition-colors text-sm font-medium"
                        >
                            <span>Submit New Expense</span>
                            <ChevronRight className="w-4 h-4 ml-1" />
                        </Link>
                    </motion.div>
                </div>

                {/* Quick Links */}

            </div>
        </MainLayout>
    );
}
