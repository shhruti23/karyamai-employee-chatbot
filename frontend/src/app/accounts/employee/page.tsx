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
    const getPersonalizedTasks = () => {
        const tasks = {
            'Senior Accountant': [
                { title: 'Review Q4 Financial Statements', status: 'In Progress', priority: 'High' },
                { title: 'Prepare Monthly Reconciliation', status: 'Pending', priority: 'Medium' },
                { title: 'Update Chart of Accounts', status: 'Completed', priority: 'Low' },
            ],
            'Financial Analyst': [
                { title: 'Complete Budget Variance Analysis', status: 'In Progress', priority: 'High' },
                { title: 'Prepare Cash Flow Forecast', status: 'Pending', priority: 'High' },
                { title: 'Review Expense Trends Report', status: 'Completed', priority: 'Medium' },
            ],
            'Accounts Clerk': [
                { title: 'Process Vendor Invoices', status: 'In Progress', priority: 'High' },
                { title: 'Update Payment Records', status: 'Pending', priority: 'Medium' },
                { title: 'File Expense Receipts', status: 'Completed', priority: 'Low' },
            ],
        };
        return tasks[user.position as keyof typeof tasks] || tasks['Accounts Clerk'];
    };

    const myTasks = getPersonalizedTasks();

    return (
        <MainLayout>
            <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50/30 dark:from-gray-900 dark:via-gray-900 dark:to-blue-900/10 p-6">
                {/* Header with Profile */}
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                    <div className="flex items-center space-x-4">
                        <div>
                            <motion.h1
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white"
                            >
                                Hello, {user.name.split(' ')[0]}! 👋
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

                {/* Personal Stats */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    {[
                        { label: 'Total Expensed', value: formatCurrency(totalExpensed), icon: Receipt, color: 'blue', sublabel: 'This quarter' },
                        { label: 'Pending Expenses', value: pendingExpenses.length, icon: Clock, color: 'amber', sublabel: 'awaiting approval' },
                        { label: 'Approved', value: approvedExpenses.length, icon: CheckCircle, color: 'emerald', sublabel: 'expenses' },
                        { label: 'Tasks Due', value: myTasks.filter(t => t.status !== 'Completed').length, icon: Target, color: 'purple', sublabel: 'this week' },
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
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 shadow-sm"
                    >
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                            <Briefcase className="w-5 h-5 text-blue-500" />
                            My Tasks
                        </h2>
                        <div className="space-y-3">
                            {myTasks.map((task, i) => (
                                <motion.div
                                    key={task.title}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.5 + i * 0.1 }}
                                    className={`flex items-center justify-between p-4 rounded-xl border transition-colors ${task.status === 'Completed'
                                        ? 'bg-emerald-50/50 dark:bg-emerald-900/10 border-emerald-100 dark:border-emerald-900/30'
                                        : task.status === 'In Progress'
                                            ? 'bg-blue-50/50 dark:bg-blue-900/10 border-blue-100 dark:border-blue-900/30'
                                            : 'bg-gray-50 dark:bg-gray-700/30 border-gray-100 dark:border-gray-700'
                                        }`}
                                >
                                    <div className="flex items-center space-x-3">
                                        <div className={`w-3 h-3 rounded-full ${task.status === 'Completed' ? 'bg-emerald-500' :
                                            task.status === 'In Progress' ? 'bg-blue-500' : 'bg-gray-400'
                                            }`}></div>
                                        <div>
                                            <p className={`font-medium ${task.status === 'Completed'
                                                ? 'text-gray-500 dark:text-gray-400 line-through'
                                                : 'text-gray-900 dark:text-white'
                                                }`}>
                                                {task.title}
                                            </p>
                                            <p className="text-xs text-gray-500 dark:text-gray-400">{task.status}</p>
                                        </div>
                                    </div>
                                    <span className={`text-xs font-medium px-2 py-1 rounded-lg ${task.priority === 'High'
                                        ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                                        : task.priority === 'Medium'
                                            ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400'
                                            : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                                        }`}>
                                        {task.priority}
                                    </span>
                                </motion.div>
                            ))}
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
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4"
                >
                    {[
                        { label: 'My Expenses', href: '/finance/expenses', icon: Receipt, color: 'orange' },
                        { label: 'Time Off', href: '/time-absence', icon: Calendar, color: 'blue' },
                        { label: 'My Tasks', href: '/workstream', icon: Target, color: 'purple' },
                        { label: 'Learning', href: '/learning', icon: Star, color: 'emerald' },
                    ].map((link) => (
                        <Link
                            key={link.label}
                            href={link.href}
                            className={`flex items-center space-x-3 p-4 rounded-xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 hover:shadow-md transition-all group`}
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
