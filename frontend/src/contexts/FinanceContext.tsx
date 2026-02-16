'use client';

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { financeApi, getAuthToken, GLAccount as ApiGLAccount, JournalEntry as ApiJournalEntry } from '@/lib/api';
import { useAuth } from './AuthContext';

// ============== TYPES ==============

export interface GLAccount {
    id: string;
    code: string;
    name: string;
    type: 'Asset' | 'Liability' | 'Equity' | 'Revenue' | 'Expense';
    balance: number;
    currency: string;
    status: 'Active' | 'Inactive';
}

export interface JournalEntry {
    id: string;
    date: string;
    description: string;
    debitAccount: string;
    creditAccount: string;
    amount: number;
    reference: string;
    status: 'Draft' | 'Posted' | 'Reversed';
    createdBy: string;
}

export interface Vendor {
    id: string;
    code: string;
    name: string;
    email: string;
    phone?: string;
    address?: string;
    paymentTerms: string;
    balance: number;
    status: 'Active' | 'Inactive';
}

export interface Customer {
    id: string;
    code: string;
    name: string;
    email: string;
    phone?: string;
    address?: string;
    creditLimit: number;
    balance: number;
    status: 'Active' | 'Inactive';
}

export interface Invoice {
    id: string;
    invoiceNumber: string;
    type: 'Payable' | 'Receivable';
    vendorOrCustomerId: string;
    vendorOrCustomerName: string;
    date: string;
    dueDate: string;
    amount: number;
    paidAmount: number;
    status: 'Draft' | 'Pending' | 'Paid' | 'Overdue' | 'Cancelled';
    items: InvoiceItem[];
}

export interface InvoiceItem {
    description: string;
    quantity: number;
    unitPrice: number;
    total: number;
}

export interface Payment {
    id: string;
    date: string;
    vendorId: string;
    vendorName: string;
    invoiceId: string;
    invoiceNumber: string;
    amount: number;
    method: 'Bank Transfer' | 'Check' | 'ACH' | 'Wire';
    reference: string;
    status: 'Pending' | 'Completed' | 'Failed';
}

export interface Budget {
    id: string;
    name: string;
    fiscalYear: string;
    department: string;
    totalBudget: number;
    allocated: number;
    spent: number;
    status: 'Draft' | 'Approved' | 'Active' | 'Closed';
    lineItems: BudgetLineItem[];
}

export interface BudgetLineItem {
    id: string;
    category: string;
    budgeted: number;
    actual: number;
}

export interface Expense {
    id: string;
    employeeId: string;
    employeeName: string;
    date: string;
    category: string;
    description: string;
    amount: number;
    receipt?: string; // Legacy field
    receiptUrl?: string; // New field for uploaded receipts
    department?: string;
    status: 'Draft' | 'Submitted' | 'Approved' | 'Rejected' | 'Reimbursed';
    submittedDate?: string;
    approvedBy?: string;
    approvalDate?: string;
    rejectionReason?: 'Insufficient Documentation' | 'Exceeds Policy Limit' | 'Duplicate Submission' | 'Unapproved Expense Category' | 'Missing Approval' | 'Non-Business Expense' | 'Invalid Receipt' | 'Other';
    rejectionComment?: string;
    reimbursementDate?: string;
    notes?: string; // Legacy/general notes
}


export interface PayrollRecord {
    id: string;
    employeeId: string;
    employeeName: string;
    period: string; // e.g., "January 2026"
    basicSalary: number;
    allowances: number;
    deductions: number;
    taxWithheld: number;
    netPay: number;
    status: 'Draft' | 'Pending' | 'Paid';
    paymentDate?: string;
}

export interface TaxRecord {
    id: string;
    type: 'VAT' | 'Corporate' | 'Payroll' | 'GST';
    period: string;
    amount: number;
    dueDate: string;
    status: 'Upcoming' | 'Paid' | 'Overdue';
    paymentReference?: string;
}

// ============== MOCK DATA ==============

