/**
 * API Configuration and Base Setup
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';

export interface ApiResponse<T> {
    data?: T;
    error?: string;
}

interface RequestOptions {
    method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
    body?: unknown;
    headers?: Record<string, string>;
}

/**
 * Get the auth token from localStorage
 */
export function getAuthToken(): string | null {
    if (typeof window !== 'undefined') {
        return localStorage.getItem('karyam_auth_token');
    }
    return null;
}

/**
 * Set the auth token in localStorage
 */
export function setAuthToken(token: string): void {
    if (typeof window !== 'undefined') {
        localStorage.setItem('karyam_auth_token', token);
    }
}

/**
 * Remove the auth token from localStorage
 */
export function removeAuthToken(): void {
    if (typeof window !== 'undefined') {
        localStorage.removeItem('karyam_auth_token');
        localStorage.removeItem('karyam_accounts_user');
        localStorage.removeItem('karyam_demo_role');
    }
}

/**
 * Base API request function
 */
export async function apiRequest<T>(
    endpoint: string,
    options: RequestOptions = {}
): Promise<ApiResponse<T>> {
    const { method = 'GET', body, headers = {} } = options;

    const token = getAuthToken();

    const requestHeaders: Record<string, string> = {
        ...headers,
    };

    if (!(body instanceof FormData)) {
        requestHeaders['Content-Type'] = 'application/json';
    }

    if (token) {
        requestHeaders['Authorization'] = `Bearer ${token}`;
    }

    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            method,
            headers: requestHeaders,
            body: body instanceof FormData ? body : (body ? JSON.stringify(body) : undefined),
        });

        // Handle unauthorized responses (TOKEN INVALID/EXPIRED)
        if (response.status === 401) {
            // Special handling for initial auth check - don't log error or redirect
            if (endpoint.includes('/auth/me') || endpoint.includes('/auth/status')) {
                removeAuthToken();
                return { error: 'Not authenticated' };
            }

            console.error(`API Error ${response.status}: request to ${endpoint} failed.`);
            removeAuthToken();

            if (typeof window !== 'undefined' && !window.location.pathname.includes('/login')) {
                window.location.href = '/login';
                return { error: 'Session expired. Please login again.' };
            }
        }

        // Handle no content responses
        if (response.status === 204) {
            return { data: undefined };
        }

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            return { error: errorData.detail || 'Something went wrong' };
        }

        const data = await response.json();
        return { data };
    } catch (error) {
        console.error('API request failed:', error);
        return { error: 'Network error occurred' };
    }
}


// ============== AUTH API ==============

export interface LoginResponse {
    access_token: string;
    token_type: string;
    user: User;
}

export interface User {
    id: string;
    email: string;
    name: string;
    role: 'manager' | 'employee' | 'admin';
    department: string;
    position?: string;
    avatar?: string;
}

export const authApi = {
    login: async (password: string): Promise<ApiResponse<LoginResponse>> => {
        return apiRequest<LoginResponse>('/auth/login', {
            method: 'POST',
            body: { password },
        });
    },

    logout: async (): Promise<ApiResponse<void>> => {
        const response = await apiRequest<void>('/auth/logout', { method: 'POST' });
        removeAuthToken();
        return response;
    },

    getMe: async (): Promise<ApiResponse<User>> => {
        return apiRequest<User>('/auth/me');
    },

    refreshToken: async (): Promise<ApiResponse<LoginResponse>> => {
        return apiRequest<LoginResponse>('/auth/refresh', { method: 'POST' });
    },

    requestPasswordReset: async (email: string): Promise<ApiResponse<{ message: string }>> => {
        return apiRequest('/auth/password-reset', {
            method: 'POST',
            body: { email },
        });
    },

    updateMe: async (data: Partial<User>): Promise<ApiResponse<User>> => {
        return apiRequest<User>('/auth/me', {
            method: 'PUT',
            body: data,
        });
    },
};

export const uploadApi = {
    avatar: async (file: File): Promise<ApiResponse<{ url: string }>> => {
        const formData = new FormData();
        formData.append('file', file);
        return apiRequest<{ url: string }>('/upload/avatar', {
            method: 'POST',
            body: formData,
        });
    },
};


// ============== EMPLOYEE API ==============

export interface Employee {
    id: string;
    name: string;
    email: string;
    role: string;
    department: string;
    position?: string;
    avatar?: string;
    phone?: string;
    location?: string;
    status: 'available' | 'busy' | 'on-leave';
    workload_level: 'low' | 'medium' | 'high' | 'overload';
    workload_percentage: number;
    active_tasks: number;
    logged_hours: number;
    attendance_percentage: number;
    // Interviewer capability fields
    skills?: string;
    interview_level?: string;
    is_interviewer?: boolean;
}

export interface EmployeeStats {
    attendance_percentage: number;
    performance_score: number;
    tasks_completed: number;
    tasks_in_progress: number;
    logged_hours: number;
}

