'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, AlertTriangle } from 'lucide-react';

const REJECTION_REASONS = [
    "Insufficient Documentation",
    "Exceeds Policy Limit",
    "Duplicate Submission",
    "Unapproved Expense Category",
    "Missing Approval",
    "Non-Business Expense",
    "Invalid Receipt",
    "Other"
] as const;

type RejectionReason = typeof REJECTION_REASONS[number];

interface RejectExpenseModalProps {
    isOpen: boolean;
    onClose: () => void;
    onReject: (reason: RejectionReason, comment?: string) => void;
    expense: {
        description: string;
        amount: number;
        employeeName: string;
        category: string;
    };
}

export default function RejectExpenseModal({ isOpen, onClose, onReject, expense }: RejectExpenseModalProps) {
    const [selectedReason, setSelectedReason] = useState<RejectionReason | ''>('');
    const [comment, setComment] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (!selectedReason) {
            setError('Please select a rejection reason');
            return;
        }

        if (selectedReason === 'Other' && !comment.trim()) {
            setError('Please provide a comment when selecting "Other" as the reason');
            return;
        }

        onReject(selectedReason, comment.trim() || undefined);

        // Reset form
        setSelectedReason('');
        setComment('');
        setError('');
    };

    const handleClose = () => {
        setSelectedReason('');
        setComment('');
        setError('');
        onClose();
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 overflow-y-auto">
                <div className="flex min-h-full items-center justify-center p-4">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm"
                        onClick={handleClose}
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-md p-6 border border-gray-200 dark:border-gray-700"
                    >
                        {/* Header */}
                        <div className="flex items-start justify-between mb-6">
                            <div className="flex items-center space-x-3">
                                <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-xl flex items-center justify-center">
                                    <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                                        Reject Expense
                                    </h2>
                                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                                        This action cannot be undone
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={handleClose}
                                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                            >
                                <X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                            </button>
                        </div>

                        {/* Expense Details */}
                        <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-900/50 rounded-xl border border-gray-200 dark:border-gray-700">
                            <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-gray-600 dark:text-gray-400">Employee:</span>
                                    <span className="font-medium text-gray-900 dark:text-white">{expense.employeeName}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600 dark:text-gray-400">Category:</span>
                                    <span className="font-medium text-gray-900 dark:text-white">{expense.category}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600 dark:text-gray-400">Amount:</span>
                                    <span className="font-semibold text-red-600 dark:text-red-400">
                                        ${expense.amount.toFixed(2)}
                                    </span>
                                </div>
                                <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
                                    <span className="text-gray-600 dark:text-gray-400">Description:</span>
                                    <p className="text-gray-900 dark:text-white mt-1 font-medium">
                                        {expense.description}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* Rejection Reason Dropdown */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Rejection Reason <span className="text-red-500">*</span>
                                </label>
                                <select
                                    value={selectedReason}
                                    onChange={(e) => setSelectedReason(e.target.value as RejectionReason | '')}
                                    className="w-full px-4 py-2.5 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                                    required
                                >
                                    <option value="">Select a reason...</option>
                                    {REJECTION_REASONS.map((reason) => (
                                        <option key={reason} value={reason}>
                                            {reason}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Comment Field - Always visible, required if "Other" */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    {selectedReason === 'Other' ? (
                                        <>Comment <span className="text-red-500">*</span></>
                                    ) : (
                                        'Additional Comments (Optional)'
                                    )}
                                </label>
                                <textarea
                                    value={comment}
                                    onChange={(e) => setComment(e.target.value)}
                                    placeholder={
                                        selectedReason === 'Other'
                                            ? 'Please provide details for the rejection...'
                                            : 'Add any additional notes or recommendations...'
                                    }
                                    rows={4}
                                    required={selectedReason === 'Other'}
                                    className="w-full px-4 py-2.5 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none transition-all"
                                />
                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                                    This will be sent to {expense.employeeName}
                                </p>
                            </div>

                            {/* Error Message */}
                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg"
                                >
                                    <p className="text-sm text-red-600 dark:text-red-400 font-medium">
                                        {error}
                                    </p>
                                </motion.div>
                            )}

                            {/* Actions */}
                            <div className="flex space-x-3 pt-4">
                                <button
                                    type="button"
                                    onClick={handleClose}
                                    className="flex-1 px-4 py-2.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                                >
                                    Cancel
                                </button>
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    type="submit"
                                    className="flex-1 px-4 py-2.5 bg-red-600 text-white rounded-xl font-medium hover:bg-red-700 shadow-lg shadow-red-500/25 transition-colors"
                                >
                                    Reject Expense
                                </motion.button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            </div>
        </AnimatePresence>
    );
}