const INITIAL_GL_ACCOUNTS: GLAccount[] = [
    { id: 'gl1', code: '1000', name: 'Cash', type: 'Asset', balance: 250000, currency: 'USD', status: 'Active' },
    { id: 'gl2', code: '1100', name: 'Accounts Receivable', type: 'Asset', balance: 85000, currency: 'USD', status: 'Active' },
    { id: 'gl3', code: '1200', name: 'Inventory', type: 'Asset', balance: 120000, currency: 'USD', status: 'Active' },
    { id: 'gl4', code: '1500', name: 'Fixed Assets', type: 'Asset', balance: 500000, currency: 'USD', status: 'Active' },
    { id: 'gl5', code: '2000', name: 'Accounts Payable', type: 'Liability', balance: 45000, currency: 'USD', status: 'Active' },
    { id: 'gl6', code: '2100', name: 'Accrued Expenses', type: 'Liability', balance: 12000, currency: 'USD', status: 'Active' },
    { id: 'gl7', code: '2500', name: 'Long-term Debt', type: 'Liability', balance: 200000, currency: 'USD', status: 'Active' },
    { id: 'gl8', code: '3000', name: 'Common Stock', type: 'Equity', balance: 100000, currency: 'USD', status: 'Active' },
    { id: 'gl9', code: '3100', name: 'Retained Earnings', type: 'Equity', balance: 450000, currency: 'USD', status: 'Active' },
    { id: 'gl10', code: '4000', name: 'Sales Revenue', type: 'Revenue', balance: 890000, currency: 'USD', status: 'Active' },
    { id: 'gl11', code: '4100', name: 'Service Revenue', type: 'Revenue', balance: 210000, currency: 'USD', status: 'Active' },
    { id: 'gl12', code: '5000', name: 'Cost of Goods Sold', type: 'Expense', balance: 320000, currency: 'USD', status: 'Active' },
    { id: 'gl13', code: '5100', name: 'Salaries & Wages', type: 'Expense', balance: 180000, currency: 'USD', status: 'Active' },
    { id: 'gl14', code: '5200', name: 'Rent Expense', type: 'Expense', balance: 48000, currency: 'USD', status: 'Active' },
    { id: 'gl15', code: '5300', name: 'Utilities', type: 'Expense', balance: 12000, currency: 'USD', status: 'Active' },
];

const INITIAL_JOURNAL_ENTRIES: JournalEntry[] = [
    { id: 'je1', date: '2026-01-10', description: 'Monthly rent payment', debitAccount: '5200', creditAccount: '1000', amount: 4000, reference: 'JE-2026-001', status: 'Posted', createdBy: 'Sarah Connor' },
    { id: 'je2', date: '2026-01-09', description: 'Customer payment received', debitAccount: '1000', creditAccount: '1100', amount: 15000, reference: 'JE-2026-002', status: 'Posted', createdBy: 'Sarah Connor' },
    { id: 'je3', date: '2026-01-08', description: 'Inventory purchase', debitAccount: '1200', creditAccount: '2000', amount: 25000, reference: 'JE-2026-003', status: 'Posted', createdBy: 'John Doe' },
    { id: 'je4', date: '2026-01-07', description: 'Payroll accrual', debitAccount: '5100', creditAccount: '2100', amount: 45000, reference: 'JE-2026-004', status: 'Draft', createdBy: 'Sarah Connor' },
];

const INITIAL_VENDORS: Vendor[] = [
    { id: 'v1', code: 'VND-001', name: 'TechSupply Corp', email: 'billing@techsupply.com', phone: '+1-555-0101', address: '123 Tech Blvd, San Francisco, CA', paymentTerms: 'Net 30', balance: 12500, status: 'Active' },
    { id: 'v2', code: 'VND-002', name: 'Office Essentials Inc', email: 'accounts@officeessentials.com', phone: '+1-555-0102', address: '456 Commerce St, New York, NY', paymentTerms: 'Net 45', balance: 8750, status: 'Active' },
    { id: 'v3', code: 'VND-003', name: 'Cloud Services LLC', email: 'finance@cloudservices.io', phone: '+1-555-0103', address: '789 Data Center Rd, Seattle, WA', paymentTerms: 'Net 15', balance: 5200, status: 'Active' },
    { id: 'v4', code: 'VND-004', name: 'Marketing Pro Agency', email: 'invoices@marketingpro.com', phone: '+1-555-0104', address: '321 Ad Ave, Los Angeles, CA', paymentTerms: 'Net 30', balance: 18500, status: 'Active' },
    { id: 'v5', code: 'VND-005', name: 'Industrial Equipment Co', email: 'ar@industrialequip.com', phone: '+1-555-0105', address: '567 Factory Ln, Detroit, MI', paymentTerms: 'Net 60', balance: 0, status: 'Inactive' },
];