export const employeeApi = {
    list: async (filters?: { department?: string; role?: string; status?: string }): Promise<ApiResponse<Employee[]>> => {
        const params = new URLSearchParams();
        if (filters?.department) params.append('department', filters.department);
        if (filters?.role) params.append('role', filters.role);
        if (filters?.status) params.append('status', filters.status);
        const query = params.toString() ? `?${params.toString()}` : '';
        return apiRequest<Employee[]>(`/employees${query}`);
    },

    get: async (id: string): Promise<ApiResponse<Employee>> => {
        return apiRequest<Employee>(`/employees/${id}`);
    },

    create: async (employee: Omit<Employee, 'id'>): Promise<ApiResponse<Employee>> => {
        return apiRequest<Employee>('/employees', {
            method: 'POST',
            body: employee,
        });
    },

    update: async (id: string, employee: Partial<Employee>): Promise<ApiResponse<Employee>> => {
        return apiRequest<Employee>(`/employees/${id}`, {
            method: 'PUT',
            body: employee,
        });
    },

    delete: async (id: string): Promise<ApiResponse<void>> => {
        return apiRequest<void>(`/employees/${id}`, { method: 'DELETE' });
    },

    getStats: async (id: string): Promise<ApiResponse<EmployeeStats>> => {
        return apiRequest<EmployeeStats>(`/employees/${id}/stats`);
    },
};


// ============== HR API ==============

export interface PerformanceReview {
    id: string;
    employee_id: string;
    employee_name: string;
    reviewer_id: string;
    reviewer_name: string;
    period: string;
    rating: number;
    goals_met: number;
    goals_total: number;
    strengths: string[];
    improvements: string[];
    comments?: string;
    status: 'draft' | 'submitted' | 'acknowledged';
    created_at: string;
    updated_at: string;
}

export interface Candidate {
    id: string;
    name: string;
    email: string;
    phone?: string;
    position: string;
    department: string;
    status: 'applied' | 'screening' | 'interview' | 'offer' | 'hired' | 'rejected';
    resume_url?: string;
    notes?: string;
    rating?: number;
    applied_at: string;
    // Interview matching fields
    skills?: string;
    interview_stage?: string;
}

export interface OnboardingChecklist {
    id: string;
    employee_id: string;
    employee_name: string;
    start_date: string;
    tasks: OnboardingTask[];
    progress: number;
}

export interface OnboardingTask {
    id: string;
    title: string;
    description?: string;
    assignee: string;
    due_date: string;
    status: 'pending' | 'in-progress' | 'completed';
}

export interface JobPosting {
    id: string;
    title: string;
    department: string;
    location: string;
    type: 'Full-time' | 'Part-time' | 'Contract' | 'Internship' | 'Freelance';
    description: string;
    requirements?: string;
    salary_range?: string;
    posting_platforms?: string[];
    status: 'Open' | 'Closed' | 'Draft';
    posted_date: string;
}

export const hrApi = {
    // Performance Reviews
    listReviews: async (filters?: { employee_id?: string; status?: string }): Promise<ApiResponse<PerformanceReview[]>> => {
        const params = new URLSearchParams();
        if (filters?.employee_id) params.append('employee_id', filters.employee_id);
        if (filters?.status) params.append('status', filters.status);
        const query = params.toString() ? `?${params.toString()}` : '';
        return apiRequest<PerformanceReview[]>(`/hr/reviews${query}`);
    },

    getReview: async (id: string): Promise<ApiResponse<PerformanceReview>> => {
        return apiRequest<PerformanceReview>(`/hr/reviews/${id}`);
    },

    createReview: async (review: Omit<PerformanceReview, 'id' | 'created_at' | 'updated_at'>): Promise<ApiResponse<PerformanceReview>> => {
        return apiRequest<PerformanceReview>('/hr/reviews', {
            method: 'POST',
            body: review,
        });
    },

    updateReview: async (id: string, review: Partial<PerformanceReview>): Promise<ApiResponse<PerformanceReview>> => {
        return apiRequest<PerformanceReview>(`/hr/reviews/${id}`, {
            method: 'PUT',
            body: review,
        });
    },

    // Candidates
    listCandidates: async (filters?: { department?: string; status?: string }): Promise<ApiResponse<Candidate[]>> => {
        const params = new URLSearchParams();
        if (filters?.department) params.append('department', filters.department);
        if (filters?.status) params.append('status', filters.status);
        const query = params.toString() ? `?${params.toString()}` : '';
        return apiRequest<Candidate[]>(`/hr/candidates${query}`);
    },

    createCandidate: async (candidate: Omit<Candidate, 'id' | 'applied_at'>): Promise<ApiResponse<Candidate>> => {
        return apiRequest<Candidate>('/hr/candidates', {
            method: 'POST',
            body: candidate,
        });
    },

    updateCandidate: async (id: string, candidate: Partial<Candidate>): Promise<ApiResponse<Candidate>> => {
        return apiRequest<Candidate>(`/hr/candidates/${id}`, {
            method: 'PUT',
            body: candidate,
        });
    },

    // Onboarding
    getOnboardingChecklists: async (): Promise<ApiResponse<OnboardingChecklist[]>> => {
        return apiRequest<OnboardingChecklist[]>('/hr/onboarding');
    },

    updateOnboardingTask: async (taskId: string, status: OnboardingTask['status']): Promise<ApiResponse<{ message: string; task: OnboardingTask }>> => {
        return apiRequest(`/hr/onboarding/tasks/${taskId}`, {
            method: 'PUT',
            body: { status },
        });
    },

    createOnboardingChecklist: async (data: { employee_id: string; start_date: string }): Promise<ApiResponse<OnboardingChecklist>> => {
        return apiRequest<OnboardingChecklist>('/hr/onboarding', {
            method: 'POST',
            body: data,
        });
    },

    deleteOnboardingChecklist: async (id: string): Promise<ApiResponse<void>> => {
        return apiRequest<void>(`/hr/onboarding/${id}`, {
            method: 'DELETE',
        });
    },

    // Job Postings
    listJobs: async (filters?: { department?: string; status?: string }): Promise<ApiResponse<JobPosting[]>> => {
        const params = new URLSearchParams();
        if (filters?.department) params.append('department', filters.department);
        if (filters?.status) params.append('status', filters.status);
        const query = params.toString() ? `?${params.toString()}` : '';
        return apiRequest<JobPosting[]>(`/hr/jobs${query}`);
    },

    createJob: async (job: Omit<JobPosting, 'id' | 'posted_date' | 'created_at' | 'updated_at'>): Promise<ApiResponse<JobPosting>> => {
        return apiRequest<JobPosting>('/hr/jobs', {
            method: 'POST',
            body: job,
        });
    },

    updateJob: async (id: string, job: Partial<JobPosting>): Promise<ApiResponse<JobPosting>> => {
        return apiRequest<JobPosting>(`/hr/jobs/${id}`, {
            method: 'PUT',
            body: job,
        });
    },

    deleteJob: async (id: string): Promise<ApiResponse<void>> => {
        return apiRequest<void>(`/hr/jobs/${id}`, { method: 'DELETE' });
    },
};


