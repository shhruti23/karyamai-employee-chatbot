'use client';

import { useState } from 'react';
import { MainLayout } from '@/components/MainLayout';
import { useFinance, Vendor, Invoice, Payment } from '@/contexts/FinanceContext';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Plus, Search, Edit2, Trash2, X, Building2,
    CheckCircle, Clock, AlertCircle, CreditCard, ChevronRight,
    Mail, Phone, MapPin, DollarSign
} from 'lucide-react';
import Link from 'next/link';

type TabType = 'vendors' | 'invoices' | 'payments';

export default function AccountsPayablePage() {
    const { vendors, addVendor, updateVendor, deleteVendor, invoices, addInvoice, updateInvoice, deleteInvoice, payments, addPayment, updatePayment } = useFinance();
    const [activeTab, setActiveTab] = useState<TabType>('vendors');
    const [searchQuery, setSearchQuery] = useState('');
    const [isVendorModalOpen, setIsVendorModalOpen] = useState(false);
    const [isInvoiceModalOpen, setIsInvoiceModalOpen] = useState(false);
    const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
    const [editingVendor, setEditingVendor] = useState<Vendor | null>(null);
    const [editingInvoice, setEditingInvoice] = useState<Invoice | null>(null);
    const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null);

    const payableInvoices = invoices.filter(i => i.type === 'Payable');

    const filteredVendors = vendors.filter(v =>
        v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.code.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const filteredInvoices = payableInvoices.filter(i =>
        i.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        i.vendorOrCustomerName.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const filteredPayments = payments.filter(p =>
        p.vendorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.reference.toLowerCase().includes(searchQuery.toLowerCase())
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
            Completed: { bg: 'bg-emerald-100 dark:bg-emerald-900/30', text: 'text-emerald-700 dark:text-emerald-400', icon: CheckCircle },
            Active: { bg: 'bg-emerald-100 dark:bg-emerald-900/30', text: 'text-emerald-700 dark:text-emerald-400', icon: CheckCircle },
            Inactive: { bg: 'bg-gray-100 dark:bg-gray-700', text: 'text-gray-600 dark:text-gray-400', icon: Clock },
        };
        return styles[status] || styles.Pending;
    };

    const totalPayables = payableInvoices.filter(i => i.status !== 'Paid').reduce((sum, i) => sum + (i.amount - i.paidAmount), 0);

    return (
        <MainLayout>
            <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-emerald-50/30 dark:from-gray-900 dark:via-gray-900 dark:to-emerald-900/10 p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mb-1">
                            <Link href="/finance" className="hover:text-emerald-600">Finance</Link>
                            <ChevronRight className="w-4 h-4" />
                            <span>Accounts Payable</span>
                        </div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Accounts Payable</h1>
                    </div>
                    <div className="flex items-center space-x-4">
                        <div className="text-right">
                            <div className="text-sm text-gray-500 dark:text-gray-400">Total Payables</div>
                            <div className="text-xl font-bold text-red-600 dark:text-red-400">{formatCurrency(totalPayables)}</div>
                        </div>
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => {
                                if (activeTab === 'vendors') { setEditingVendor(null); setIsVendorModalOpen(true); }
                                else if (activeTab === 'invoices') { setEditingInvoice(null); setIsInvoiceModalOpen(true); }
                                else { setIsPaymentModalOpen(true); }
                            }}
                            className="flex items-center space-x-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-medium shadow-lg shadow-emerald-500/25 transition-colors"
                        >
                            <Plus className="w-5 h-5" />
                            <span>{activeTab === 'vendors' ? 'New Vendor' : activeTab === 'invoices' ? 'New Invoice' : 'New Payment'}</span>
                        </motion.button>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex space-x-1 mb-6 bg-gray-100 dark:bg-gray-800 p-1 rounded-xl w-fit">
                    {['vendors', 'invoices', 'payments'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab as TabType)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all capitalize ${activeTab === tab
                                    ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Search */}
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

                {/* Content */}
                <AnimatePresence mode="wait">
                    {activeTab === 'vendors' && (
                        <motion.div
                            key="vendors"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
                        >
                            {filteredVendors.map((vendor) => (
                                <motion.div
                                    key={vendor.id}
                                    whileHover={{ scale: 1.01 }}
                                    className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-lg shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-700"
                                >
                                    <div className="flex items-start justify-between mb-3">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                                                <Building2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-gray-900 dark:text-white">{vendor.name}</h3>
                                                <p className="text-xs text-gray-500 dark:text-gray-400 font-mono">{vendor.code}</p>
                                            </div>
                                        </div>
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusStyle(vendor.status).bg} ${getStatusStyle(vendor.status).text}`}>
                                            {vendor.status}
                                        </span>
                                    </div>

                                    <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400 mb-4">
                                        <div className="flex items-center space-x-2">
                                            <Mail className="w-4 h-4" />
                                            <span className="truncate">{vendor.email}</span>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <Phone className="w-4 h-4" />
                                            <span>{vendor.phone}</span>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <MapPin className="w-4 h-4" />
                                            <span className="truncate">{vendor.address}</span>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-700">
                                        <div>
                                            <div className="text-xs text-gray-500 dark:text-gray-400">Balance Due</div>
                                            <div className="font-semibold text-gray-900 dark:text-white">{formatCurrency(vendor.balance)}</div>
                                        </div>
                                        <div className="flex space-x-2">
                                            <button
                                                onClick={() => { setEditingVendor(vendor); setIsVendorModalOpen(true); }}
                                                className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                                            >
                                                <Edit2 className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => { if (confirm('Delete this vendor?')) deleteVendor(vendor.id); }}
                                                className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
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
                                        <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Vendor</th>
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
                                                <td className="px-6 py-4 text-sm font-mono text-emerald-600 dark:text-emerald-400">{invoice.invoiceNumber}</td>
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

                    {activeTab === 'payments' && (
                        <motion.div
                            key="payments"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-700 overflow-hidden"
                        >
                            <table className="w-full">
                                <thead>
                                    <tr className="bg-gray-50 dark:bg-gray-900/50 border-b border-gray-100 dark:border-gray-700">
                                        <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Reference</th>
                                        <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Date</th>
                                        <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Vendor</th>
                                        <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Method</th>
                                        <th className="text-right px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Amount</th>
                                        <th className="text-center px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                                    {filteredPayments.map((payment) => {
                                        const statusStyle = getStatusStyle(payment.status);
                                        return (
                                            <tr key={payment.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                                <td className="px-6 py-4 text-sm font-mono text-blue-600 dark:text-blue-400">{payment.reference}</td>
                                                <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">{payment.date}</td>
                                                <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">{payment.vendorName}</td>
                                                <td className="px-6 py-4">
                                                    <span className="flex items-center space-x-1 text-sm text-gray-600 dark:text-gray-400">
                                                        <CreditCard className="w-4 h-4" />
                                                        <span>{payment.method}</span>
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-sm text-right font-medium text-gray-900 dark:text-white">{formatCurrency(payment.amount)}</td>
                                                <td className="px-6 py-4">
                                                    <div className="flex justify-center">
                                                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusStyle.bg} ${statusStyle.text}`}>
                                                            {payment.status}
                                                        </span>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Vendor Modal */}
                <VendorModal
                    isOpen={isVendorModalOpen}
                    onClose={() => { setIsVendorModalOpen(false); setEditingVendor(null); }}
                    vendor={editingVendor}
                    onSave={(data) => {
                        if (editingVendor) updateVendor(editingVendor.id, data);
                        else addVendor(data as Omit<Vendor, 'id'>);
                        setIsVendorModalOpen(false);
                        setEditingVendor(null);
                    }}
                />

                {/* Invoice Modal */}
                <InvoiceModal
                    isOpen={isInvoiceModalOpen}
                    onClose={() => { setIsInvoiceModalOpen(false); setEditingInvoice(null); }}
                    invoice={editingInvoice}
                    vendors={vendors}
                    onSave={(data) => {
                        if (editingInvoice) updateInvoice(editingInvoice.id, data);
                        else addInvoice(data as Omit<Invoice, 'id'>);
                        setIsInvoiceModalOpen(false);
                        setEditingInvoice(null);
                    }}
                />

                {/* Payment Modal */}
                <PaymentModal
                    isOpen={isPaymentModalOpen}
                    onClose={() => setIsPaymentModalOpen(false)}
                    vendors={vendors}
                    invoices={payableInvoices.filter(i => i.status === 'Pending')}
                    onSave={(data) => {
                        addPayment(data as Omit<Payment, 'id'>);
                        setIsPaymentModalOpen(false);
                    }}
                />
            </div>
        </MainLayout>
    );
}

// Vendor Modal
function VendorModal({ isOpen, onClose, vendor, onSave }: {
    isOpen: boolean;
    onClose: () => void;
    vendor: Vendor | null;
    onSave: (data: Partial<Vendor>) => void;
}) {
    const [formData, setFormData] = useState<Partial<Vendor>>({
        code: '', name: '', email: '', phone: '', address: '', paymentTerms: 'Net 30', balance: 0, status: 'Active'
    });

    useState(() => { if (vendor) setFormData(vendor); });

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
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white">{vendor ? 'Edit Vendor' : 'New Vendor'}</h2>
                        <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"><X className="w-5 h-5 text-gray-500" /></button>
                    </div>
                    <form onSubmit={(e) => { e.preventDefault(); onSave(formData); }} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Code</label>
                                <input type="text" value={formData.code || ''} onChange={(e) => setFormData({ ...formData, code: e.target.value })} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Status</label>
                                <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value as 'Active' | 'Inactive' })} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white">
                                    <option value="Active">Active</option>
                                    <option value="Inactive">Inactive</option>
                                </select>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Name</label>
                            <input type="text" value={formData.name || ''} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white" required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
                            <input type="email" value={formData.email || ''} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white" required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Phone</label>
                            <input type="tel" value={formData.phone || ''} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Address</label>
                            <input type="text" value={formData.address || ''} onChange={(e) => setFormData({ ...formData, address: e.target.value })} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Payment Terms</label>
                            <select value={formData.paymentTerms} onChange={(e) => setFormData({ ...formData, paymentTerms: e.target.value })} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white">
                                <option value="Net 15">Net 15</option>
                                <option value="Net 30">Net 30</option>
                                <option value="Net 45">Net 45</option>
                                <option value="Net 60">Net 60</option>
                            </select>
                        </div>
                        <div className="flex space-x-3 pt-4">
                            <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-600">Cancel</button>
                            <button type="submit" className="flex-1 px-4 py-2.5 bg-emerald-600 text-white rounded-xl font-medium hover:bg-emerald-700">{vendor ? 'Update' : 'Create'}</button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </div>
    );
}