const INITIAL_CUSTOMERS: Customer[] = [
    { id: 'c1', code: 'CUS-001', name: 'Acme Corporation', email: 'ap@acme.com', phone: '+1-555-1001', address: '100 Innovation Dr, Austin, TX', creditLimit: 100000, balance: 35000, status: 'Active' },
    { id: 'c2', code: 'CUS-002', name: 'Global Enterprises', email: 'payments@globalent.com', phone: '+1-555-1002', address: '200 World Trade Center, New York, NY', creditLimit: 250000, balance: 28000, status: 'Active' },
    { id: 'c3', code: 'CUS-003', name: 'StartUp Dynamics', email: 'finance@startupdyn.io', phone: '+1-555-1003', address: '50 Venture Way, San Jose, CA', creditLimit: 50000, balance: 12000, status: 'Active' },
    { id: 'c4', code: 'CUS-004', name: 'Retail Giants Inc', email: 'accounts@retailgiants.com', phone: '+1-555-1004', address: '800 Shopping Plaza, Chicago, IL', creditLimit: 500000, balance: 10000, status: 'Active' },
];

const INITIAL_INVOICES: Invoice[] = [
    { id: 'inv1', invoiceNumber: 'INV-2026-001', type: 'Payable', vendorOrCustomerId: 'v1', vendorOrCustomerName: 'TechSupply Corp', date: '2026-01-05', dueDate: '2026-02-04', amount: 12500, paidAmount: 0, status: 'Pending', items: [{ description: 'Server Hardware', quantity: 5, unitPrice: 2500, total: 12500 }] },
    { id: 'inv2', invoiceNumber: 'INV-2026-002', type: 'Payable', vendorOrCustomerId: 'v2', vendorOrCustomerName: 'Office Essentials Inc', date: '2025-12-15', dueDate: '2026-01-29', amount: 3750, paidAmount: 3750, status: 'Paid', items: [{ description: 'Office Supplies', quantity: 1, unitPrice: 3750, total: 3750 }] },
    { id: 'inv3', invoiceNumber: 'AR-2026-001', type: 'Receivable', vendorOrCustomerId: 'c1', vendorOrCustomerName: 'Acme Corporation', date: '2026-01-02', dueDate: '2026-02-01', amount: 35000, paidAmount: 0, status: 'Pending', items: [{ description: 'Software License', quantity: 10, unitPrice: 3500, total: 35000 }] },
    { id: 'inv4', invoiceNumber: 'AR-2026-002', type: 'Receivable', vendorOrCustomerId: 'c2', vendorOrCustomerName: 'Global Enterprises', date: '2025-12-01', dueDate: '2025-12-31', amount: 28000, paidAmount: 0, status: 'Overdue', items: [{ description: 'Consulting Services', quantity: 40, unitPrice: 700, total: 28000 }] },
];

const INITIAL_PAYMENTS: Payment[] = [
    { id: 'pay1', date: '2026-01-08', vendorId: 'v2', vendorName: 'Office Essentials Inc', invoiceId: 'inv2', invoiceNumber: 'INV-2026-002', amount: 3750, method: 'ACH', reference: 'PAY-2026-001', status: 'Completed' },
    { id: 'pay2', date: '2026-01-10', vendorId: 'v3', vendorName: 'Cloud Services LLC', invoiceId: '', invoiceNumber: '', amount: 5200, method: 'Wire', reference: 'PAY-2026-002', status: 'Pending' },
];

const INITIAL_BUDGETS: Budget[] = [
    {
        id: 'bud1', name: 'Q1 2026 Operations', fiscalYear: '2026', department: 'Operations', totalBudget: 500000, allocated: 450000, spent: 125000, status: 'Active',
        lineItems: [
            { id: 'bl1', category: 'Salaries', budgeted: 200000, actual: 50000 },
            { id: 'bl2', category: 'Equipment', budgeted: 100000, actual: 35000 },
            { id: 'bl3', category: 'Software', budgeted: 75000, actual: 25000 },
            { id: 'bl4', category: 'Travel', budgeted: 50000, actual: 10000 },
            { id: 'bl5', category: 'Training', budgeted: 25000, actual: 5000 },
        ]
    },
    {
        id: 'bud2', name: 'Marketing FY2026', fiscalYear: '2026', department: 'Marketing', totalBudget: 350000, allocated: 350000, spent: 85000, status: 'Active',
        lineItems: [
            { id: 'bl6', category: 'Digital Ads', budgeted: 150000, actual: 40000 },
            { id: 'bl7', category: 'Events', budgeted: 100000, actual: 25000 },
            { id: 'bl8', category: 'Content', budgeted: 50000, actual: 15000 },
            { id: 'bl9', category: 'Tools', budgeted: 50000, actual: 5000 },
        ]
    },
];