// ============== FINANCE API ==============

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
    debit_account: string;
    credit_account: string;
    amount: number;
    reference: string;
    status: 'Draft' | 'Posted' | 'Reversed';
    created_by: string;
}

export interface Vendor {
    id: string;
    code: string;
    name: string;
    email: string;
    phone?: string;
    address?: string;
    payment_terms: string;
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
    credit_limit: number;
    balance: number;
    status: 'Active' | 'Inactive';
}

export interface InvoiceItem {
    description: string;
    quantity: number;
    unit_price: number;
    total: number;
}

export interface Invoice {
    id: string;
    invoice_number: string;
    type: 'Payable' | 'Receivable';
    vendor_or_customer_id: string;
    vendor_or_customer_name: string;
    date: string;
    due_date: string;
    amount: number;
    paid_amount: number;
    status: 'Draft' | 'Pending' | 'Paid' | 'Overdue' | 'Cancelled';
    items: InvoiceItem[];
}

export interface Payment {
    id: string;
    date: string;
    vendor_id: string;
    vendor_name: string;
    invoice_id?: string;
    invoice_number?: string;
    amount: number;
    method: 'Bank Transfer' | 'Check' | 'ACH' | 'Wire';
    reference: string;
    status: 'Pending' | 'Completed' | 'Failed';
}

export interface Budget {
    id: string;
    name: string;
    fiscal_year: string;
    department: string;
    total_budget: number;
    allocated: number;
    spent: number;
    status: 'Draft' | 'Approved' | 'Active' | 'Closed';
    line_items: BudgetLineItem[];
}

export interface BudgetLineItem {
    id: string;
    category: string;
    budgeted: number;
    actual: number;
}

export interface Expense {
    id: string;
    employee_id: string;
    employee_name: string;
    date: string;
    category: string;
    description: string;
    amount: number;
    receipt?: string;
    status: 'Draft' | 'Submitted' | 'Approved' | 'Rejected' | 'Reimbursed';
    approved_by?: string;
    approval_date?: string;
    notes?: string;
}

export interface PayrollRecord {
    id: string;
    employee_id: string;
    employee_name: string;
    period: string;
    basic_salary: number;
    allowances: number;
    deductions: number;
    tax_withheld: number;
    net_pay: number;
    status: 'Draft' | 'Pending' | 'Paid';
    payment_date?: string;
}

export interface TaxRecord {
    id: string;
    type: 'VAT' | 'Corporate' | 'Payroll' | 'GST';
    period: string;
    amount: number;
    due_date: string;
    status: 'Upcoming' | 'Paid' | 'Overdue';
    payment_reference?: string;
}

export interface FinanceDashboardStats {
    total_revenue: number;
    total_expenses: number;
    net_income: number;
    accounts_receivable: number;
    accounts_payable: number;
    cash_balance: number;
}

