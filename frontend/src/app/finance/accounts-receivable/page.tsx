'use client';

import { useState } from 'react';
import { MainLayout } from '@/components/MainLayout';
import { useFinance, Customer, Invoice } from '@/contexts/FinanceContext';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Plus, Search, Edit2, Trash2, X, Users,
    CheckCircle, Clock, AlertCircle, ChevronRight,
    Mail, Phone, MapPin, TrendingUp
} from 'lucide-react';
import Link from 'next/link';

type TabType = 'customers' | 'invoices' | 'aging';

export default function AccountsReceivablePage() {
    const { customers, addCustomer, updateCustomer, deleteCustomer, invoices, addInvoice, updateInvoice, deleteInvoice } = useFinance();
    const [activeTab, setActiveTab] = useState<TabType>('customers');
    const [searchQuery, setSearchQuery] = useState('');
    const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);
    const [isInvoiceModalOpen, setIsInvoiceModalOpen] = useState(false);
    const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
    const [editingInvoice, setEditingInvoice] = useState<Invoice | null>(null);

    const receivableInvoices = invoices.filter(i => i.type === 'Receivable');

    const filteredCustomers = customers.filter(c =>
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.code.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const filteredInvoices = receivableInvoices.filter(i =>
        i.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        i.vendorOrCustomerName.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
        }).format(value);
    };

    const getStatusStyle = (status: string) => {
        const styles: Record<string, { bg: string; text: string; icon: any }> = {
            Pending: { bg: 'bg-amber-100 dark:bg-amber-900/30', text: 'text-amber-700 dark:text-amber-400', icon: Clock },
            Paid: { bg: 'bg-emerald-100 dark:bg-emerald-900/30', text: 'text-emerald-700 dark:text-emerald-400', icon: CheckCircle },
            Overdue: { bg: 'bg-red-100 dark:bg-red-900/30', text: 'text-red-700 dark:text-red-400', icon: AlertCircle },
            Active: { bg: 'bg-emerald-100 dark:bg-emerald-900/30', text: 'text-emerald-700 dark:text-emerald-400', icon: CheckCircle },
            Inactive: { bg: 'bg-gray-100 dark:bg-gray-700', text: 'text-gray-600 dark:text-gray-400', icon: Clock },
        };
        return styles[status] || styles.Pending;
    };

    // Aging Report Data
    const agingData = [
        { range: 'Current', invoices: receivableInvoices.filter(i => i.status === 'Pending' && new Date(i.dueDate) >= new Date()), color: 'emerald' },
        { range: '1-30 Days', invoices: receivableInvoices.filter(i => { const days = Math.floor((new Date().getTime() - new Date(i.dueDate).getTime()) / (1000 * 60 * 60 * 24)); return i.status === 'Overdue' && days <= 30 && days > 0; }), color: 'amber' },
        { range: '31-60 Days', invoices: receivableInvoices.filter(i => { const days = Math.floor((new Date().getTime() - new Date(i.dueDate).getTime()) / (1000 * 60 * 60 * 24)); return i.status === 'Overdue' && days > 30 && days <= 60; }), color: 'orange' },
        { range: '60+ Days', invoices: receivableInvoices.filter(i => { const days = Math.floor((new Date().getTime() - new Date(i.dueDate).getTime()) / (1000 * 60 * 60 * 24)); return i.status === 'Overdue' && days > 60; }), color: 'red' },
    ];

    const totalReceivables = receivableInvoices.filter(i => i.status !== 'Paid').reduce((sum, i) => sum + (i.amount - i.paidAmount), 0);

    return (
        <MainLayout>
            <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-emerald-50/30 dark:from-gray-900 dark:via-gray-900 dark:to-emerald-900/10 p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mb-1">
                            <Link href="/finance" className="hover:text-emerald-600">Finance</Link>
                            <ChevronRight className="w-4 h-4" />
                            <span>Accounts Receivable</span>
                        </div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Accounts Receivable</h1>
                    </div>
                    <div className="flex items-center space-x-4">
                        <div className="text-right">
                            <div className="text-sm text-gray-500 dark:text-gray-400">Total Receivables</div>
                            <div className="text-xl font-bold text-emerald-600 dark:text-emerald-400">{formatCurrency(totalReceivables)}</div>
                        </div>
                        {activeTab !== 'aging' && (
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => {
                                    if (activeTab === 'customers') { setEditingCustomer(null); setIsCustomerModalOpen(true); }
                                    else { setEditingInvoice(null); setIsInvoiceModalOpen(true); }
                                }}
                                className="flex items-center space-x-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-medium shadow-lg shadow-emerald-500/25 transition-colors"
                            >
                                <Plus className="w-5 h-5" />
                                <span>{activeTab === 'customers' ? 'New Customer' : 'New Invoice'}</span>
                            </motion.button>
                        )}
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex space-x-1 mb-6 bg-gray-100 dark:bg-gray-800 p-1 rounded-xl w-fit">
                    {[{ key: 'customers', label: 'Customers' }, { key: 'invoices', label: 'Invoices' }, { key: 'aging', label: 'Aging Report' }].map((tab) => (
                        <button
                            key={tab.key}
                            onClick={() => setActiveTab(tab.key as TabType)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === tab.key
                                    ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                                }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Search */}
                {activeTab !== 'aging' && (
                    <div className="relative mb-6">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder={`Search ${activeTab}...`}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full max-w-md pl-10 pr-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                    </div>
                )}

                {/* Content */}
                <AnimatePresence mode="wait">
                    {activeTab === 'customers' && (
                        <motion.div
                            key="customers"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
                        >
                            {filteredCustomers.map((customer) => (
                                <motion.div
                                    key={customer.id}
                                    whileHover={{ scale: 1.01 }}
                                    className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-lg shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-700"
                                >
                                    <div className="flex items-start justify-between mb-3">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-10 h-10 bg-violet-100 dark:bg-violet-900/30 rounded-xl flex items-center justify-center">
                                                <Users className="w-5 h-5 text-violet-600 dark:text-violet-400" />
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-gray-900 dark:text-white">{customer.name}</h3>
                                                <p className="text-xs text-gray-500 dark:text-gray-400 font-mono">{customer.code}</p>
                                            </div>
                                        </div>
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusStyle(customer.status).bg} ${getStatusStyle(customer.status).text}`}>
                                            {customer.status}
                                        </span>
                                    </div>

                                    <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400 mb-4">
                                        <div className="flex items-center space-x-2">
                                            <Mail className="w-4 h-4" />
                                            <span className="truncate">{customer.email}</span>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <Phone className="w-4 h-4" />
                                            <span>{customer.phone}</span>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-100 dark:border-gray-700">
                                        <div>
                                            <div className="text-xs text-gray-500 dark:text-gray-400">Credit Limit</div>
                                            <div className="font-semibold text-gray-900 dark:text-white">{formatCurrency(customer.creditLimit)}</div>
                                        </div>
                                        <div>
                                            <div className="text-xs text-gray-500 dark:text-gray-400">Balance</div>
                                            <div className="font-semibold text-emerald-600 dark:text-emerald-400">{formatCurrency(customer.balance)}</div>
                                        </div>
                                    </div>

                                    <div className="flex justify-end space-x-2 mt-4">
                                        <button
                                            onClick={() => { setEditingCustomer(customer); setIsCustomerModalOpen(true); }}
                                            className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                                        >
                                            <Edit2 className="w-4 h-4" />
                                        </button>
                                        <button
                                            onClick={() => { if (confirm('Delete this customer?')) deleteCustomer(customer.id); }}
                                            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    )}

                    {activeTab === 'invoices' && (
                        <motion.div
                            key="invoices"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-700 overflow-hidden"
                        >
                            <table className="w-full">
                                <thead>
                                    <tr className="bg-gray-50 dark:bg-gray-900/50 border-b border-gray-100 dark:border-gray-700">
                                        <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Invoice #</th>
                                        <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Customer</th>
                                        <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Date</th>
                                        <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Due Date</th>
                                        <th className="text-right px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Amount</th>
                                        <th className="text-center px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Status</th>
                                        <th className="text-right px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                                    {filteredInvoices.map((invoice) => {
                                        const statusStyle = getStatusStyle(invoice.status);
                                        const StatusIcon = statusStyle.icon;
                                        return (
                                            <tr key={invoice.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                                <td className="px-6 py-4 text-sm font-mono text-violet-600 dark:text-violet-400">{invoice.invoiceNumber}</td>
                                                <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">{invoice.vendorOrCustomerName}</td>
                                                <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">{invoice.date}</td>
                                                <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">{invoice.dueDate}</td>
                                                <td className="px-6 py-4 text-sm text-right font-medium text-gray-900 dark:text-white">{formatCurrency(invoice.amount)}</td>
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center justify-center">
                                                        <span className={`flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-medium ${statusStyle.bg} ${statusStyle.text}`}>
                                                            <StatusIcon className="w-3 h-3" />
                                                            <span>{invoice.status}</span>
                                                        </span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center justify-end space-x-2">
                                                        {invoice.status === 'Pending' && (
                                                            <button
                                                                onClick={() => updateInvoice(invoice.id, { status: 'Paid', paidAmount: invoice.amount })}
                                                                className="px-3 py-1.5 text-xs font-medium text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 rounded-lg transition-colors"
                                                            >
                                                                Mark Paid
                                                            </button>
                                                        )}
                                                        <button
                                                            onClick={() => { setEditingInvoice(invoice); setIsInvoiceModalOpen(true); }}
                                                            className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                                                        >
                                                            <Edit2 className="w-4 h-4" />
                                                        </button>
                                                        <button
                                                            onClick={() => { if (confirm('Delete this invoice?')) deleteInvoice(invoice.id); }}
                                                            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                                        >
                                                            <Trash2 className="w-4 h-4" />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </motion.div>
                    )}

                    {activeTab === 'aging' && (
                        <motion.div
                            key="aging"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="space-y-6"
                        >
                            {/* Aging Summary Cards */}
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                {agingData.map((bucket) => {
                                    const total = bucket.invoices.reduce((sum, i) => sum + i.amount, 0);
                                    const colorClasses: Record<string, string> = {
                                        emerald: 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800',
                                        amber: 'bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800',
                                        orange: 'bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800',
                                        red: 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800',
                                    };
                                    const textClasses: Record<string, string> = {
                                        emerald: 'text-emerald-600 dark:text-emerald-400',
                                        amber: 'text-amber-600 dark:text-amber-400',
                                        orange: 'text-orange-600 dark:text-orange-400',
                                        red: 'text-red-600 dark:text-red-400',
                                    };
                                    return (
                                        <div key={bucket.range} className={`rounded-2xl p-5 border ${colorClasses[bucket.color]}`}>
                                            <div className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">{bucket.range}</div>
                                            <div className={`text-2xl font-bold ${textClasses[bucket.color]}`}>{formatCurrency(total)}</div>
                                            <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">{bucket.invoices.length} invoice(s)</div>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Aging Detail Table */}
                            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-700 overflow-hidden">
                                <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700">
                                    <h3 className="font-semibold text-gray-900 dark:text-white">Aging Detail by Customer</h3>
                                </div>
                                <table className="w-full">
                                    <thead>
                                        <tr className="bg-gray-50 dark:bg-gray-900/50 border-b border-gray-100 dark:border-gray-700">
                                            <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Customer</th>
                                            <th className="text-right px-6 py-4 text-xs font-semibold text-emerald-600 uppercase">Current</th>
                                            <th className="text-right px-6 py-4 text-xs font-semibold text-amber-600 uppercase">1-30 Days</th>
                                            <th className="text-right px-6 py-4 text-xs font-semibold text-orange-600 uppercase">31-60 Days</th>
                                            <th className="text-right px-6 py-4 text-xs font-semibold text-red-600 uppercase">60+ Days</th>
                                            <th className="text-right px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Total</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                                        {customers.map((customer) => {
                                            const customerInvoices = receivableInvoices.filter(i => i.vendorOrCustomerId === customer.id && i.status !== 'Paid');
                                            if (customerInvoices.length === 0) return null;
                                            const current = customerInvoices.filter(i => i.status === 'Pending').reduce((sum, i) => sum + i.amount, 0);
                                            const overdue = customerInvoices.filter(i => i.status === 'Overdue').reduce((sum, i) => sum + i.amount, 0);
                                            const total = current + overdue;
                                            return (
                                                <tr key={customer.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                                                    <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-white">{customer.name}</td>
                                                    <td className="px-6 py-4 text-sm text-right text-emerald-600">{formatCurrency(current)}</td>
                                                    <td className="px-6 py-4 text-sm text-right text-amber-600">{formatCurrency(0)}</td>
                                                    <td className="px-6 py-4 text-sm text-right text-orange-600">{formatCurrency(0)}</td>
                                                    <td className="px-6 py-4 text-sm text-right text-red-600">{formatCurrency(overdue)}</td>
                                                    <td className="px-6 py-4 text-sm text-right font-semibold text-gray-900 dark:text-white">{formatCurrency(total)}</td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Customer Modal */}
                <CustomerModal
                    isOpen={isCustomerModalOpen}
                    onClose={() => { setIsCustomerModalOpen(false); setEditingCustomer(null); }}
                    customer={editingCustomer}
                    onSave={(data) => {
                        if (editingCustomer) updateCustomer(editingCustomer.id, data);
                        else addCustomer(data as Omit<Customer, 'id'>);
                        setIsCustomerModalOpen(false);
                        setEditingCustomer(null);
                    }}
                />

                {/* Invoice Modal */}
                <ARInvoiceModal
                    isOpen={isInvoiceModalOpen}
                    onClose={() => { setIsInvoiceModalOpen(false); setEditingInvoice(null); }}
                    invoice={editingInvoice}
                    customers={customers}
                    onSave={(data) => {
                        if (editingInvoice) updateInvoice(editingInvoice.id, data);
                        else addInvoice(data as Omit<Invoice, 'id'>);
                        setIsInvoiceModalOpen(false);
                        setEditingInvoice(null);
                    }}
                />
            </div>
        </MainLayout>
    );
}

// Customer Modal
function CustomerModal({ isOpen, onClose, customer, onSave }: {
    isOpen: boolean;
    onClose: () => void;
    customer: Customer | null;
    onSave: (data: Partial<Customer>) => void;
}) {
    const [formData, setFormData] = useState<Partial<Customer>>({
        code: '', name: '', email: '', phone: '', address: '', creditLimit: 0, balance: 0, status: 'Active'
    });

    useState(() => { if (customer) setFormData(customer); });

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
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white">{customer ? 'Edit Customer' : 'New Customer'}</h2>
                        <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"><X className="w-5 h-5 text-gray-500" /></button>
                    </div>
                    <form onSubmit={(e) => { e.preventDefault(); onSave(formData); }} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Code</label>
                                <input type="text" value={formData.code || ''} onChange={(e) => setFormData({ ...formData, code: e.target.value })} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Status</label>
                                <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value as 'Active' | 'Inactive' })} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl">
                                    <option value="Active">Active</option>
                                    <option value="Inactive">Inactive</option>
                                </select>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Name</label>
                            <input type="text" value={formData.name || ''} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl" required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
                            <input type="email" value={formData.email || ''} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl" required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Phone</label>
                            <input type="tel" value={formData.phone || ''} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Credit Limit</label>
                            <input type="number" value={formData.creditLimit || 0} onChange={(e) => setFormData({ ...formData, creditLimit: parseFloat(e.target.value) })} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl" />
                        </div>
                        <div className="flex space-x-3 pt-4">
                            <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-medium">Cancel</button>
                            <button type="submit" className="flex-1 px-4 py-2.5 bg-emerald-600 text-white rounded-xl font-medium hover:bg-emerald-700">{customer ? 'Update' : 'Create'}</button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </div>
    );
}

// AR Invoice Modal
function ARInvoiceModal({ isOpen, onClose, invoice, customers, onSave }: {
    isOpen: boolean;
    onClose: () => void;
    invoice: Invoice | null;
    customers: Customer[];
    onSave: (data: Partial<Invoice>) => void;
}) {
    const [formData, setFormData] = useState<Partial<Invoice>>({
        invoiceNumber: `AR-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
        type: 'Receivable',
        vendorOrCustomerId: '',
        vendorOrCustomerName: '',
        date: new Date().toISOString().split('T')[0],
        dueDate: '',
        amount: 0,
        paidAmount: 0,
        status: 'Pending',
        items: []
    });

    useState(() => { if (invoice) setFormData(invoice); });

    const handleCustomerChange = (customerId: string) => {
        const customer = customers.find(c => c.id === customerId);
        setFormData({ ...formData, vendorOrCustomerId: customerId, vendorOrCustomerName: customer?.name || '' });
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4">
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full max-w-lg p-6"
                >
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white">{invoice ? 'Edit Invoice' : 'New AR Invoice'}</h2>
                        <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"><X className="w-5 h-5 text-gray-500" /></button>
                    </div>
                    <form onSubmit={(e) => { e.preventDefault(); onSave(formData); }} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Invoice #</label>
                                <input type="text" value={formData.invoiceNumber || ''} onChange={(e) => setFormData({ ...formData, invoiceNumber: e.target.value })} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Status</label>
                                <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value as Invoice['status'] })} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl">
                                    <option value="Draft">Draft</option>
                                    <option value="Pending">Pending</option>
                                    <option value="Paid">Paid</option>
                                    <option value="Overdue">Overdue</option>
                                </select>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Customer</label>
                            <select value={formData.vendorOrCustomerId} onChange={(e) => handleCustomerChange(e.target.value)} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl" required>
                                <option value="">Select Customer...</option>
                                {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                            </select>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Invoice Date</label>
                                <input type="date" value={formData.date || ''} onChange={(e) => setFormData({ ...formData, date: e.target.value })} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Due Date</label>
                                <input type="date" value={formData.dueDate || ''} onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl" required />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Amount</label>
                            <input type="number" value={formData.amount || 0} onChange={(e) => setFormData({ ...formData, amount: parseFloat(e.target.value) })} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl" required />
                        </div>
                        <div className="flex space-x-3 pt-4">
                            <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-medium">Cancel</button>
                            <button type="submit" className="flex-1 px-4 py-2.5 bg-emerald-600 text-white rounded-xl font-medium hover:bg-emerald-700">{invoice ? 'Update' : 'Create'}</button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </div>
    );
}