const INITIAL_EXPENSES: Expense[] = [
    { id: 'exp1', employeeId: 'ae1', employeeName: 'Alex Chen', date: '2026-01-09', category: 'Travel', description: 'Client meeting - flight tickets', amount: 450, status: 'Submitted' },
    { id: 'exp2', employeeId: 'ae1', employeeName: 'Alex Chen', date: '2026-01-08', category: 'Meals', description: 'Team lunch', amount: 85, status: 'Approved', approvedBy: 'Sarah Connor', approvalDate: '2026-01-09' },
    { id: 'exp3', employeeId: 'ae2', employeeName: 'Maria Garcia', date: '2026-01-07', category: 'Software', description: 'Annual subscription - Design tool', amount: 299, status: 'Submitted' },
    { id: 'exp4', employeeId: 'ae1', employeeName: 'Alex Chen', date: '2026-01-05', category: 'Office Supplies', description: 'Keyboard and mouse', amount: 120, status: 'Reimbursed', approvedBy: 'Sarah Connor', approvalDate: '2026-01-06' },
    { id: 'exp5', employeeId: 'ae3', employeeName: 'James Wilson', date: '2026-01-04', category: 'Travel', description: 'Conference registration', amount: 500, status: 'Rejected', approvedBy: 'Sarah Connor', notes: 'Exceeds conference budget' },
];

const INITIAL_PAYROLL: PayrollRecord[] = [
    { id: 'pr1', employeeId: 'ae1', employeeName: 'Alex Chen', period: 'December 2025', basicSalary: 8000, allowances: 500, deductions: 200, taxWithheld: 1500, netPay: 6800, status: 'Paid', paymentDate: '2025-12-28' },
    { id: 'pr2', employeeId: 'ae2', employeeName: 'Maria Garcia', period: 'December 2025', basicSalary: 7500, allowances: 400, deductions: 150, taxWithheld: 1400, netPay: 6350, status: 'Paid', paymentDate: '2025-12-28' },
    { id: 'pr3', employeeId: 'ae3', employeeName: 'James Wilson', period: 'December 2025', basicSalary: 6000, allowances: 300, deductions: 100, taxWithheld: 1100, netPay: 5100, status: 'Paid', paymentDate: '2025-12-28' },
    { id: 'pr4', employeeId: 'ae1', employeeName: 'Alex Chen', period: 'January 2026', basicSalary: 8000, allowances: 500, deductions: 200, taxWithheld: 1500, netPay: 6800, status: 'Pending' },
];

const INITIAL_TAXES: TaxRecord[] = [
    { id: 'tax1', type: 'VAT', period: 'Q4 2025', amount: 45000, dueDate: '2026-01-20', status: 'Upcoming' },
    { id: 'tax2', type: 'Corporate', period: 'FY 2025', amount: 125000, dueDate: '2026-03-31', status: 'Upcoming' },
    { id: 'tax3', type: 'Payroll', period: 'December 2025', amount: 12000, dueDate: '2026-01-15', status: 'Paid', paymentReference: 'TAX-PAY-2025-12' },
];

// ============== CONTEXT ==============

interface FinanceContextType {
    // GL Accounts
    glAccounts: GLAccount[];
    addGLAccount: (account: Omit<GLAccount, 'id'>) => void;
    updateGLAccount: (id: string, account: Partial<GLAccount>) => void;
    deleteGLAccount: (id: string) => void;

    // Journal Entries
    journalEntries: JournalEntry[];
    addJournalEntry: (entry: Omit<JournalEntry, 'id'>) => void;
    updateJournalEntry: (id: string, entry: Partial<JournalEntry>) => void;
    deleteJournalEntry: (id: string) => void;

    // Vendors
    vendors: Vendor[];
    addVendor: (vendor: Omit<Vendor, 'id'>) => void;
    updateVendor: (id: string, vendor: Partial<Vendor>) => void;
    deleteVendor: (id: string) => void;