export const financeApi = {
    // Dashboard
    getDashboardStats: async (): Promise<ApiResponse<FinanceDashboardStats>> => {
        return apiRequest<FinanceDashboardStats>('/finance/dashboard-stats');
    },

    // GL Accounts
    listGLAccounts: async (filters?: { type?: string; status?: string }): Promise<ApiResponse<GLAccount[]>> => {
        const params = new URLSearchParams();
        if (filters?.type) params.append('type', filters.type);
        if (filters?.status) params.append('status', filters.status);
        const query = params.toString() ? `?${params.toString()}` : '';
        return apiRequest<GLAccount[]>(`/finance/gl/accounts${query}`);
    },

    createGLAccount: async (account: Omit<GLAccount, 'id'>): Promise<ApiResponse<GLAccount>> => {
        return apiRequest<GLAccount>('/finance/gl/accounts', {
            method: 'POST',
            body: account,
        });
    },

    updateGLAccount: async (id: string, account: Partial<GLAccount>): Promise<ApiResponse<GLAccount>> => {
        return apiRequest<GLAccount>(`/finance/gl/accounts/${id}`, {
            method: 'PUT',
            body: account,
        });
    },

    deleteGLAccount: async (id: string): Promise<ApiResponse<void>> => {
        return apiRequest<void>(`/finance/gl/accounts/${id}`, { method: 'DELETE' });
    },

    // Journal Entries
    listJournalEntries: async (status?: string): Promise<ApiResponse<JournalEntry[]>> => {
        const query = status ? `?status=${status}` : '';
        return apiRequest<JournalEntry[]>(`/finance/gl/journal-entries${query}`);
    },

    createJournalEntry: async (entry: Omit<JournalEntry, 'id'>): Promise<ApiResponse<JournalEntry>> => {
        return apiRequest<JournalEntry>('/finance/gl/journal-entries', {
            method: 'POST',
            body: entry,
        });
    },

    updateJournalEntry: async (id: string, entry: Partial<JournalEntry>): Promise<ApiResponse<JournalEntry>> => {
        return apiRequest<JournalEntry>(`/finance/gl/journal-entries/${id}`, {
            method: 'PUT',
            body: entry,
        });
    },

    // Vendors
    listVendors: async (status?: string): Promise<ApiResponse<Vendor[]>> => {
        const query = status ? `?status=${status}` : '';
        return apiRequest<Vendor[]>(`/finance/vendors${query}`);
    },

    createVendor: async (vendor: Omit<Vendor, 'id'>): Promise<ApiResponse<Vendor>> => {
        return apiRequest<Vendor>('/finance/vendors', {
            method: 'POST',
            body: vendor,
        });
    },

    updateVendor: async (id: string, vendor: Partial<Vendor>): Promise<ApiResponse<Vendor>> => {
        return apiRequest<Vendor>(`/finance/vendors/${id}`, {
            method: 'PUT',
            body: vendor,
        });
    },

    // Customers
    listCustomers: async (status?: string): Promise<ApiResponse<Customer[]>> => {
        const query = status ? `?status=${status}` : '';
        return apiRequest<Customer[]>(`/finance/customers${query}`);
    },

    createCustomer: async (customer: Omit<Customer, 'id'>): Promise<ApiResponse<Customer>> => {
        return apiRequest<Customer>('/finance/customers', {
            method: 'POST',
            body: customer,
        });
    },

    // Invoices
    listPayableInvoices: async (status?: string): Promise<ApiResponse<Invoice[]>> => {
        const query = status ? `?status=${status}` : '';
        return apiRequest<Invoice[]>(`/finance/invoices/payable${query}`);
    },

    listReceivableInvoices: async (status?: string): Promise<ApiResponse<Invoice[]>> => {
        const query = status ? `?status=${status}` : '';
        return apiRequest<Invoice[]>(`/finance/invoices/receivable${query}`);
    },

    createInvoice: async (invoice: Omit<Invoice, 'id'>): Promise<ApiResponse<Invoice>> => {
        return apiRequest<Invoice>('/finance/invoices', {
            method: 'POST',
            body: invoice,
        });
    },

    // Payments
    listPayments: async (): Promise<ApiResponse<Payment[]>> => {
        return apiRequest<Payment[]>('/finance/payments');
    },

    recordPayment: async (payment: Omit<Payment, 'id'>): Promise<ApiResponse<Payment>> => {
        return apiRequest<Payment>('/finance/payments', {
            method: 'POST',
            body: payment,
        });
    },

    // Budgets
    listBudgets: async (filters?: { department?: string; status?: string }): Promise<ApiResponse<Budget[]>> => {
        const params = new URLSearchParams();
        if (filters?.department) params.append('department', filters.department);
        if (filters?.status) params.append('status', filters.status);
        const query = params.toString() ? `?${params.toString()}` : '';
        return apiRequest<Budget[]>(`/finance/budgets${query}`);
    },

    createBudget: async (budget: Omit<Budget, 'id'>): Promise<ApiResponse<Budget>> => {
        return apiRequest<Budget>('/finance/budgets', {
            method: 'POST',
            body: budget,
        });
    },

    updateBudget: async (id: string, budget: Partial<Budget>): Promise<ApiResponse<Budget>> => {
        return apiRequest<Budget>(`/finance/budgets/${id}`, {
            method: 'PUT',
            body: budget,
        });
    },

    // Expenses
    listExpenses: async (filters?: { status?: string; employee_id?: string }): Promise<ApiResponse<Expense[]>> => {
        const params = new URLSearchParams();
        if (filters?.status) params.append('status', filters.status);
        if (filters?.employee_id) params.append('employee_id', filters.employee_id);
        const query = params.toString() ? `?${params.toString()}` : '';
        return apiRequest<Expense[]>(`/finance/expenses${query}`);
    },

    createExpense: async (expense: Omit<Expense, 'id'>): Promise<ApiResponse<Expense>> => {
        return apiRequest<Expense>('/finance/expenses', {
            method: 'POST',
            body: expense,
        });
    },

    updateExpense: async (id: string, expense: Partial<Expense>): Promise<ApiResponse<Expense>> => {
        return apiRequest<Expense>(`/finance/expenses/${id}`, {
            method: 'PUT',
            body: expense,
        });
    },

    updateExpenseStatus: async (
        id: string,
        status: 'Approved' | 'Rejected',
        approvedBy: string,
        rejectionReason?: string,
        rejectionComment?: string,
        notes?: string
    ): Promise<ApiResponse<Expense>> => {
        return apiRequest<Expense>(`/finance/expenses/${id}/status`, {
            method: 'PUT',
            body: {
                status,
                approved_by: approvedBy,
                rejection_reason: rejectionReason,
                rejection_comment: rejectionComment,
                notes
            },
        });
    },


    // Payroll
    listPayroll: async (filters?: { period?: string; status?: string }): Promise<ApiResponse<PayrollRecord[]>> => {
        const params = new URLSearchParams();
        if (filters?.period) params.append('period', filters.period);
        if (filters?.status) params.append('status', filters.status);
        const query = params.toString() ? `?${params.toString()}` : '';
        return apiRequest<PayrollRecord[]>(`/finance/payroll${query}`);
    },

    runPayroll: async (period: string, employeeIds?: string[]): Promise<ApiResponse<{ message: string; records: PayrollRecord[] }>> => {
        return apiRequest('/finance/payroll/run', {
            method: 'POST',
            body: { period, employee_ids: employeeIds },
        });
    },

    updatePayrollRecord: async (id: string, record: Partial<PayrollRecord>): Promise<ApiResponse<PayrollRecord>> => {
        return apiRequest<PayrollRecord>(`/finance/payroll/${id}`, {
            method: 'PUT',
            body: record,
        });
    },

    // Taxes
    listTaxRecords: async (filters?: { type?: string; status?: string }): Promise<ApiResponse<TaxRecord[]>> => {
        const params = new URLSearchParams();
        if (filters?.type) params.append('type', filters.type);
        if (filters?.status) params.append('status', filters.status);
        const query = params.toString() ? `?${params.toString()}` : '';
        return apiRequest<TaxRecord[]>(`/finance/taxes${query}`);
    },

    createTaxRecord: async (record: Omit<TaxRecord, 'id'>): Promise<ApiResponse<TaxRecord>> => {
        return apiRequest<TaxRecord>('/finance/taxes', {
            method: 'POST',
            body: record,
        });
    },
};