// Invoice Modal
function InvoiceModal({ isOpen, onClose, invoice, vendors, onSave }: {
    isOpen: boolean;
    onClose: () => void;
    invoice: Invoice | null;
    vendors: Vendor[];
    onSave: (data: Partial<Invoice>) => void;
}) {
    const [formData, setFormData] = useState<Partial<Invoice>>({
        invoiceNumber: `INV-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
        type: 'Payable',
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

    const handleVendorChange = (vendorId: string) => {
        const vendor = vendors.find(v => v.id === vendorId);
        setFormData({ ...formData, vendorOrCustomerId: vendorId, vendorOrCustomerName: vendor?.name || '' });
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
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white">{invoice ? 'Edit Invoice' : 'New Invoice'}</h2>
                        <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"><X className="w-5 h-5 text-gray-500" /></button>
                    </div>
                    <form onSubmit={(e) => { e.preventDefault(); onSave(formData); }} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Invoice #</label>
                                <input type="text" value={formData.invoiceNumber || ''} onChange={(e) => setFormData({ ...formData, invoiceNumber: e.target.value })} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Status</label>
                                <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value as Invoice['status'] })} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white">
                                    <option value="Draft">Draft</option>
                                    <option value="Pending">Pending</option>
                                    <option value="Paid">Paid</option>
                                    <option value="Overdue">Overdue</option>
                                    <option value="Cancelled">Cancelled</option>
                                </select>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Vendor</label>
                            <select value={formData.vendorOrCustomerId} onChange={(e) => handleVendorChange(e.target.value)} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white" required>
                                <option value="">Select Vendor...</option>
                                {vendors.map(v => <option key={v.id} value={v.id}>{v.name}</option>)}
                            </select>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Invoice Date</label>
                                <input type="date" value={formData.date || ''} onChange={(e) => setFormData({ ...formData, date: e.target.value })} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Due Date</label>
                                <input type="date" value={formData.dueDate || ''} onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white" required />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Amount</label>
                            <input type="number" value={formData.amount || 0} onChange={(e) => setFormData({ ...formData, amount: parseFloat(e.target.value) })} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white" required />
                        </div>
                        <div className="flex space-x-3 pt-4">
                            <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-600">Cancel</button>
                            <button type="submit" className="flex-1 px-4 py-2.5 bg-emerald-600 text-white rounded-xl font-medium hover:bg-emerald-700">{invoice ? 'Update' : 'Create'}</button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </div>
    );
}

// Payment Modal
function PaymentModal({ isOpen, onClose, vendors, invoices, onSave }: {
    isOpen: boolean;
    onClose: () => void;
    vendors: Vendor[];
    invoices: Invoice[];
    onSave: (data: Partial<Payment>) => void;
}) {
    const [formData, setFormData] = useState<Partial<Payment>>({
        date: new Date().toISOString().split('T')[0],
        vendorId: '',
        vendorName: '',
        invoiceId: '',
        invoiceNumber: '',
        amount: 0,
        method: 'Bank Transfer',
        reference: `PAY-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
        status: 'Pending'
    });

    const handleVendorChange = (vendorId: string) => {
        const vendor = vendors.find(v => v.id === vendorId);
        setFormData({ ...formData, vendorId, vendorName: vendor?.name || '' });
    };

    const handleInvoiceChange = (invoiceId: string) => {
        const invoice = invoices.find(i => i.id === invoiceId);
        setFormData({ ...formData, invoiceId, invoiceNumber: invoice?.invoiceNumber || '', amount: invoice?.amount || 0 });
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
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Record Payment</h2>
                        <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"><X className="w-5 h-5 text-gray-500" /></button>
                    </div>
                    <form onSubmit={(e) => { e.preventDefault(); onSave(formData); }} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Vendor</label>
                            <select value={formData.vendorId} onChange={(e) => handleVendorChange(e.target.value)} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white" required>
                                <option value="">Select Vendor...</option>
                                {vendors.map(v => <option key={v.id} value={v.id}>{v.name}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Invoice (Optional)</label>
                            <select value={formData.invoiceId} onChange={(e) => handleInvoiceChange(e.target.value)} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white">
                                <option value="">Select Invoice...</option>
                                {invoices.filter(i => i.vendorOrCustomerId === formData.vendorId).map(i => <option key={i.id} value={i.id}>{i.invoiceNumber}</option>)}
                            </select>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Date</label>
                                <input type="date" value={formData.date || ''} onChange={(e) => setFormData({ ...formData, date: e.target.value })} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Amount</label>
                                <input type="number" value={formData.amount || 0} onChange={(e) => setFormData({ ...formData, amount: parseFloat(e.target.value) })} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white" required />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Payment Method</label>
                            <select value={formData.method} onChange={(e) => setFormData({ ...formData, method: e.target.value as Payment['method'] })} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white">
                                <option value="Bank Transfer">Bank Transfer</option>
                                <option value="Check">Check</option>
                                <option value="ACH">ACH</option>
                                <option value="Wire">Wire</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Reference</label>
                            <input type="text" value={formData.reference || ''} onChange={(e) => setFormData({ ...formData, reference: e.target.value })} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white" required />
                        </div>
                        <div className="flex space-x-3 pt-4">
                            <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-600">Cancel</button>
                            <button type="submit" className="flex-1 px-4 py-2.5 bg-emerald-600 text-white rounded-xl font-medium hover:bg-emerald-700">Record Payment</button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </div>
    );
}
