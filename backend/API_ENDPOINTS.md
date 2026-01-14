# API Endpoints Documentation

This document outlines the API endpoints required for the Karyam.ai backend, based on the frontend features and data models.

## 1. Authentication & Users

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| **POST** | `/auth/login` | Authenticate user and return token |
| **POST** | `/auth/logout` | Invalidate current session/token |
| **GET** | `/auth/me` | Get current logged-in user details |
| **POST** | `/auth/refresh` | Refresh access token |
| **POST** | `/auth/password-reset` | Request password reset |

## 2. HR & Employees

### Employee Management
| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| **GET** | `/employees` | List all employees (filterable by dept, role) |
| **POST** | `/employees` | Create a new employee profile |
| **GET** | `/employees/{id}` | Get detailed profile of a specific employee |
| **PUT** | `/employees/{id}` | Update employee details |
| **DELETE** | `/employees/{id}` | Terminate/Archive employee |
| **Get** | `/employees/{id}/stats` | Get employee specific stats (attendance, performance) |

### Performance Reviews
| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| **GET** | `/hr/reviews` | List performance reviews |
| **POST** | `/hr/reviews` | Create a new performance review |
| **GET** | `/hr/reviews/{id}` | Get review details |
| **PUT** | `/hr/reviews/{id}` | Update a review |

### Recruitment & Onboarding
| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| **GET** | `/hr/candidates` | List recruitment candidates |
| **POST** | `/hr/candidates` | Add a new candidate |
| **PUT** | `/hr/candidates/{id}` | Update candidate status/details |
| **GET** | `/hr/onboarding` | Get onboarding checklists/status |
| **PUT** | `/hr/onboarding/tasks/{id}` | Update onboarding task status |

## 3. Finance Module

### General Ledger (GL)
| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| **GET** | `/finance/gl/accounts` | List Chart of Accounts (Assets, Liabilities, etc.) |
| **POST** | `/finance/gl/accounts` | Create a new GL account |
| **PUT** | `/finance/gl/accounts/{id}` | Update GL account details |
| **DELETE** | `/finance/gl/accounts/{id}` | Delete/Archive a GL account |
| **GET** | `/finance/gl/journal-entries` | List all journal entries |
| **POST** | `/finance/gl/journal-entries` | Post a new journal entry |
| **PUT** | `/finance/gl/journal-entries/{id}` | Update a journal entry (if not locked) |

### Accounts Payable (AP) & Vendors
| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| **GET** | `/finance/vendors` | List all vendors |
| **POST** | `/finance/vendors` | Add a new vendor |
| **PUT** | `/finance/vendors/{id}` | Update vendor details |
| **GET** | `/finance/invoices/payable` | List accounts payable invoices |
| **POST** | `/finance/invoices` | Create a new invoice (Payable/Receivable) |
| **POST** | `/finance/payments` | Record a payment to a vendor |

### Accounts Receivable (AR) & Customers
| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| **GET** | `/finance/customers` | List all customers |
| **POST** | `/finance/customers` | Add a new customer |
| **GET** | `/finance/invoices/receivable` | List accounts receivable invoices |

### Budgeting
| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| **GET** | `/finance/budgets` | List budgets |
| **POST** | `/finance/budgets` | Create a new budget |
| **PUT** | `/finance/budgets/{id}` | Update budget details/allocation |

### Expenses
| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| **GET** | `/finance/expenses` | List employee expenses (filterable by status) |
| **POST** | `/finance/expenses` | Submit a new expense claim |
| **PUT** | `/finance/expenses/{id}/status` | Approve/Reject expense claim |

### Payroll
| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| **GET** | `/finance/payroll` | List payroll records |
| **POST** | `/finance/payroll/run` | Generate/Run payroll for a period |
| **PUT** | `/finance/payroll/{id}` | Update specific payroll record |

### Taxes
| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| **GET** | `/finance/taxes` | List tax records |
| **POST** | `/finance/taxes` | Record tax payment/filing |

## 4. Workstream (Project Management)

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| **GET** | `/workstream/projects` | List all projects |
| **POST** | `/workstream/projects` | Create a new project |
| **GET** | `/workstream/tasks` | List tasks (filterable by project, user) |
| **POST** | `/workstream/tasks` | Create a new task/issue |
| **PUT** | `/workstream/tasks/{id}` | Update task (status, assignee, etc.) |
| **DELETE** | `/workstream/tasks/{id}` | Delete a task |
| **POST** | `/workstream/sprints` | Create/Start a new sprint |

## 5. Corporate & Team

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| **GET** | `/calendar/events` | List company/team events |
| **POST** | `/calendar/events` | Add a new calendar event |
| **GET** | `/team/directory` | Public team directory (simplified view) |