// ============== WORKSTREAM API ==============

export interface WorkstreamProject {
    id: string;
    name: string;
    key: string;
    color: string;
    lead: string;
    type: 'software' | 'business';
}

export interface TaskAssignee {
    id: string;
    name: string;
    avatar: string;
}

export interface WorkstreamTask {
    id: string;
    key: string;
    title: string;
    description?: string;
    type: 'story' | 'bug' | 'task' | 'subtask';
    status: 'todo' | 'in-progress' | 'review' | 'done';
    priority: 'highest' | 'high' | 'medium' | 'low' | 'lowest';
    assignee?: TaskAssignee;
    reporter: TaskAssignee;
    project_id: string;
    epic_id?: string;
    sprint_id?: string;
    story_points?: number;
    due_date?: string;
    labels?: string[];
    created_at: string;
    updated_at: string;
    comments?: number;
    attachments?: number;
}

export interface Sprint {
    id: string;
    name: string;
    project_id: string;
    start_date: string;
    end_date: string;
    status: 'active' | 'future' | 'completed';
    goal?: string;
}

export interface Epic {
    id: string;
    name: string;
    color: string;
    project_id: string;
}

export interface SprintProgress {
    total: number;
    completed: number;
    percentage: number;
    by_status: Record<string, number>;
}

export interface TeamVelocity {
    sprint_name: string;
    completed_points: number;
    status: string;
}

export const workstreamApi = {
    // Projects
    listProjects: async (): Promise<ApiResponse<WorkstreamProject[]>> => {
        return apiRequest<WorkstreamProject[]>('/workstream/projects');
    },

    createProject: async (project: Omit<WorkstreamProject, 'id'>): Promise<ApiResponse<WorkstreamProject>> => {
        return apiRequest<WorkstreamProject>('/workstream/projects', {
            method: 'POST',
            body: project,
        });
    },

    // Tasks
    listTasks: async (filters?: { project_id?: string; sprint_id?: string; assignee_id?: string; status?: string }): Promise<ApiResponse<WorkstreamTask[]>> => {
        const params = new URLSearchParams();
        if (filters?.project_id) params.append('project_id', filters.project_id);
        if (filters?.sprint_id) params.append('sprint_id', filters.sprint_id);
        if (filters?.assignee_id) params.append('assignee_id', filters.assignee_id);
        if (filters?.status) params.append('status', filters.status);
        const query = params.toString() ? `?${params.toString()}` : '';
        return apiRequest<WorkstreamTask[]>(`/workstream/tasks${query}`);
    },

    getTask: async (id: string): Promise<ApiResponse<WorkstreamTask>> => {
        return apiRequest<WorkstreamTask>(`/workstream/tasks/${id}`);
    },

    createTask: async (task: Omit<WorkstreamTask, 'id' | 'key' | 'created_at' | 'updated_at' | 'comments' | 'attachments'>): Promise<ApiResponse<WorkstreamTask>> => {
        return apiRequest<WorkstreamTask>('/workstream/tasks', {
            method: 'POST',
            body: task,
        });
    },

    updateTask: async (id: string, task: Partial<WorkstreamTask>): Promise<ApiResponse<WorkstreamTask>> => {
        return apiRequest<WorkstreamTask>(`/workstream/tasks/${id}`, {
            method: 'PUT',
            body: task,
        });
    },

    deleteTask: async (id: string): Promise<ApiResponse<void>> => {
        return apiRequest<void>(`/workstream/tasks/${id}`, { method: 'DELETE' });
    },

    // Sprints
    listSprints: async (filters?: { project_id?: string; status?: string }): Promise<ApiResponse<Sprint[]>> => {
        const params = new URLSearchParams();
        if (filters?.project_id) params.append('project_id', filters.project_id);
        if (filters?.status) params.append('status', filters.status);
        const query = params.toString() ? `?${params.toString()}` : '';
        return apiRequest<Sprint[]>(`/workstream/sprints${query}`);
    },

    createSprint: async (sprint: Omit<Sprint, 'id'>): Promise<ApiResponse<Sprint>> => {
        return apiRequest<Sprint>('/workstream/sprints', {
            method: 'POST',
            body: sprint,
        });
    },

    // Epics
    listEpics: async (projectId?: string): Promise<ApiResponse<Epic[]>> => {
        const query = projectId ? `?project_id=${projectId}` : '';
        return apiRequest<Epic[]>(`/workstream/epics${query}`);
    },

    // Reports
    getSprintProgress: async (sprintId: string): Promise<ApiResponse<SprintProgress>> => {
        return apiRequest<SprintProgress>(`/workstream/reports/sprint-progress?sprint_id=${sprintId}`);
    },

    getTeamVelocity: async (projectId: string): Promise<ApiResponse<TeamVelocity[]>> => {
        return apiRequest<TeamVelocity[]>(`/workstream/reports/team-velocity?project_id=${projectId}`);
    },
};