    // Customers
    customers: Customer[];
    addCustomer: (customer: Omit<Customer, 'id'>) => void;
    updateCustomer: (id: string, customer: Partial<Customer>) => void;
    deleteCustomer: (id: string) => void;

    // Invoices
    invoices: Invoice[];
    addInvoice: (invoice: Omit<Invoice, 'id'>) => void;
    updateInvoice: (id: string, invoice: Partial<Invoice>) => void;
    deleteInvoice: (id: string) => void;

    // Payments
    payments: Payment[];
    addPayment: (payment: Omit<Payment, 'id'>) => void;
    updatePayment: (id: string, payment: Partial<Payment>) => void;

    // Budgets
    budgets: Budget[];
    addBudget: (budget: Omit<Budget, 'id'>) => void;
    updateBudget: (id: string, budget: Partial<Budget>) => void;
    deleteBudget: (id: string) => void;

    // Expenses
    expenses: Expense[];
    addExpense: (expense: Omit<Expense, 'id'>) => void;
    updateExpense: (id: string, expense: Partial<Expense>) => void;
    deleteExpense: (id: string) => void;

    // Payroll
    payrollRecords: PayrollRecord[];
    addPayrollRecord: (record: Omit<PayrollRecord, 'id'>) => void;
    updatePayrollRecord: (id: string, record: Partial<PayrollRecord>) => void;
    deletePayrollRecord: (id: string) => void;

    // Taxes
    taxRecords: TaxRecord[];
    addTaxRecord: (record: Omit<TaxRecord, 'id'>) => void;
    updateTaxRecord: (id: string, record: Partial<TaxRecord>) => void;
    deleteTaxRecord: (id: string) => void;

    // Dashboard Stats
    getDashboardStats: () => {
        totalRevenue: number;
        totalExpenses: number;
        netIncome: number;
        accountsReceivable: number;
        accountsPayable: number;
        cashBalance: number;
    };

    // API integration
    useApiData: boolean;
    setUseApiData: (value: boolean) => void;
    refreshFromApi: () => Promise<void>;
    isLoading: boolean;
}

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

