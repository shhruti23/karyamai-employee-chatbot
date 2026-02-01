'use client';

import { motion } from 'framer-motion';
import { useFinance } from '@/contexts/FinanceContext';
import { useAuth } from '@/contexts/AuthContext';
import { DollarSign, Clock, CheckCircle, XCircle, Plus, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useEffect } from 'react';

export default function ExpenseWidget() {
    const { user } = useAuth();
    const { expenses, refreshFromApi } = useFinance();

    useEffect(() => {
        refreshFromApi();
    }, []);

    // Filter expenses for current user
    const myExpenses = expenses.filter(e => e.employeeId === user?.id);

    // Sort by date (newest first)
    const recentExpenses = [...myExpenses]
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    // Calculate stats
    const pendingAmount = myExpenses
        .filter(e => e.status === 'Submitted')
        .reduce((sum, e) => sum + e.amount, 0);

    const approvedAmount = myExpenses
        .filter(e => e.status === 'Approved' || e.status === 'Reimbursed')
        .reduce((sum, e) => sum + e.amount, 0);

    const rejectedCount = myExpenses.filter(e => e.status === 'Rejected').length;

    const StatusIcon = ({ status }: { status: string }) => {
        switch (status) {
            case 'Approved': return <CheckCircle className="w-4 h-4 text-emerald-500" />;
            case 'Reimbursed': return <DollarSign className="w-4 h-4 text-violet-500" />;
            case 'Rejected': return <XCircle className="w-4 h-4 text-red-500" />;
            default: return <Clock className="w-4 h-4 text-blue-500" />;
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col"
        >
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">My Expenses</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Recent activity & status</p>
                </div>
                <Link
                    href="/finance/expenses"
                    className="p-2 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 rounded-xl hover:bg-emerald-100 dark:hover:bg-emerald-900/40 transition-colors"
                >
                    <Plus className="w-5 h-5" />
                </Link>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="p-4 bg-blue-50 dark:bg-blue-900/10 rounded-xl">
                    <div className="flex items-center space-x-2 mb-2">
                        <Clock className="w-4 h-4 text-blue-500" />
                        <span className="text-xs font-medium text-blue-600 dark:text-blue-400">Pending</span>
                    </div>
                    <p className="text-xl font-bold text-gray-900 dark:text-white">${pendingAmount.toFixed(2)}</p>
                </div>
                <div className="p-4 bg-emerald-50 dark:bg-emerald-900/10 rounded-xl">
                    <div className="flex items-center space-x-2 mb-2">
                        <CheckCircle className="w-4 h-4 text-emerald-500" />
                        <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">Approved</span>
                    </div>
                    <p className="text-xl font-bold text-gray-900 dark:text-white">${approvedAmount.toFixed(2)}</p>
                </div>
            </div>

            {/* Recent Expenses List */}
            <div className="space-y-3 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                {recentExpenses.length > 0 ? (
                    recentExpenses.map(expense => (
                        <div key={expense.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-900/50 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-colors">
                            <div className="flex items-center space-x-3">
                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center
                                    ${expense.status === 'Rejected' ? 'bg-red-100 dark:bg-red-900/20' :
                                        expense.status === 'Approved' ? 'bg-emerald-100 dark:bg-emerald-900/20' :
                                            'bg-blue-100 dark:bg-blue-900/20'}`}
                                >
                                    <StatusIcon status={expense.status} />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate max-w-[120px]">
                                        {expense.description}
                                    </p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">{expense.date}</p>
                                </div>
                            </div>
                            <span className="font-semibold text-gray-900 dark:text-white text-sm">
                                ${expense.amount.toFixed(2)}
                            </span>
                        </div>
                    ))
                ) : (
                    <div className="flex flex-col items-center justify-center h-24 text-gray-400 dark:text-gray-500 text-sm">
                        <DollarSign className="w-8 h-8 mb-2 opacity-20" />
                        No recent expenses
                    </div>
                )}
            </div>

            <Link
                href="/finance/expenses"
                className="mt-4 flex items-center justify-center space-x-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors py-2"
            >
                <span>View all history</span>
                <ChevronRight className="w-4 h-4" />
            </Link>
        </motion.div>
    );
}