// ============== CALENDAR API ==============

export interface CalendarEvent {
    id: string;
    title: string;
    description?: string;
    date: string;
    start_time?: string;
    end_time?: string;
    type: 'holiday' | 'meeting' | 'deadline' | 'out-of-office';
    attendees?: string[];
}

export interface TeamMember {
    id: string;
    name: string;
    role: string;
    department: string;
    email: string;
    phone?: string;
    location?: string;
    avatar?: string;
    status: 'available' | 'busy' | 'on-leave';
}

export const calendarApi = {
    listEvents: async (type?: string): Promise<ApiResponse<CalendarEvent[]>> => {
        const query = type ? `?type=${type}` : '';
        return apiRequest<CalendarEvent[]>(`/calendar/events${query}`);
    },

    createEvent: async (event: Omit<CalendarEvent, 'id'>): Promise<ApiResponse<CalendarEvent>> => {
        return apiRequest<CalendarEvent>('/calendar/events', {
            method: 'POST',
            body: event,
        });
    },

    getEvent: async (id: string): Promise<ApiResponse<CalendarEvent>> => {
        return apiRequest<CalendarEvent>(`/calendar/events/${id}`);
    },

    deleteEvent: async (id: string): Promise<ApiResponse<void>> => {
        return apiRequest<void>(`/calendar/events/${id}`, { method: 'DELETE' });
    },
};

export const teamApi = {
    getDirectory: async (department?: string): Promise<ApiResponse<TeamMember[]>> => {
        const query = department ? `?department=${department}` : '';
        return apiRequest<TeamMember[]>(`/team/directory${query}`);
    },
};


// ============== NOTIFICATION API ==============

export interface Notification {
    id: string;
    user_id: string;
    title: string;
    message: string;
    type: 'info' | 'success' | 'warning' | 'error' | 'expense_approved' | 'expense_rejected';
    reference_type?: string;
    reference_id?: string;
    is_read: boolean;
    created_at: string;
}

export const notificationApi = {
    list: async (unreadOnly: boolean = false): Promise<ApiResponse<Notification[]>> => {
        const query = unreadOnly ? '?unread_only=true' : '';
        return apiRequest<Notification[]>(`/notifications${query}`);
    },

    getUnreadCount: async (): Promise<ApiResponse<{ count: number }>> => {
        return apiRequest<{ count: number }>('/notifications/unread-count');
    },

    markAsRead: async (id: string): Promise<ApiResponse<Notification>> => {
        return apiRequest<Notification>(`/notifications/${id}/read`, { method: 'PUT' });
    },

    markAllAsRead: async (): Promise<ApiResponse<{ message: string }>> => {
        return apiRequest<{ message: string }>('/notifications/mark-all-read', { method: 'PUT' });
    },

    delete: async (id: string): Promise<ApiResponse<void>> => {
        return apiRequest<void>(`/notifications/${id}`, { method: 'DELETE' });
    },
};


// ============== INTERVIEW API ==============

export interface InterviewSlot {
    id: string;
    candidate_id: string;
    interviewer_id?: string;
    start_time: string;
    end_time: string;
    status: 'proposed' | 'scheduled' | 'completed' | 'cancelled';
    meet_link?: string;
    created_at: string;
    updated_at: string;
    candidate_name?: string;
    interviewer_name?: string;
}

export interface InterviewRequest {
    id: string;
    slot_id: string;
    employee_id: string;
    status: 'pending' | 'accepted' | 'rejected' | 'expired';
    created_at: string;
    slot?: InterviewSlot;
    candidate_name?: string;
    candidate_skills?: string;
    candidate_position?: string;
}

export interface MatchedInterviewer {
    id: string;
    name: string;
    email: string;
    department: string;
    skills?: string;
    interview_level?: string;
}

export interface InterviewSlotCreate {
    start_time: string;
    end_time: string;
}

export interface InterviewAcceptResponse {
    message: string;
    slot: InterviewSlot;
    calendar_event_id?: string;
}

