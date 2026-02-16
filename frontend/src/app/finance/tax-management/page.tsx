'use client';

import { useState } from 'react';
import { MainLayout } from '@/components/MainLayout';
import { useFinance, TaxRecord } from '@/contexts/FinanceContext';
import { useAuth } from '@/contexts/AuthContext';
import { motion } from 'framer-motion';
import {
    Plus, Search, ChevronRight, Calculator,
    CheckCircle, Clock, AlertTriangle, FileText, Download, Filter, X
} from 'lucide-react';
import Link from 'next/link';

export default function TaxManagementPage() {
    const { user } = useAuth();
    const { taxRecords, updateTaxRecord, addTaxRecord } = useFinance();
    const [searchQuery, setSearchQuery] = useState('');
    const [typeFilter, setTypeFilter] = useState('all');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newRecord, setNewRecord] = useState<Partial<TaxRecord>>({
        type: 'VAT',
        period: '',
        amount: 0,
        dueDate: '',
        status: 'Upcoming'
    });

    const handleAddRecord = () => {
        if (newRecord.type && newRecord.amount && newRecord.dueDate) {
            addTaxRecord({
                type: newRecord.type as any,
                period: newRecord.period || new Date().toISOString().slice(0, 7),
                amount: Number(newRecord.amount),
                dueDate: newRecord.dueDate || '',
                status: newRecord.status as any,
                paymentReference: newRecord.status === 'Paid' ? `REF-${Math.random().toString(36).substr(2, 6).toUpperCase()}` : undefined
            });
            setIsModalOpen(false);
            setNewRecord({ type: 'VAT', period: '', amount: 0, dueDate: '', status: 'Upcoming' });
        }
    };

    const isManager = user?.role === 'manager' || user?.role === 'admin';

    const filteredRecords = taxRecords.filter(r => {
        const matchesSearch = r.period.toLowerCase().includes(searchQuery.toLowerCase()) ||
            r.type.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesType = typeFilter === 'all' || r.type === typeFilter;
        return matchesSearch && matchesType;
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
            Upcoming: { bg: 'bg-blue-100 dark:bg-blue-900/30', text: 'text-blue-700 dark:text-blue-400', icon: Clock },
            Paid: { bg: 'bg-emerald-100 dark:bg-emerald-900/30', text: 'text-emerald-700 dark:text-emerald-400', icon: CheckCircle },
            Overdue: { bg: 'bg-red-100 dark:bg-red-900/30', text: 'text-red-700 dark:text-red-400', icon: AlertTriangle },
        };
        return styles[status] || styles.Upcoming;
    };

    const upcomingTax = taxRecords.filter(r => r.status === 'Upcoming').reduce((sum, r) => sum + r.amount, 0);
    const paidTaxYTD = taxRecords.filter(r => r.status === 'Paid').reduce((sum, r) => sum + r.amount, 0);

    return (
        <MainLayout>
            <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-red-50/30 dark:from-gray-900 dark:via-gray-900 dark:to-red-900/10 p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mb-1">
                            <Link href="/finance" className="hover:text-red-600">Finance</Link>
                            <ChevronRight className="w-4 h-4" />
                            <span>Tax Management</span>
                        </div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Tax Management</h1>
                    </div>
                    {isManager && (
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setIsModalOpen(true)}
                            className="flex items-center space-x-2 px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl font-medium shadow-lg shadow-red-500/25 transition-colors"
                        >
                            <Plus className="w-5 h-5" />
                            <span>Log Tax Payment</span>
                        </motion.button>
                    )}
                </div>

                {/* KPI Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm">
                        <div className="flex items-center space-x-4">
                            <div className="p-3 bg-red-100 dark:bg-red-900/30 rounded-xl">
                                <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Upcoming Liability</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{formatCurrency(upcomingTax)}</p>
                            </div>
                        </div>
                    </motion.div>
                    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }} className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm">
                        <div className="flex items-center space-x-4">
                            <div className="p-3 bg-emerald-100 dark:bg-emerald-900/30 rounded-xl">
                                <CheckCircle className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Total Paid (YTD)</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{formatCurrency(paidTaxYTD)}</p>
                            </div>
                        </div>
                    </motion.div>
                    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm">
                        <div className="flex items-center space-x-4">
                            <div className="p-3 bg-amber-100 dark:bg-amber-900/30 rounded-xl">
                                <Calculator className="w-6 h-6 text-amber-600 dark:text-amber-400" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Compliance Score</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">98%</p>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Search & Filter */}
                <div className="flex flex-col md:flex-row gap-4 mb-6">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search by period or type..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                        />
                    </div>
                    <select
                        value={typeFilter}
                        onChange={(e) => setTypeFilter(e.target.value)}
                        className="px-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                    >
                        <option value="all">All Tax Types</option>
                        <option value="VAT">VAT</option>
                        <option value="Corporate">Corporate Tax</option>
                        <option value="Payroll">Payroll Tax</option>
                        <option value="GST">GST</option>
                    </select>
                </div>

                {/* Tax Table */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 dark:bg-gray-700/50">
                                <tr>
                                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Tax Type</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Period</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Amount</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Due Date</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                                {filteredRecords.map((record) => {
                                    const statusStyle = getStatusStyle(record.status);
                                    const StatusIcon = statusStyle.icon;
                                    return (
                                        <tr key={record.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center">
                                                    <div className="w-10 h-10 bg-red-100 dark:bg-red-900/30 rounded-xl flex items-center justify-center mr-3">
                                                        <FileText className="w-5 h-5 text-red-600 dark:text-red-400" />
                                                    </div>
                                                    <span className="font-semibold text-gray-900 dark:text-white">{record.type}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-300">{record.period}</td>
                                            <td className="px-6 py-4 text-sm font-bold text-gray-900 dark:text-white">{formatCurrency(record.amount)}</td>
                                            <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-300">{record.dueDate}</td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-medium ${statusStyle.bg} ${statusStyle.text}`}>
                                                    <StatusIcon className="w-3 h-3" />
                                                    <span>{record.status}</span>
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center space-x-2">
                                                    <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                                                        <Download className="w-4 h-4" />
                                                    </button>
                                                    {isManager && record.status === 'Upcoming' && (
                                                        <button
                                                            onClick={() => updateTaxRecord(record.id, { status: 'Paid', paymentReference: 'REF-' + Math.random().toString(36).substr(2, 6).toUpperCase() })}
                                                            className="px-3 py-1 bg-emerald-600 text-white text-xs font-medium rounded-lg hover:bg-emerald-700"
                                                        >
                                                            Mark Paid
                                                        </button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Add Tax Record Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full max-w-md overflow-hidden"
                    >
                        <div className="flex justify-between items-center p-6 border-b border-gray-100 dark:border-gray-700">
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Log Tax Payment</h2>
                            <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-500">
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <div className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Tax Type</label>
                                <select
                                    value={newRecord.type}
                                    onChange={(e) => setNewRecord({ ...newRecord, type: e.target.value as any })}
                                    className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-red-500 outline-none text-gray-900 dark:text-white"
                                >
                                    <option value="VAT">VAT</option>
                                    <option value="Corporate">Corporate Tax</option>
                                    <option value="Payroll">Payroll Tax</option>
                                    <option value="GST">GST</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Period</label>
                                <input
                                    type="text"
                                    placeholder="e.g. Q1 2026 or Jan 2026"
                                    value={newRecord.period}
                                    onChange={(e) => setNewRecord({ ...newRecord, period: e.target.value })}
                                    className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-red-500 outline-none text-gray-900 dark:text-white"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Amount</label>
                                <input
                                    type="number"
                                    value={newRecord.amount}
                                    onChange={(e) => setNewRecord({ ...newRecord, amount: Number(e.target.value) })}
                                    className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-red-500 outline-none text-gray-900 dark:text-white"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Due Date</label>
                                <input
                                    type="date"
                                    value={newRecord.dueDate}
                                    onChange={(e) => setNewRecord({ ...newRecord, dueDate: e.target.value })}
                                    className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-red-500 outline-none text-gray-900 dark:text-white"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Status</label>
                                <select
                                    value={newRecord.status}
                                    onChange={(e) => setNewRecord({ ...newRecord, status: e.target.value as any })}
                                    className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-red-500 outline-none text-gray-900 dark:text-white"
                                >
                                    <option value="Upcoming">Upcoming</option>
                                    <option value="Paid">Paid</option>
                                    <option value="Overdue">Overdue</option>
                                </select>
                            </div>
                        </div>
                        <div className="p-6 border-t border-gray-100 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50 flex justify-end space-x-3">
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="px-4 py-2 text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleAddRecord}
                                className="px-4 py-2 bg-red-600 text-white font-medium rounded-xl hover:bg-red-700 shadow-lg shadow-red-500/20 transition-colors"
                            >
                                Save Record
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </MainLayout>
    );
}
