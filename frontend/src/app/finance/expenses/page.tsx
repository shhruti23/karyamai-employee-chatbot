'use client';

import { useState, useEffect, Suspense } from 'react';
import { MainLayout } from '@/components/MainLayout';
import { useFinance, Expense } from '@/contexts/FinanceContext';
import { useAuth } from '@/contexts/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Plus, Search, Edit2, Trash2, X, ChevronRight, Receipt,
    CheckCircle, Clock, XCircle, DollarSign, Filter, RefreshCw, AlertCircle, ExternalLink, Loader2
} from 'lucide-react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import RejectExpenseModal from '@/components/RejectExpenseModal';

type TabType = 'my-expenses' | 'approvals';

function ExpensesContent() {
    const { user } = useAuth();
    const searchParams = useSearchParams();
    const { expenses, addExpense, updateExpense, deleteExpense, refreshFromApi, isLoading } = useFinance();
    const [activeTab, setActiveTab] = useState<TabType>(() => {
        const tab = searchParams.get('tab');
        return (tab === 'approvals' || tab === 'my-expenses') ? tab : 'my-expenses';
    });
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState<string>('all');
    const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false);
    const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
    const [rejectingExpense, setRejectingExpense] = useState<Expense | null>(null);

    const isFinanceManager = (user?.department === 'Finance' || user?.department === 'Accounts') && (user?.role === 'manager' || user?.role === 'admin') || user?.role === 'admin';

    // Set default tab for finance managers
    useEffect(() => {
        if (isFinanceManager && !searchParams.get('tab')) {
            setActiveTab('approvals');
        }
    }, [isFinanceManager, searchParams]);

    // Auto-refresh when switching to approvals tab or on mount
    useEffect(() => {
        if (activeTab === 'approvals' || activeTab === 'my-expenses') {
            refreshFromApi();
        }
    }, [activeTab]);

    // Auto-refresh every 2 seconds when on approvals tab (for managers to see new requests in real-time)
    useEffect(() => {
        if (activeTab === 'approvals' && isFinanceManager) {
            console.log('Starting real-time polling for expenses...');
            const interval = setInterval(() => {
                refreshFromApi();
            }, 2000);
            return () => clearInterval(interval);
        }
    }, [activeTab, isFinanceManager, refreshFromApi]);

    // Filter expenses based on tab
    const myExpenses = expenses.filter(e => e.employeeId === user?.id); // Current user's expenses
    const pendingApprovals = expenses.filter(e => e.status === 'Submitted');

    const filteredExpenses = (activeTab === 'my-expenses' ? myExpenses : pendingApprovals).filter(e => {
        const matchesSearch = e.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
            e.category.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter === 'all' || e.status === statusFilter;
        return matchesSearch && matchesStatus;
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
            Submitted: { bg: 'bg-blue-100 dark:bg-blue-900/30', text: 'text-blue-700 dark:text-blue-400', icon: Clock },
            Approved: { bg: 'bg-emerald-100 dark:bg-emerald-900/30', text: 'text-emerald-700 dark:text-emerald-400', icon: CheckCircle },
            Rejected: { bg: 'bg-red-100 dark:bg-red-900/30', text: 'text-red-700 dark:text-red-400', icon: XCircle },
            Reimbursed: { bg: 'bg-violet-100 dark:bg-violet-900/30', text: 'text-violet-700 dark:text-violet-400', icon: DollarSign },
        };
        return styles[status] || styles.Draft;
    };

    const handleApprove = (expenseId: string) => {
        updateExpense(expenseId, {
            status: 'Approved',
            approvedBy: user?.name,
            approvalDate: new Date().toISOString().split('T')[0]
        });
    };

    const handleReject = (expenseId: string, rejectionReason: string, rejectionComment?: string) => {
        updateExpense(expenseId, {
            status: 'Rejected',
            approvedBy: user?.name,
            approvalDate: new Date().toISOString().split('T')[0],
            rejectionReason: rejectionReason as any,
            rejectionComment
        });
        setRejectingExpense(null);
    };

    const totalPending = myExpenses.filter(e => e.status === 'Submitted').reduce((sum, e) => sum + e.amount, 0);
    const totalApproved = myExpenses.filter(e => e.status === 'Approved' || e.status === 'Reimbursed').reduce((sum, e) => sum + e.amount, 0);

    const EXPENSE_CATEGORIES = ['Travel', 'Meals', 'Office Supplies', 'Software', 'Equipment', 'Training', 'Other'];

    return (
        <MainLayout>
            <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-emerald-50/30 dark:from-gray-900 dark:via-gray-900 dark:to-emerald-900/10 p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mb-1">
                            <Link href="/finance" className="hover:text-emerald-600">Finance</Link>
                            <ChevronRight className="w-4 h-4" />
                            <span>Expenses</span>
                        </div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Expense Management</h1>
                    </div>
                    <div className="flex items-center space-x-4">
                        <div className="text-right">
                            <div className="text-sm text-gray-500 dark:text-gray-400">Pending</div>
                            <div className="text-lg font-bold text-amber-600 dark:text-amber-400">{formatCurrency(totalPending)}</div>
                        </div>
                        <div className="text-right">
                            <div className="text-sm text-gray-500 dark:text-gray-400">Approved</div>
                            <div className="text-lg font-bold text-emerald-600 dark:text-emerald-400">{formatCurrency(totalApproved)}</div>
                        </div>
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => refreshFromApi()}
                            disabled={isLoading}
                            className="flex items-center space-x-2 px-4 py-2.5 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-medium transition-colors disabled:opacity-50"
                        >
                            <RefreshCw className={`w-5 h-5 ${isLoading ? 'animate-spin' : ''}`} />
                            <span>Refresh</span>
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => { setEditingExpense(null); setIsExpenseModalOpen(true); }}
                            className="flex items-center space-x-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-medium shadow-lg shadow-emerald-500/25 transition-colors"
                        >
                            <Plus className="w-5 h-5" />
                            <span>Submit Expense</span>
                        </motion.button>
                    </div>
                </div>

                {/* Tabs (Manager only sees approvals tab) */}
                <div className="flex space-x-1 mb-6 bg-gray-100 dark:bg-gray-800 p-1 rounded-xl w-fit">
                    <button
                        onClick={() => setActiveTab('my-expenses')}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'my-expenses'
                            ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                            : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                            }`}
                    >
                        My Expenses
                    </button>
                    {isFinanceManager && (
                        <button
                            onClick={() => setActiveTab('approvals')}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center space-x-2 ${activeTab === 'approvals'
                                ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                                }`}
                        >
                            <span>Approvals</span>
                            {pendingApprovals.length > 0 && (
                                <span className="px-2 py-0.5 bg-red-500 text-white text-xs rounded-full">{pendingApprovals.length}</span>
                            )}
                        </button>
                    )}
                </div>

                {/* Search & Filter */}
                <div className="flex flex-col md:flex-row gap-4 mb-6">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search expenses..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                    </div>
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="px-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                        <option value="all">All Status</option>
                        <option value="Draft">Draft</option>
                        <option value="Submitted">Submitted</option>
                        <option value="Approved">Approved</option>
                        <option value="Rejected">Rejected</option>
                        <option value="Reimbursed">Reimbursed</option>
                    </select>
                </div>

                {/* Expense List */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-4"
                    >
                        {filteredExpenses.length === 0 ? (
                            <div className="bg-white dark:bg-gray-800 rounded-2xl p-12 text-center border border-gray-100 dark:border-gray-700">
                                <Receipt className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No Expenses Found</h3>
                                <p className="text-gray-500 dark:text-gray-400">
                                    {activeTab === 'my-expenses'
                                        ? 'Submit your first expense to get started.'
                                        : 'No expenses pending approval.'}
                                </p>
                            </div>
                        ) : (
                            filteredExpenses.map((expense) => {
                                const statusStyle = getStatusStyle(expense.status);
                                const StatusIcon = statusStyle.icon;
                                return (
                                    <motion.div
                                        key={expense.id}
                                        layout
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-lg shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-700"
                                    >
                                        <div className="flex items-start justify-between">
                                            <div className="flex items-start space-x-4">
                                                <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-xl flex items-center justify-center">
                                                    <Receipt className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                                                </div>
                                                <div>
                                                    <h3 className="font-semibold text-gray-900 dark:text-white">{expense.description}</h3>
                                                    <div className="flex items-center space-x-3 mt-1 text-sm text-gray-500 dark:text-gray-400">
                                                        <span>{expense.category}</span>
                                                        <span>•</span>
                                                        <span>{expense.date}</span>
                                                        {activeTab === 'approvals' && (
                                                            <>
                                                                <span>•</span>
                                                                <span className="text-blue-600 dark:text-blue-400">{expense.employeeName}</span>
                                                            </>
                                                        )}
                                                    </div>
                                                    {expense.status === 'Rejected' && (
                                                        <div className="mt-2 text-sm text-red-600 dark:text-red-400">
                                                            <p><span className="font-semibold">Reason:</span> {expense.rejectionReason}</p>
                                                            {expense.rejectionComment && <p className="mt-1"><span className="font-semibold">Note:</span> {expense.rejectionComment}</p>}
                                                            {expense.notes && <p className="mt-1 text-gray-500 italic">{expense.notes}</p>}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="flex items-center space-x-4">
                                                <div className="text-right">
                                                    <div className="text-xl font-bold text-gray-900 dark:text-white">{formatCurrency(expense.amount)}</div>
                                                    <span className={`inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-medium ${statusStyle.bg} ${statusStyle.text}`}>
                                                        <StatusIcon className="w-3 h-3" />
                                                        <span>{expense.status}</span>
                                                    </span>
                                                </div>

                                                {/* Action Buttons */}
                                                <div className="flex items-center space-x-2">
                                                    {activeTab === 'approvals' && expense.status === 'Submitted' && (
                                                        <>
                                                            <motion.button
                                                                whileHover={{ scale: 1.05 }}
                                                                whileTap={{ scale: 0.95 }}
                                                                onClick={() => handleApprove(expense.id)}
                                                                className="px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors"
                                                            >
                                                                Approve
                                                            </motion.button>
                                                            <motion.button
                                                                whileHover={{ scale: 1.05 }}
                                                                whileTap={{ scale: 0.95 }}
                                                                onClick={() => setRejectingExpense(expense)}
                                                                className="px-4 py-2 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg text-sm font-medium hover:bg-red-200 dark:hover:bg-red-900/50 transition-colors flex items-center space-x-2"
                                                            >
                                                                <XCircle className="w-4 h-4" />
                                                                <span>Reject</span>
                                                            </motion.button>
                                                        </>
                                                    )}
                                                    {activeTab === 'my-expenses' && (expense.status === 'Draft' || expense.status === 'Rejected') && (
                                                        <>
                                                            <button
                                                                onClick={() => { setEditingExpense(expense); setIsExpenseModalOpen(true); }}
                                                                className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                                                            >
                                                                <Edit2 className="w-4 h-4" />
                                                            </button>
                                                            <button
                                                                onClick={() => { if (confirm('Delete this expense?')) deleteExpense(expense.id); }}
                                                                className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                                            >
                                                                <Trash2 className="w-4 h-4" />
                                                            </button>
                                                        </>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                );
                            })
                        )}
                    </motion.div>
                </AnimatePresence>

                {/* Expense Modal */}
                <ExpenseModal
                    isOpen={isExpenseModalOpen}
                    onClose={() => { setIsExpenseModalOpen(false); setEditingExpense(null); }}
                    expense={editingExpense}
                    categories={EXPENSE_CATEGORIES}
                    currentUser={user}
                    onSave={(data) => {
                        if (editingExpense) updateExpense(editingExpense.id, data);
                        else addExpense(data as Omit<Expense, 'id'>);
                        setIsExpenseModalOpen(false);
                        setEditingExpense(null);
                    }}
                />
                <RejectExpenseModal
                    isOpen={!!rejectingExpense}
                    onClose={() => setRejectingExpense(null)}
                    onReject={(reason, comment) => rejectingExpense && handleReject(rejectingExpense.id, reason, comment)}
                    expense={rejectingExpense ? {
                        description: rejectingExpense.description,
                        amount: rejectingExpense.amount,
                        employeeName: rejectingExpense.employeeName,
                        category: rejectingExpense.category
                    } : { description: '', amount: 0, employeeName: '', category: '' }}
                />
            </div>
        </MainLayout>
    );
}

export default function ExpensesPage() {
    return (
        <Suspense fallback={
            <MainLayout>
                <div className="min-h-screen flex items-center justify-center">
                    <Loader2 className="w-8 h-8 animate-spin text-emerald-600" />
                </div>
            </MainLayout>
        }>
            <ExpensesContent />
        </Suspense>
    );
}

// Expense Modal
function ExpenseModal({ isOpen, onClose, expense, categories, currentUser, onSave }: {
    isOpen: boolean;
    onClose: () => void;
    expense: Expense | null;
    categories: string[];
    currentUser: any;
    onSave: (data: Partial<Expense>) => void;
}) {
    const [formData, setFormData] = useState<Partial<Expense>>({
        employeeId: currentUser?.id || '',
        employeeName: currentUser?.name || 'John Doe',
        date: new Date().toISOString().split('T')[0],
        category: 'Travel',
        description: '',
        amount: 0,
        status: 'Draft'
    });

    useState(() => { if (expense) setFormData(expense); });

    const handleSubmit = (e: React.FormEvent, asDraft: boolean = false) => {
        e.preventDefault();
        onSave({ ...formData, status: asDraft ? 'Draft' : 'Submitted' });
    };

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
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white">{expense ? 'Edit Expense' : 'Submit Expense'}</h2>
                        <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"><X className="w-5 h-5 text-gray-500" /></button>
                    </div>
                    <form onSubmit={(e) => handleSubmit(e, false)} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Date</label>
                            <input type="date" value={formData.date || ''} onChange={(e) => setFormData({ ...formData, date: e.target.value })} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white" required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Category</label>
                            <select value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white">
                                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Description</label>
                            <input type="text" value={formData.description || ''} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white" placeholder="e.g., Client lunch meeting" required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Amount</label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">$</span>
                                <input type="number" step="0.01" value={formData.amount || ''} onChange={(e) => setFormData({ ...formData, amount: parseFloat(e.target.value) })} className="w-full pl-8 pr-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white" placeholder="0.00" required />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Receipt</label>
                            <div className="flex items-center space-x-2">
                                <label className={`flex items-center justify-center px-4 py-2.5 border rounded-xl text-sm cursor-pointer transition-colors w-full ${formData.receiptUrl ? 'bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-900/20 dark:border-emerald-900/50 dark:text-emerald-400' : 'bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'}`}>
                                    <Receipt className="w-4 h-4 mr-2" />
                                    <span className="truncate">{formData.receiptUrl ? 'Receipt Attached (Click to Change)' : 'Upload Receipt (Image/PDF)'}</span>
                                    <input
                                        type="file"
                                        accept="image/*,.pdf"
                                        className="hidden"
                                        onChange={(e) => {
                                            const file = e.target.files?.[0];
                                            if (file) {
                                                // Create a fake URL for display/submission since we don't have a real upload endpoint yet
                                                const fakeUrl = URL.createObjectURL(file);
                                                setFormData({ ...formData, receiptUrl: fakeUrl });
                                            }
                                        }}
                                    />
                                </label>
                                {formData.receiptUrl && (
                                    <a href={formData.receiptUrl} target="_blank" rel="noreferrer" className="p-2.5 bg-gray-100 dark:bg-gray-800 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400">
                                        <ExternalLink className="w-5 h-5" />
                                    </a>
                                )}
                            </div>
                        </div>
                        <div className="flex space-x-3 pt-4">
                            <button type="button" onClick={(e) => handleSubmit(e as any, true)} className="flex-1 px-4 py-2.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-600">Save as Draft</button>
                            <button type="submit" className="flex-1 px-4 py-2.5 bg-emerald-600 text-white rounded-xl font-medium hover:bg-emerald-700">
                                {expense ? 'Update & Submit' : 'Submit'}
                            </button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </div>
    );
}