export const interviewApi = {
    // HR / Candidate endpoints
    getMatchedInterviewers: async (candidateId: string, level?: string): Promise<ApiResponse<MatchedInterviewer[]>> => {
        const query = level ? `?level=${level}` : '';
        return apiRequest<MatchedInterviewer[]>(`/interviews/candidates/${candidateId}/match-interviewers${query}`);
    },

    submitSlots: async (candidateId: string, slots: InterviewSlotCreate[]): Promise<ApiResponse<InterviewSlot[]>> => {
        return apiRequest<InterviewSlot[]>(`/interviews/candidates/${candidateId}/slots`, {
            method: 'POST',
            body: { slots },
        });
    },

    getCandidateSlots: async (candidateId: string): Promise<ApiResponse<InterviewSlot[]>> => {
        return apiRequest<InterviewSlot[]>(`/interviews/candidates/${candidateId}/slots`);
    },

    // Employee / Interviewer endpoints
    listRequests: async (status?: string): Promise<ApiResponse<InterviewRequest[]>> => {
        const query = status ? `?status=${status}` : '';
        return apiRequest<InterviewRequest[]>(`/interviews/requests${query}`);
    },

    acceptRequest: async (requestId: string): Promise<ApiResponse<InterviewAcceptResponse>> => {
        return apiRequest<InterviewAcceptResponse>(`/interviews/requests/${requestId}/accept`, {
            method: 'POST',
        });
    },

    declineRequest: async (requestId: string): Promise<ApiResponse<{ message: string }>> => {
        return apiRequest<{ message: string }>(`/interviews/requests/${requestId}/decline`, {
            method: 'POST',
        });
    },

    getUpcoming: async (): Promise<ApiResponse<InterviewSlot[]>> => {
        return apiRequest<InterviewSlot[]>('/interviews/upcoming');
    },

    markComplete: async (slotId: string): Promise<ApiResponse<{ message: string }>> => {
        return apiRequest<{ message: string }>(`/interviews/${slotId}/complete`, {
            method: 'PUT',
        });
    },

    cancelInterview: async (slotId: string): Promise<ApiResponse<{ message: string }>> => {
        return apiRequest<{ message: string }>(`/interviews/${slotId}/cancel`, {
            method: 'PUT',
        });
    },
};


// ============== DOCUMENTS API ==============

export interface Document {
    id: string;
    title: string;
    category: string;
    description?: string;
    file_path: string;
    file_url: string;
    file_size: string;
    uploaded_by: string;
    uploaded_at: string;
}

export const documentsApi = {
    list: async (category?: string): Promise<ApiResponse<Document[]>> => {
        const query = category ? `?category=${category}` : '';
        return apiRequest<Document[]>(`/api/documents${query}`);
    },

    upload: async (formData: FormData): Promise<ApiResponse<Document>> => {
        return apiRequest<Document>('/api/documents', {
            method: 'POST',
            body: formData,
        });
    },

    delete: async (id: string): Promise<ApiResponse<void>> => {
        return apiRequest<void>(`/api/documents/${id}`, { method: 'DELETE' });
    },
};


// Export all APIs
export const api = {
    auth: authApi,
    employees: employeeApi,
    hr: hrApi,
    finance: financeApi,
    workstream: workstreamApi,
    calendar: calendarApi,
    team: teamApi,
    notifications: notificationApi,
    interviews: interviewApi,
    documents: documentsApi,
};

export default api;

// ============== LEAVE API ==============

export interface LeaveRequest {
    id: string;
    employee_id: string;
    employee_name: string;
    manager_id?: string;
    start_date: string;
    end_date: string;
    leave_type: string;
    reason?: string;
    status: 'pending' | 'approved' | 'rejected';
    created_at: string;
    updated_at: string;
    approved_by?: string;
    approved_at?: string;
}

export const leaveApi = {
    create: async (data: { start_date: string; end_date: string; leave_type: string; reason: string }): Promise<ApiResponse<LeaveRequest>> => {
        return apiRequest<LeaveRequest>('/leaves', {
            method: 'POST',
            body: data
        });
    },

    getMyLeaves: async (): Promise<ApiResponse<LeaveRequest[]>> => {
        return apiRequest<LeaveRequest[]>('/leaves');
    },

    getTeamLeaves: async (): Promise<ApiResponse<LeaveRequest[]>> => {
        return apiRequest<LeaveRequest[]>('/leaves/team');
    },

    getAllLeavesAdmin: async (): Promise<ApiResponse<LeaveRequest[]>> => {
        return apiRequest<LeaveRequest[]>('/leaves/hr/all');
    },

    approve: async (id: string): Promise<ApiResponse<LeaveRequest>> => {
        return apiRequest<LeaveRequest>(`/leaves/${id}/approve`, {
            method: 'PUT'
        });
    },

    reject: async (id: string): Promise<ApiResponse<LeaveRequest>> => {
        return apiRequest<LeaveRequest>(`/leaves/${id}/reject`, {
            method: 'PUT'
        });
    }
};


// ============== LEARNING API ==============

export interface CourseProgress {
    id: string;
    employee_id: string;
    employee_name: string;
    course_id: string;
    course_title: string;
    course_category: string;
    course_provider: string;
    progress: number;
    status: 'pending' | 'in-progress' | 'completed';
    started_at?: string;
    completed_at?: string;
    declaration_confirmed: boolean;
    declaration_timestamp?: string;
    notes?: string;
}

export interface LearningStats {
    total_courses: number;
    completed_courses: number;
    in_progress_courses: number;
    pending_courses: number;
    overall_progress: number;
}