export function FinanceProvider({ children }: { children: React.ReactNode }) {
    const { isAuthenticated } = useAuth();
    const [glAccounts, setGLAccounts] = useState<GLAccount[]>([]);
    const [journalEntries, setJournalEntries] = useState<JournalEntry[]>([]);
    const [vendors, setVendors] = useState<Vendor[]>([]);
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [invoices, setInvoices] = useState<Invoice[]>([]);
    const [payments, setPayments] = useState<Payment[]>([]);
    const [budgets, setBudgets] = useState<Budget[]>([]);
    const [expenses, setExpenses] = useState<Expense[]>([]);
    const [payrollRecords, setPayrollRecords] = useState<PayrollRecord[]>([]);
    const [taxRecords, setTaxRecords] = useState<TaxRecord[]>([]);
    const [useApiData, setUseApiData] = useState(true);
    const [isLoading, setIsLoading] = useState(false);

    const generateId = () => Math.random().toString(36).substr(2, 9);

    // Fetch data from API
    // Fetch data from API
    const refreshFromApi = useCallback(async () => {
        if (!useApiData || !isAuthenticated) return;

        // Skip API calls if no token is present (prevents 401 loops for local/demo users)
        if (!getAuthToken()) {
            return;
        }

        setIsLoading(true);
        try {
            // Fetch sequentially to avoid browser connection limits/timeouts
            let accountsRes, entriesRes, vendorsRes, customersRes, payableRes, receivableRes, paymentsRes, budgetsRes, expensesRes, payrollRes, taxesRes;

            try {
                accountsRes = await financeApi.listGLAccounts();
                entriesRes = await financeApi.listJournalEntries();
                vendorsRes = await financeApi.listVendors();
                customersRes = await financeApi.listCustomers();
                payableRes = await financeApi.listPayableInvoices();
                receivableRes = await financeApi.listReceivableInvoices();
                paymentsRes = await financeApi.listPayments();
                budgetsRes = await financeApi.listBudgets();
                expensesRes = await financeApi.listExpenses();
                payrollRes = await financeApi.listPayroll();
                taxesRes = await financeApi.listTaxRecords();
            } catch (e) {
                console.error("Partial failure in fetching finance data", e);
            }

            // Wrap in object structure to match previous processing logic somewhat or simplify
            // Actually, we can just process them directly if they exist

            if (accountsRes?.data) setGLAccounts(accountsRes.data);

            if (entriesRes?.data) {
                setJournalEntries(entriesRes.data.map((e: any) => ({
                    ...e,
                    debitAccount: e.debit_account,
                    creditAccount: e.credit_account,
                    createdBy: e.created_by,
                })));
            }

            if (vendorsRes?.data) {
                setVendors(vendorsRes.data.map((v: any) => ({
                    ...v, paymentTerms: v.payment_terms
                })));
            }

            if (customersRes?.data) {
                setCustomers(customersRes.data.map((c: any) => ({
                    ...c, creditLimit: c.credit_limit
                })));
            }

            if (payableRes?.data && receivableRes?.data) {
                const mapInvoice = (i: any) => ({
                    ...i,
                    invoiceNumber: i.invoice_number,
                    vendorOrCustomerId: i.vendor_or_customer_id,
                    vendorOrCustomerName: i.vendor_or_customer_name,
                    dueDate: i.due_date,
                    paidAmount: i.paid_amount,
                    items: i.items.map((it: any) => ({ ...it, unitPrice: it.unit_price }))
                });
                setInvoices([...payableRes.data.map(mapInvoice), ...receivableRes.data.map(mapInvoice)]);
            }

            if (paymentsRes?.data) {
                setPayments(paymentsRes.data.map((p: any) => ({
                    ...p,
                    vendorId: p.vendor_id,
                    vendorName: p.vendor_name,
                    invoiceId: p.invoice_id,
                    invoiceNumber: p.invoice_number
                })));
            }

            if (budgetsRes?.data) {
                setBudgets(budgetsRes.data.map((b: any) => ({
                    ...b,
                    fiscalYear: b.fiscal_year,
                    totalBudget: b.total_budget,
                    lineItems: b.line_items || []
                })));
            }

            if (expensesRes?.data) {
                setExpenses(expensesRes.data.map((e: any) => ({
                    ...e,
                    employeeId: e.employee_id,
                    employeeName: e.employee_name,
                    approvedBy: e.approved_by,
                    approvalDate: e.approval_date
                })));
            }

            if (payrollRes?.data) {
                setPayrollRecords(payrollRes.data.map((p: any) => ({
                    ...p,
                    employeeId: p.employee_id,
                    employeeName: p.employee_name,
                    basicSalary: p.basic_salary,
                    taxWithheld: p.tax_withheld,
                    netPay: p.net_pay,
                    paymentDate: p.payment_date
                })));
            }

            if (taxesRes?.data) {
                setTaxRecords(taxesRes.data.map((t: any) => ({
                    ...t,
                    dueDate: t.due_date,
                    paymentReference: t.payment_reference
                })));
            } return;

        } catch (error) {
            console.error('Failed to fetch from API:', error);
        } finally {
            setIsLoading(false);
        }
    }, [useApiData, isAuthenticated]);

    useEffect(() => {
        if (useApiData) {
            refreshFromApi();
        }
    }, [useApiData, refreshFromApi]);

    // GL Accounts
    const addGLAccount = useCallback((account: Omit<GLAccount, 'id'>) => {
        setGLAccounts(prev => [...prev, { ...account, id: generateId() }]);
    }, []);
    const updateGLAccount = useCallback((id: string, account: Partial<GLAccount>) => {
        setGLAccounts(prev => prev.map(a => a.id === id ? { ...a, ...account } : a));
    }, []);
    const deleteGLAccount = useCallback((id: string) => {
        setGLAccounts(prev => prev.filter(a => a.id !== id));
    }, []);

    // Journal Entries
    const addJournalEntry = useCallback((entry: Omit<JournalEntry, 'id'>) => {
        setJournalEntries(prev => [...prev, { ...entry, id: generateId() }]);
    }, []);
    const updateJournalEntry = useCallback((id: string, entry: Partial<JournalEntry>) => {
        setJournalEntries(prev => prev.map(e => e.id === id ? { ...e, ...entry } : e));
    }, []);
    const deleteJournalEntry = useCallback((id: string) => {
        setJournalEntries(prev => prev.filter(e => e.id !== id));
    }, []);

    // Vendors
    const addVendor = useCallback((vendor: Omit<Vendor, 'id'>) => {
        setVendors(prev => [...prev, { ...vendor, id: generateId() }]);
    }, []);
    const updateVendor = useCallback((id: string, vendor: Partial<Vendor>) => {
        setVendors(prev => prev.map(v => v.id === id ? { ...v, ...vendor } : v));
    }, []);
    const deleteVendor = useCallback((id: string) => {
        setVendors(prev => prev.filter(v => v.id !== id));
    }, []);

    // Customers
    const addCustomer = useCallback((customer: Omit<Customer, 'id'>) => {
        setCustomers(prev => [...prev, { ...customer, id: generateId() }]);
    }, []);
    const updateCustomer = useCallback((id: string, customer: Partial<Customer>) => {
        setCustomers(prev => prev.map(c => c.id === id ? { ...c, ...customer } : c));
    }, []);
    const deleteCustomer = useCallback((id: string) => {
        setCustomers(prev => prev.filter(c => c.id !== id));
    }, []);

    // Invoices
    const addInvoice = useCallback((invoice: Omit<Invoice, 'id'>) => {
        setInvoices(prev => [...prev, { ...invoice, id: generateId() }]);
    }, []);
    const updateInvoice = useCallback((id: string, invoice: Partial<Invoice>) => {
        setInvoices(prev => prev.map(i => i.id === id ? { ...i, ...invoice } : i));
    }, []);
    const deleteInvoice = useCallback((id: string) => {
        setInvoices(prev => prev.filter(i => i.id !== id));
    }, []);

    // Payments
    const addPayment = useCallback((payment: Omit<Payment, 'id'>) => {
        setPayments(prev => [...prev, { ...payment, id: generateId() }]);
    }, []);
    const updatePayment = useCallback((id: string, payment: Partial<Payment>) => {
        setPayments(prev => prev.map(p => p.id === id ? { ...p, ...payment } : p));
    }, []);

    // Budgets
    const addBudget = useCallback((budget: Omit<Budget, 'id'>) => {
        setBudgets(prev => [...prev, { ...budget, id: generateId() }]);
    }, []);
    const updateBudget = useCallback((id: string, budget: Partial<Budget>) => {
        setBudgets(prev => prev.map(b => b.id === id ? { ...b, ...budget } : b));
    }, []);
    const deleteBudget = useCallback((id: string) => {
        setBudgets(prev => prev.filter(b => b.id !== id));
    }, []);

    // Expenses - with API integration
    const addExpense = useCallback(async (expense: Omit<Expense, 'id'>) => {
        const newExpense = { ...expense, id: generateId() };
        setExpenses(prev => [...prev, newExpense]);

        if (useApiData) {
            try {
                const response = await financeApi.createExpense({
                    employee_id: expense.employeeId,
                    employee_name: expense.employeeName,
                    date: expense.date,
                    category: expense.category,
                    description: expense.description,
                    amount: expense.amount,
                    status: expense.status,
                    receipt: expense.receipt,
                    receipt_url: expense.receiptUrl,
                } as any);
                if (response.data) {
                    // Update with server-generated ID
                    setExpenses(prev => prev.map(e =>
                        e.id === newExpense.id ? {
                            ...e,
                            id: response.data!.id,
                            employeeId: response.data!.employee_id,
                            employeeName: response.data!.employee_name,
                        } : e
                    ));
                }
            } catch (error) {
                console.error('Failed to create expense via API:', error);
                // Revert optimistic update on failure
                await refreshFromApi();
            }
        }
    }, [useApiData, refreshFromApi]);

    const updateExpense = useCallback(async (id: string, expense: Partial<Expense>) => {
        // Optimistic update
        setExpenses(prev => prev.map(e => e.id === id ? { ...e, ...expense } : e));

        if (useApiData) {
            try {
                if (expense.status === 'Approved' || expense.status === 'Rejected') {
                    await financeApi.updateExpenseStatus(
                        id,
                        expense.status as 'Approved' | 'Rejected',
                        expense.approvedBy || '',
                        expense.rejectionReason,
                        expense.rejectionComment,
                        expense.notes
                    );
                } else {
                    // Generic update (edit details)
                    const payload = { ...expense };
                    if (expense.receiptUrl) {
                        (payload as any).receipt_url = expense.receiptUrl;
                    }
                    await financeApi.updateExpense(id, payload);
                }
                // Refresh to get latest data
                await refreshFromApi();
            } catch (error) {
                console.error('Failed to update expense via API:', error);
                // Revert optimistic update on failure - reload from API
                await refreshFromApi();
            }
        }
    }, [useApiData, refreshFromApi]);

    const deleteExpense = useCallback((id: string) => {
        setExpenses(prev => prev.filter(e => e.id !== id));
    }, []);

    // Payroll
    const addPayrollRecord = useCallback((record: Omit<PayrollRecord, 'id'>) => {
        setPayrollRecords(prev => [...prev, { ...record, id: generateId() }]);
    }, []);
    const updatePayrollRecord = useCallback((id: string, record: Partial<PayrollRecord>) => {
        setPayrollRecords(prev => prev.map(r => r.id === id ? { ...r, ...record } : r));
    }, []);
    const deletePayrollRecord = useCallback((id: string) => {
        setPayrollRecords(prev => prev.filter(r => r.id !== id));
    }, []);

    // Taxes
    const addTaxRecord = useCallback(async (record: Omit<TaxRecord, 'id'>) => {
        // Optimistic update
        const tempId = generateId();
        setTaxRecords(prev => [...prev, { ...record, id: tempId }]);

        if (useApiData) {
            try {
                const response = await financeApi.createTaxRecord({
                    type: record.type,
                    period: record.period,
                    amount: record.amount,
                    due_date: record.dueDate,
                    status: record.status,
                    payment_reference: record.paymentReference
                } as any);
                if (response.data) {
                    setTaxRecords(prev => prev.map(t =>
                        t.id === tempId ? {
                            ...response.data!,
                            dueDate: (response.data! as any).due_date || (response.data! as any).dueDate,
                            paymentReference: (response.data! as any).payment_reference || (response.data! as any).paymentReference
                        } : t
                    ));
                }
            } catch (error) {
                console.error('Failed to create tax record via API:', error);
                // Revert optimistic update
                setTaxRecords(prev => prev.filter(t => t.id !== tempId));
            }
        }
    }, [useApiData]);
    const updateTaxRecord = useCallback((id: string, record: Partial<TaxRecord>) => {
        setTaxRecords(prev => prev.map(t => t.id === id ? { ...t, ...record } : t));
    }, []);
    const deleteTaxRecord = useCallback((id: string) => {
        setTaxRecords(prev => prev.filter(t => t.id !== id));
    }, []);

    // Dashboard Stats
    const getDashboardStats = useCallback(() => {
        const revenueAccounts = glAccounts.filter(a => a.type === 'Revenue');
        const expenseAccounts = glAccounts.filter(a => a.type === 'Expense');
        const totalRevenue = revenueAccounts.reduce((sum, a) => sum + a.balance, 0);
        const totalExpenses = expenseAccounts.reduce((sum, a) => sum + a.balance, 0);

        const arAccount = glAccounts.find(a => a.code === '1100');
        const apAccount = glAccounts.find(a => a.code === '2000');
        const cashAccount = glAccounts.find(a => a.code === '1000');

        return {
            totalRevenue,
            totalExpenses,
            netIncome: totalRevenue - totalExpenses,
            accountsReceivable: arAccount?.balance || 0,
            accountsPayable: apAccount?.balance || 0,
            cashBalance: cashAccount?.balance || 0,
        };
    }, [glAccounts]);

    return (
        <FinanceContext.Provider value={{
            glAccounts, addGLAccount, updateGLAccount, deleteGLAccount,
            journalEntries, addJournalEntry, updateJournalEntry, deleteJournalEntry,
            vendors, addVendor, updateVendor, deleteVendor,
            customers, addCustomer, updateCustomer, deleteCustomer,
            invoices, addInvoice, updateInvoice, deleteInvoice,
            payments, addPayment, updatePayment,
            budgets, addBudget, updateBudget, deleteBudget,
            expenses, addExpense, updateExpense, deleteExpense,
            payrollRecords, addPayrollRecord, updatePayrollRecord, deletePayrollRecord,
            taxRecords, addTaxRecord, updateTaxRecord, deleteTaxRecord,
            getDashboardStats,
            useApiData,
            setUseApiData,
            refreshFromApi,
            isLoading,
        }}>
            {children}
        </FinanceContext.Provider>
    );
}

export function useFinance() {
    const context = useContext(FinanceContext);
    if (context === undefined) {
        throw new Error('useFinance must be used within a FinanceProvider');
    }
    return context;
}
