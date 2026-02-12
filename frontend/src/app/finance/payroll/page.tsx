'use client';

import { useState } from 'react';
import { MainLayout } from '@/components/MainLayout';
import { useFinance, PayrollRecord } from '@/contexts/FinanceContext';
import { useAuth } from '@/contexts/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Plus, Search, Edit2, Trash2, X, ChevronRight, CreditCard,
    CheckCircle, Clock, DollarSign, Download, Users, Briefcase
} from 'lucide-react';
import Link from 'next/link';

export default function PayrollPage() {
    const { user } = useAuth();
    const { payrollRecords, updatePayrollRecord } = useFinance();
    const [searchQuery, setSearchQuery] = useState('');
    const [isProcessModalOpen, setIsProcessModalOpen] = useState(false);

    const isManager = user?.role === 'manager' || user?.role === 'admin';

    const filteredRecords = payrollRecords.filter(r => {
        if (!isManager && r.employeeId !== user?.id) return false;
        return r.employeeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            r.period.toLowerCase().includes(searchQuery.toLowerCase());
    });

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 2,
        }).format(value);
    };

    const getStatusStyle = (status: string) => {
        const styles: Record<string, { bg: string; text: string; icon: any }> = {
            Draft: { bg: 'bg-gray-100 dark:bg-gray-700', text: 'text-gray-600 dark:text-gray-400', icon: Clock },
            Pending: { bg: 'bg-blue-100 dark:bg-blue-900/30', text: 'text-blue-700 dark:text-blue-400', icon: Clock },
            Paid: { bg: 'bg-emerald-100 dark:bg-emerald-900/30', text: 'text-emerald-700 dark:text-emerald-400', icon: CheckCircle },
        };
        return styles[status] || styles.Draft;
    };

    const totalPayroll = payrollRecords.filter(r => r.period === 'January 2026').reduce((sum, r) => sum + r.netPay, 0);
    const totalTaxes = payrollRecords.filter(r => r.period === 'January 2026').reduce((sum, r) => sum + r.taxWithheld, 0);

    const [newPayroll, setNewPayroll] = useState({
        period: '',
        paymentDate: '',
        totalAmount: 0,
        employeesCount: 0
    });

    const handleProcessPayroll = () => {
        // Mock processing logic
        setIsProcessModalOpen(false);
        // Here you would trigger an API call to create payroll records
        alert('Payroll processed successfully for ' + newPayroll.period);
    };

    return (
        <MainLayout>
            <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50/30 dark:from-gray-900 dark:via-gray-900 dark:to-blue-900/10 p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mb-1">
                            <Link href="/finance" className="hover:text-blue-600">Finance</Link>
                            <ChevronRight className="w-4 h-4" />
                            <span>Payroll</span>
                        </div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Payroll Management</h1>
                    </div>
                    {isManager && (
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setIsProcessModalOpen(true)}
                            className="flex items-center space-x-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium shadow-lg shadow-blue-500/25 transition-colors"
                        >
                            <Plus className="w-5 h-5" />
                            <span>Process New Payroll</span>
                        </motion.button>
                    )}
                </div>

                {/* KPI Section */}
                {isManager && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm">
                            <div className="flex items-center space-x-4">
                                <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-xl">
                                    <DollarSign className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Monthly Payroll Cost</p>
                                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{formatCurrency(totalPayroll)}</p>
                                </div>
                            </div>
                        </motion.div>
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm">
                            <div className="flex items-center space-x-4">
                                <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-xl">
                                    <Clock className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Taxes Withheld</p>
                                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{formatCurrency(totalTaxes)}</p>
                                </div>
                            </div>
                        </motion.div>
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm">
                            <div className="flex items-center space-x-4">
                                <div className="p-3 bg-orange-100 dark:bg-orange-900/30 rounded-xl">
                                    <Users className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Employees Paid</p>
                                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{payrollRecords.filter(r => r.status === 'Paid').length}</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}

                {/* Search & Filter */}
                <div className="flex flex-col md:flex-row gap-4 mb-6">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search records by employee or month..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                </div>

                {/* Payroll Table */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 dark:bg-gray-700/50">
                                <tr>
                                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Employee</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Period</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Basic Salary</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Net Pay</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                                {filteredRecords.map((record) => {
                                    const statusStyle = getStatusStyle(record.status);
                                    const StatusIcon = statusStyle.icon;
                                    return (
                                        <motion.tr key={record.id} layout className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center">
                                                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mr-3">
                                                        <Users className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                                                    </div>
                                                    <div>
                                                        <p className="font-semibold text-gray-900 dark:text-white">{record.employeeName}</p>
                                                        <p className="text-xs text-gray-500">{record.employeeId}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-300">{record.period}</td>
                                            <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-300 font-medium">{formatCurrency(record.basicSalary)}</td>
                                            <td className="px-6 py-4 text-sm font-bold text-gray-900 dark:text-white">{formatCurrency(record.netPay)}</td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-medium ${statusStyle.bg} ${statusStyle.text}`}>
                                                    <StatusIcon className="w-3 h-3" />
                                                    <span>{record.status}</span>
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center space-x-2">
                                                    <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors">
                                                        <Download className="w-4 h-4" />
                                                    </button>
                                                    {isManager && record.status === 'Pending' && (
                                                        <button
                                                            onClick={() => updatePayrollRecord(record.id, { status: 'Paid', paymentDate: new Date().toISOString().split('T')[0] })}
                                                            className="px-3 py-1 bg-emerald-600 text-white text-xs font-medium rounded-lg hover:bg-emerald-700"
                                                        >
                                                            Pay Now
                                                        </button>
                                                    )}
                                                </div>
                                            </td>
                                        </motion.tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Process Payroll Modal */}
            {isProcessModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full max-w-lg overflow-hidden"
                    >
                        <div className="flex justify-between items-center p-6 border-b border-gray-100 dark:border-gray-700">
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Process New Payroll</h2>
                            <button onClick={() => setIsProcessModalOpen(false)} className="text-gray-400 hover:text-gray-500">
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <div className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Pay Period</label>
                                <input
                                    type="text"
                                    placeholder="e.g. February 2026"
                                    value={newPayroll.period}
                                    onChange={(e) => setNewPayroll({ ...newPayroll, period: e.target.value })}
                                    className="w-full px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Payment Date</label>
                                <input
                                    type="date"
                                    value={newPayroll.paymentDate}
                                    onChange={(e) => setNewPayroll({ ...newPayroll, paymentDate: e.target.value })}
                                    className="w-full px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                                />
                            </div>
                            <div className="p-4 bg-blue-50 dark:bg-blue-900/10 rounded-xl text-sm text-blue-700 dark:text-blue-300">
                                This will generate payroll slips for all active employees for the selected period.
                            </div>
                        </div>
                        <div className="p-6 border-t border-gray-100 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50 flex justify-end space-x-3">
                            <button
                                onClick={() => setIsProcessModalOpen(false)}
                                className="px-4 py-2 text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleProcessPayroll}
                                className="px-4 py-2 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-500/20 transition-colors"
                            >
                                Run Payroll
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </MainLayout>
    );
}