export const learningApi = {
    // Get all course progress for an employee
    getProgress: async (employeeId: string): Promise<ApiResponse<CourseProgress[]>> => {
        return apiRequest<CourseProgress[]>(`/learning/progress/${employeeId}`);
    },

    // Get progress for a specific course
    getCourseProgress: async (employeeId: string, courseId: string): Promise<ApiResponse<CourseProgress | null>> => {
        return apiRequest<CourseProgress | null>(`/learning/progress/${employeeId}/${courseId}`);
    },

    // Start a course (mark as in-progress)
    startCourse: async (
        employeeId: string,
        employeeName: string,
        courseData: {
            course_id: string;
            course_title: string;
            course_category: string;
            course_provider: string;
        }
    ): Promise<ApiResponse<CourseProgress>> => {
        const params = new URLSearchParams({
            employee_id: employeeId,
            employee_name: employeeName
        });
        return apiRequest<CourseProgress>(`/learning/progress/start?${params.toString()}`, {
            method: 'POST',
            body: courseData
        });
    },

    // Complete a course with self-declaration
    completeCourse: async (
        employeeId: string,
        employeeName: string,
        declaration: {
            course_id: string;
            declaration_confirmed: boolean;
            notes?: string;
        }
    ): Promise<ApiResponse<CourseProgress>> => {
        const params = new URLSearchParams({
            employee_id: employeeId,
            employee_name: employeeName
        });
        return apiRequest<CourseProgress>(`/learning/progress/complete?${params.toString()}`, {
            method: 'POST',
            body: declaration
        });
    },

    // Get learning stats for an employee
    getStats: async (employeeId: string): Promise<ApiResponse<LearningStats>> => {
        return apiRequest<LearningStats>(`/learning/stats/${employeeId}`);
    }
};


// ============== ATTENDANCE API ==============


// ============== ATTENDANCE API ==============

export interface Attendance {
    id: string;
    employee_id: string;
    employee_name: string;
    date: string;
    clock_in: string;
    clock_out?: string;
    // New fields
    break_logs?: string;
    total_break_minutes: number;
    total_hours: number;
    status: string;
    notes?: string;
    clock_in_location?: string;
    clock_in_image?: string;
    clock_out_location?: string;
    is_regularized: boolean;
    regularization_status?: string;
    regularization_reason?: string;
}

export interface AttendanceStatus {
    is_clocked_in: boolean;
    is_on_break: boolean;
    break_start_time?: string;
    record?: Attendance;
}

export interface AttendanceRegularizationRequest {
    id: string;
    attendance_id: string;
    employee_id: string;
    employee_name: string;
    date: string;
    original_clock_in?: string;
    original_clock_out?: string;
    requested_clock_in?: string;
    requested_clock_out?: string;
    reason: string;
    status: 'Pending' | 'Approved' | 'Rejected';
    manager_comments?: string;
}

export const attendanceApi = {
    getStatus: async (): Promise<ApiResponse<AttendanceStatus>> => {
        return apiRequest<AttendanceStatus>('/attendance/status');
    },

    clockIn: async (imageFile?: File, latitude?: number, longitude?: number): Promise<ApiResponse<Attendance>> => {
        const formData = new FormData();
        if (imageFile) formData.append('image', imageFile);
        if (latitude) formData.append('latitude', latitude.toString());
        if (longitude) formData.append('longitude', longitude.toString());

        // Use generic apiRequest but specifically for FormData, we handle body correctly
        // However apiRequest sets JSON content type if not formdata.
        // Let's rely on apiRequest handling FormData detection: "if (!(body instanceof FormData))"
        return apiRequest<Attendance>('/attendance/clock-in', {
            method: 'POST',
            body: formData
        });
    },

    clockOut: async (latitude?: number, longitude?: number): Promise<ApiResponse<Attendance>> => {
        const formData = new FormData();
        if (latitude) formData.append('latitude', latitude.toString());
        if (longitude) formData.append('longitude', longitude.toString());

        return apiRequest<Attendance>('/attendance/clock-out', {
            method: 'POST',
            body: formData
        });
    },

    startBreak: async (): Promise<ApiResponse<Attendance>> => {
        return apiRequest<Attendance>('/attendance/break/start', { method: 'POST' });
    },

    endBreak: async (): Promise<ApiResponse<Attendance>> => {
        return apiRequest<Attendance>('/attendance/break/end', { method: 'POST' });
    },

    getHistory: async (): Promise<ApiResponse<Attendance[]>> => {
        return apiRequest<Attendance[]>('/attendance/history?mode=my');
    },

    getTeamAttendance: async (): Promise<ApiResponse<Attendance[]>> => {
        return apiRequest<Attendance[]>('/attendance/history?mode=team');
    },

    getOrgAttendance: async (date?: string): Promise<ApiResponse<Attendance[]>> => {
        const query = date ? `&date_filter=${date}` : '';
        return apiRequest<Attendance[]>(`/attendance/history?mode=org${query}`);
    },

    // Regularization
    requestRegularization: async (data: Partial<AttendanceRegularizationRequest>): Promise<ApiResponse<AttendanceRegularizationRequest>> => {
        return apiRequest<AttendanceRegularizationRequest>('/attendance/regularize', {
            method: 'POST',
            body: data
        });
    },

    getPendingRegularizations: async (): Promise<ApiResponse<AttendanceRegularizationRequest[]>> => {
        return apiRequest<AttendanceRegularizationRequest[]>('/attendance/regularization/pending');
    },

    actionRegularization: async (id: string, action: 'approve' | 'reject', comments?: string): Promise<ApiResponse<void>> => {
        const query = `action=${action}${comments ? `&comments=${encodeURIComponent(comments)}` : ''}`;
        return apiRequest<void>(`/attendance/regularization/${id}/action?${query}`, {
            method: 'PUT'
        });
    }
};

