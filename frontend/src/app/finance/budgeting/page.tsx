'use client';

import { useState } from 'react';
import { MainLayout } from '@/components/MainLayout';
import { useFinance, Budget, BudgetLineItem } from '@/contexts/FinanceContext';
import { useAuth } from '@/contexts/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Plus, Edit2, Trash2, X, ChevronRight, PiggyBank,
    TrendingUp, TrendingDown, CheckCircle, Clock, AlertCircle
} from 'lucide-react';
import Link from 'next/link';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export default function BudgetingPage() {
    const { user } = useAuth();
    const { budgets, addBudget, updateBudget, deleteBudget } = useFinance();
    const [selectedBudget, setSelectedBudget] = useState<Budget | null>(null);
    const [isBudgetModalOpen, setIsBudgetModalOpen] = useState(false);
    const [editingBudget, setEditingBudget] = useState<Budget | null>(null);

    const isManager = user?.role === 'manager' || user?.role === 'admin';

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
        }).format(value);
    };

    const getStatusStyle = (status: string) => {
        const styles: Record<string, { bg: string; text: string; icon: any }> = {
            Active: { bg: 'bg-emerald-100 dark:bg-emerald-900/30', text: 'text-emerald-700 dark:text-emerald-400', icon: CheckCircle },
            Draft: { bg: 'bg-gray-100 dark:bg-gray-700', text: 'text-gray-600 dark:text-gray-400', icon: Clock },
            Approved: { bg: 'bg-blue-100 dark:bg-blue-900/30', text: 'text-blue-700 dark:text-blue-400', icon: CheckCircle },
            Closed: { bg: 'bg-gray-100 dark:bg-gray-700', text: 'text-gray-500 dark:text-gray-500', icon: Clock },
        };
        return styles[status] || styles.Draft;
    };

    const getUtilizationColor = (percentage: number) => {
        if (percentage > 100) return 'text-red-600 dark:text-red-400';
        if (percentage > 80) return 'text-amber-600 dark:text-amber-400';
        return 'text-emerald-600 dark:text-emerald-400';
    };

    const totalBudgeted = budgets.reduce((sum, b) => sum + b.totalBudget, 0);
    const totalSpent = budgets.reduce((sum, b) => sum + b.spent, 0);

    return (
        <MainLayout>
            <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-emerald-50/30 dark:from-gray-900 dark:via-gray-900 dark:to-emerald-900/10 p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mb-1">
                            <Link href="/finance" className="hover:text-emerald-600">Finance</Link>
                            <ChevronRight className="w-4 h-4" />
                            <span>Budgeting</span>
                        </div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Budget Management</h1>
                    </div>
                    <div className="flex items-center space-x-4">
                        <div className="text-right">
                            <div className="text-sm text-gray-500 dark:text-gray-400">Total Budget</div>
                            <div className="text-xl font-bold text-gray-900 dark:text-white">{formatCurrency(totalBudgeted)}</div>
                        </div>
                        <div className="text-right">
                            <div className="text-sm text-gray-500 dark:text-gray-400">Total Spent</div>
                            <div className={`text-xl font-bold ${getUtilizationColor((totalSpent / totalBudgeted) * 100)}`}>
                                {formatCurrency(totalSpent)}
                            </div>
                        </div>
                        {isManager && (
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => { setEditingBudget(null); setIsBudgetModalOpen(true); }}
                                className="flex items-center space-x-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-medium shadow-lg shadow-emerald-500/25 transition-colors"
                            >
                                <Plus className="w-5 h-5" />
                                <span>New Budget</span>
                            </motion.button>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Budget List */}
                    <div className="lg:col-span-1 space-y-4">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Budgets</h2>
                        {budgets.map((budget) => {
                            const utilization = (budget.spent / budget.totalBudget) * 100;
                            const statusStyle = getStatusStyle(budget.status);
                            const StatusIcon = statusStyle.icon;
                            return (
                                <motion.div
                                    key={budget.id}
                                    whileHover={{ scale: 1.01 }}
                                    onClick={() => setSelectedBudget(budget)}
                                    className={`bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-lg shadow-gray-200/50 dark:shadow-none border cursor-pointer transition-all ${selectedBudget?.id === budget.id
                                            ? 'border-emerald-500 dark:border-emerald-500'
                                            : 'border-gray-100 dark:border-gray-700 hover:border-gray-200 dark:hover:border-gray-600'
                                        }`}
                                >
                                    <div className="flex items-start justify-between mb-3">
                                        <div>
                                            <h3 className="font-semibold text-gray-900 dark:text-white">{budget.name}</h3>
                                            <p className="text-xs text-gray-500 dark:text-gray-400">{budget.department} • FY{budget.fiscalYear}</p>
                                        </div>
                                        <span className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${statusStyle.bg} ${statusStyle.text}`}>
                                            <StatusIcon className="w-3 h-3" />
                                            <span>{budget.status}</span>
                                        </span>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-500 dark:text-gray-400">Utilized</span>
                                            <span className={`font-medium ${getUtilizationColor(utilization)}`}>{utilization.toFixed(1)}%</span>
                                        </div>
                                        <div className="w-full h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${Math.min(utilization, 100)}%` }}
                                                className={`h-full rounded-full ${utilization > 100 ? 'bg-red-500' : utilization > 80 ? 'bg-amber-500' : 'bg-emerald-500'
                                                    }`}
                                            />
                                        </div>
                                        <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                                            <span>Spent: {formatCurrency(budget.spent)}</span>
                                            <span>Budget: {formatCurrency(budget.totalBudget)}</span>
                                        </div>
                                    </div>

                                    {isManager && (
                                        <div className="flex justify-end space-x-2 mt-3 pt-3 border-t border-gray-100 dark:border-gray-700">
                                            <button
                                                onClick={(e) => { e.stopPropagation(); setEditingBudget(budget); setIsBudgetModalOpen(true); }}
                                                className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                                            >
                                                <Edit2 className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={(e) => { e.stopPropagation(); if (confirm('Delete this budget?')) deleteBudget(budget.id); }}
                                                className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    )}
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* Budget Detail / Chart */}
                    <div className="lg:col-span-2">
                        {selectedBudget ? (
                            <motion.div
                                key={selectedBudget.id}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-700 p-6"
                            >
                                <div className="flex items-center justify-between mb-6">
                                    <div>
                                        <h2 className="text-xl font-bold text-gray-900 dark:text-white">{selectedBudget.name}</h2>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">{selectedBudget.department} • Fiscal Year {selectedBudget.fiscalYear}</p>
                                    </div>
                                    <div className="flex items-center space-x-6">
                                        <div className="text-center">
                                            <div className="text-2xl font-bold text-gray-900 dark:text-white">{formatCurrency(selectedBudget.totalBudget)}</div>
                                            <div className="text-xs text-gray-500 dark:text-gray-400">Total Budget</div>
                                        </div>
                                        <div className="text-center">
                                            <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{formatCurrency(selectedBudget.spent)}</div>
                                            <div className="text-xs text-gray-500 dark:text-gray-400">Spent</div>
                                        </div>
                                        <div className="text-center">
                                            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{formatCurrency(selectedBudget.totalBudget - selectedBudget.spent)}</div>
                                            <div className="text-xs text-gray-500 dark:text-gray-400">Remaining</div>
                                        </div>
                                    </div>
                                </div>

                                {/* Budget vs Actuals Chart */}
                                <div className="h-64 mb-6">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={selectedBudget.lineItems} layout="vertical">
                                            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                                            <XAxis type="number" stroke="#9ca3af" fontSize={12} tickFormatter={(v) => `$${v / 1000}k`} />
                                            <YAxis type="category" dataKey="category" stroke="#9ca3af" fontSize={12} width={80} />
                                            <Tooltip
                                                formatter={(value: number) => formatCurrency(value)}
                                                contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }}
                                            />
                                            <Legend />
                                            <Bar dataKey="budgeted" name="Budgeted" fill="#3b82f6" radius={[0, 4, 4, 0]} />
                                            <Bar dataKey="actual" name="Actual" fill="#10b981" radius={[0, 4, 4, 0]} />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>

                                {/* Line Items Table */}
                                <div className="overflow-hidden rounded-xl border border-gray-100 dark:border-gray-700">
                                    <table className="w-full">
                                        <thead>
                                            <tr className="bg-gray-50 dark:bg-gray-900/50">
                                                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Category</th>
                                                <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Budgeted</th>
                                                <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Actual</th>
                                                <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Variance</th>
                                                <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase">% Used</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                                            {selectedBudget.lineItems.map((item) => {
                                                const variance = item.budgeted - item.actual;
                                                const percentUsed = (item.actual / item.budgeted) * 100;
                                                return (
                                                    <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                                                        <td className="px-4 py-3 text-sm font-medium text-gray-900 dark:text-white">{item.category}</td>
                                                        <td className="px-4 py-3 text-sm text-right text-gray-600 dark:text-gray-400">{formatCurrency(item.budgeted)}</td>
                                                        <td className="px-4 py-3 text-sm text-right text-gray-900 dark:text-white">{formatCurrency(item.actual)}</td>
                                                        <td className={`px-4 py-3 text-sm text-right font-medium ${variance >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                                                            {variance >= 0 ? '+' : ''}{formatCurrency(variance)}
                                                        </td>
                                                        <td className="px-4 py-3 text-sm text-right">
                                                            <span className={`font-medium ${getUtilizationColor(percentUsed)}`}>
                                                                {percentUsed.toFixed(1)}%
                                                            </span>
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                            </motion.div>
                        ) : (
                            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 p-12 text-center">
                                <PiggyBank className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Select a Budget</h3>
                                <p className="text-gray-500 dark:text-gray-400">Click on a budget from the list to view details and compare against actuals.</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Budget Modal */}
                <BudgetModal
                    isOpen={isBudgetModalOpen}
                    onClose={() => { setIsBudgetModalOpen(false); setEditingBudget(null); }}
                    budget={editingBudget}
                    onSave={(data) => {
                        if (editingBudget) updateBudget(editingBudget.id, data);
                        else addBudget(data as Omit<Budget, 'id'>);
                        setIsBudgetModalOpen(false);
                        setEditingBudget(null);
                    }}
                />
            </div>
        </MainLayout>
    );
}

// Budget Modal
function BudgetModal({ isOpen, onClose, budget, onSave }: {
    isOpen: boolean;
    onClose: () => void;
    budget: Budget | null;
    onSave: (data: Partial<Budget>) => void;
}) {
    const [formData, setFormData] = useState<Partial<Budget>>({
        name: '', fiscalYear: '2026', department: '', totalBudget: 0, allocated: 0, spent: 0, status: 'Draft', lineItems: []
    });

    useState(() => { if (budget) setFormData(budget); });

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4">
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full max-w-md p-6"
                >
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white">{budget ? 'Edit Budget' : 'New Budget'}</h2>
                        <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"><X className="w-5 h-5 text-gray-500" /></button>
                    </div>
                    <form onSubmit={(e) => { e.preventDefault(); onSave(formData); }} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Budget Name</label>
                            <input type="text" value={formData.name || ''} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white" placeholder="Q1 2026 Marketing" required />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Fiscal Year</label>
                                <select value={formData.fiscalYear} onChange={(e) => setFormData({ ...formData, fiscalYear: e.target.value })} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white">
                                    <option value="2025">2025</option>
                                    <option value="2026">2026</option>
                                    <option value="2027">2027</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Department</label>
                                <input type="text" value={formData.department || ''} onChange={(e) => setFormData({ ...formData, department: e.target.value })} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white" required />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Total Budget</label>
                            <input type="number" value={formData.totalBudget || 0} onChange={(e) => setFormData({ ...formData, totalBudget: parseFloat(e.target.value) })} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white" required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Status</label>
                            <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value as Budget['status'] })} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white">
                                <option value="Draft">Draft</option>
                                <option value="Approved">Approved</option>
                                <option value="Active">Active</option>
                                <option value="Closed">Closed</option>
                            </select>
                        </div>
                        <div className="flex space-x-3 pt-4">
                            <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-medium">Cancel</button>
                            <button type="submit" className="flex-1 px-4 py-2.5 bg-emerald-600 text-white rounded-xl font-medium hover:bg-emerald-700">{budget ? 'Update' : 'Create'}</button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </div>
    );
}
