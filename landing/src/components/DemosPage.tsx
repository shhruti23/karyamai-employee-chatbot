import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ArrowLeft,
    Search,
    LogIn,
    Users,
    DollarSign,
    Briefcase,
    Clock,
    BookOpen,
    Sparkles,
    MessageSquare,
    Heart,
    Settings,
    Award
} from 'lucide-react';
import { DemoViewer, DemoCard } from './DemoViewer';
import type { Demo } from './DemoViewer';
import './DemosPage.css';

// Demo Data with actual screenshots
export const demosData: Demo[] = [
    // ====== GETTING STARTED ======
    {
        id: 'getting-started-login',
        title: 'Getting Started - Login',
        description: 'Learn how to sign in to Karyam.ai using password or social logins like Google and Microsoft.',
        category: 'getting-started',
        icon: <LogIn size={28} />,
        estimatedTime: '1 min',
        steps: [
            {
                image: '/demos/loginPage.png',
                title: 'Welcome to Karyam Accounts',
                description: 'The login page offers multiple ways to access your dashboard. You can sign in with Google, Microsoft, or use your password. The clean, modern interface guides you through the authentication process securely.',
            }
        ]
    },

    // ====== ACCOUNTS / EMPLOYEE ======
    {
        id: 'accounts-dashboard',
        title: 'Employee Dashboard',
        description: 'Your personalized command center showing pending tasks, hours logged, expenses, and quick actions.',
        category: 'accounts',
        icon: <Users size={28} />,
        estimatedTime: '2 min',
        steps: [
            {
                image: '/demos/AccountsEmployeeDashboard.png',
                title: 'Your Personal Dashboard',
                description: 'Welcome to your employee dashboard! At the top, you\'ll see your personalized greeting with profile photo and department info. The dashboard displays key stats: Total Expensed (this quarter), Pending Expenses awaiting approval, Approved expenses, and Rejected claims.',
            },
            {
                image: '/demos/InterviewDashboard.png',
                title: 'Quick Overview Panel',
                description: 'The dashboard header shows at-a-glance metrics: Pending Requests (0), Hours Logged (32h), and Leave Balance (12 Days). Below you\'ll find Interview Requests section and My Expenses with recent activity showing pending/approved amounts and expense items.',
            }
        ]
    },
    {
        id: 'expense-management',
        title: 'Expense Management',
        description: 'Submit expense claims, track approval status, and view your expense history with detailed breakdowns.',
        category: 'accounts',
        icon: <DollarSign size={28} />,
        estimatedTime: '3 min',
        steps: [
            {
                image: '/demos/ExpenseManagementPage.png',
                title: 'View All Expenses',
                description: 'The Expense Management page shows all your submitted expenses in a clean list. Each expense displays the description (e.g., "Client meeting - flight tickets"), category (Travel, Meals, Office Supplies), date, amount, and current status (Submitted, Approved, or Reimbursed). Use the search bar and status filter to find specific expenses.',
            },
            {
                image: '/demos/NewExpenseManagement.png',
                title: 'Submit New Expense',
                description: 'Click "+ Submit Expense" to open the expense form. Fill in the Date, Category (Travel, Meals, etc.), Description, and Amount. You can also upload a receipt image or PDF for verification. Save as Draft to continue later, or Submit directly for approval.',
            }
        ]
    },
    {
        id: 'payroll-management',
        title: 'Payroll & Salary',
        description: 'View your payroll records, salary breakdown, and download pay slips for each month.',
        category: 'accounts',
        icon: <DollarSign size={28} />,
        estimatedTime: '2 min',
        steps: [
            {
                image: '/demos/PayrollPage.png',
                title: 'Payroll Management',
                description: 'Access your complete payroll history in the Payroll Management section. The table displays Employee name, Period (month/year), Basic Salary, Net Pay (after deductions), and Status (Paid or Pending). Download your pay slip by clicking the download icon in the Actions column.',
            }
        ]
    },
    {
        id: 'budget-management',
        title: 'Budget Management',
        description: 'Track departmental budgets, view spending by category, and monitor budget utilization in real-time.',
        category: 'accounts',
        icon: <DollarSign size={28} />,
        estimatedTime: '3 min',
        steps: [
            {
                image: '/demos/BudgetManagement.png',
                title: 'Budget Overview & Analytics',
                description: 'The Budget Management dashboard shows Total Budget ($850,000) and Total Spent ($210,000) at the top. The left panel lists active budgets like "Q1 2026 Operations" showing utilization percentage. The main view displays a detailed breakdown with charts comparing Budgeted vs Actual spending across categories: Salaries, Equipment, Software, Travel, and Training. Track variance and percentage used for each category.',
            }
        ]
    },

    // ====== TIME & ATTENDANCE ======
    {
        id: 'time-absence',
        title: 'Time & Absence',
        description: 'Manage your PTO balance, sick leave, and submit time-off requests with easy tracking.',
        category: 'general',
        icon: <Clock size={28} />,
        estimatedTime: '3 min',
        steps: [
            {
                image: '/demos/Time&Absence.png',
                title: 'Time & Absence Dashboard',
                description: 'View your leave balances at a glance: PTO Available (124 hrs with +8 hrs this pay period), Sick Leave (40 hrs, resets Jan 1st), and a quick "Request Time Off" action card. The "My Requests" section shows pending and past leave requests with status and dates.',
            },
            {
                image: '/demos/RequestTimeOff.png',
                title: 'Request Time Off',
                description: 'Submit a new leave request by selecting Start Date and End Date, choosing the Type (Paid Time Off, Sick Leave, etc.), and providing a brief Reason. Click "Submit Request" to send for approval, or Cancel to go back.',
            }
        ]
    },
    {
        id: 'attendance-tracking',
        title: 'Attendance Tracking',
        description: 'Clock in/out, track your work hours, and view your complete attendance history.',
        category: 'general',
        icon: <Clock size={28} />,
        estimatedTime: '2 min',
        steps: [
            {
                image: '/demos/Attendance.png',
                title: 'Daily Attendance',
                description: 'The Attendance page shows your work hours and history. The right panel displays today\'s date with a digital timer showing session duration. Below is your attendance log with Date, Clock In time, Clock Out time, Total Hours, and Status (Present). Click "My Attendance" to filter your records.',
            }
        ]
    },

    // ====== LEARNING & DEVELOPMENT ======
    {
        id: 'learning-development',
        title: 'Learning & Development',
        description: 'Access curated courses, track your learning progress, and develop new skills.',
        category: 'general',
        icon: <BookOpen size={28} />,
        estimatedTime: '3 min',
        steps: [
            {
                image: '/demos/Learning.png',
                title: 'Your Learning Path',
                description: 'The Learning & Development hub shows your curated learning path. Track Overall Progress (7%), Completed courses (0), In Progress (2 active), and Pending items (5 requiring attention). Below, browse Financial Mastery & Compliance courses including Cybersecurity Awareness, Prevention of Harassment in the Workplace, and Diversity, Equity and Inclusion training.',
            }
        ]
    },
    {
        id: 'skills-growth',
        title: 'Skills & Growth',
        description: 'Track your professional development, view your skills matrix, and manage certifications.',
        category: 'general',
        icon: <Award size={28} />,
        estimatedTime: '2 min',
        steps: [
            {
                image: '/demos/Skills.png',
                title: 'Skills Matrix & Endorsements',
                description: 'The Skills & Growth page features a radar chart showing your expertise across key areas: Technical, Leadership, Communication, Strategy, Creativity, and Management. View your Endorsements from colleagues for skills like React (+42), System Architecture (+28), Team Leadership (+19), and TypeScript (+35). Your Certifications (AWS Certified Architect, Google Cloud Pro) are displayed at the bottom.',
            }
        ]
    },

    // ====== BENEFITS ======
    {
        id: 'benefits-package',
        title: 'Benefits & Perks',
        description: 'Explore your complete benefits package including health plans, 401k, PTO, and wellness programs.',
        category: 'general',
        icon: <Heart size={28} />,
        estimatedTime: '2 min',
        steps: [
            {
                image: '/demos/Benefits.png',
                title: 'Your Benefits Package',
                description: 'View your comprehensive benefits: Health Plan (Premium PPO with $1,200/$2,000 deductible), 401(k) Balance ($42,590.00 with +12% YTD and 5% match), and PTO Balance (124 Hours). Coverage & Perks include Insurance Coverage (Medical, Dental, Vision, Life), Wellness Program ($50/mo credit for gym), Legal & Identity protection, and Family Support (parental leave, childcare).',
            }
        ]
    },

    // ====== WORKSTREAM ======
    {
        id: 'workstream-board',
        title: 'Workstream & Sprint Board',
        description: 'Manage projects with Kanban boards, track sprints, and collaborate with your team.',
        category: 'workstream',
        icon: <Briefcase size={28} />,
        estimatedTime: '4 min',
        steps: [
            {
                image: '/demos/Workstream.png',
                title: 'Sprint Board View',
                description: 'The Workstream shows your active sprint (Sprint 12 - Q4 Final) with a Kanban board. Columns track work through stages: To Do, In Progress, In Review, and Done. Each card displays task title, ID (KAR-103), story points, priority labels (high, highest), and assignee avatar. The left sidebar shows Projects (Karyam Platform, Mobile App v2) and Sprints for easy navigation.',
            }
        ]
    },

    // ====== TEAM & COMMUNICATION ======
    {
        id: 'team-directory',
        title: 'Team Directory',
        description: 'View your organization structure, find colleagues, and explore the team hierarchy.',
        category: 'general',
        icon: <Users size={28} />,
        estimatedTime: '2 min',
        steps: [
            {
                image: '/demos/TeamDirectory.png',
                title: 'Organization Structure',
                description: 'The Team Directory displays your organizational hierarchy as an interactive org chart. Toggle between Accounts and Human Resources departments. The chart shows reporting structure with the Chief Financial Officer (Michael Roberts) at the top, branching down to managers (Sarah Connor - Accounts Manager, Jennifer Adams - Tax Manager) and their team members. Click on any node to expand or collapse.',
            }
        ]
    },
    {
        id: 'communication',
        title: 'Team Communication',
        description: 'Stay connected with team channels, direct messages, and real-time chat.',
        category: 'general',
        icon: <MessageSquare size={28} />,
        estimatedTime: '2 min',
        steps: [
            {
                image: '/demos/Communication.png',
                title: 'Team Chat & Channels',
                description: 'The Communication hub features Slack-like messaging. Browse Channels (#general, #development, #design, #announcements) and chat with Karyam-bot. Direct Messages show active conversations with team members (Alex Chen, Maria Garcia, James Wilson). The main panel displays channel messages with timestamps, reactions (👍 5), and a rich text composer for replies.',
            }
        ]
    },

    // ====== SETTINGS ======
    {
        id: 'settings-profile',
        title: 'Profile Settings',
        description: 'Customize your profile, update personal information, and manage account preferences.',
        category: 'general',
        icon: <Settings size={28} />,
        estimatedTime: '2 min',
        steps: [
            {
                image: '/demos/Settings.png',
                title: 'Profile & Settings',
                description: 'Access your Settings panel to manage your account. The Profile section lets you change your photo, Display Name, Email Address, and Job Title. Additional tabs include Appearance (theme settings), Notifications (alert preferences), and Security (password, 2FA). All changes are saved automatically.',
            }
        ]
    }
];

const categories = [
    { id: 'all', label: 'All Tutorials', icon: <Sparkles size={18} /> },
    { id: 'getting-started', label: 'Getting Started', icon: <LogIn size={18} /> },
    { id: 'accounts', label: 'Accounts', icon: <DollarSign size={18} /> },
    { id: 'workstream', label: 'Workstream', icon: <Briefcase size={18} /> },
    { id: 'general', label: 'General', icon: <Users size={18} /> },
];

interface DemosPageProps {
    onBack: () => void;
}

export const DemosPage = ({ onBack }: DemosPageProps) => {
    const [selectedDemo, setSelectedDemo] = useState<Demo | null>(null);
    const [activeCategory, setActiveCategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');

    const filteredDemos = demosData.filter(demo => {
        const matchesCategory = activeCategory === 'all' || demo.category === activeCategory;
        const matchesSearch = demo.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            demo.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="demos-page">
            {/* Background */}
            <div className="demos-background">
                <div className="gradient-orb orb-1" />
                <div className="gradient-orb orb-2" />
            </div>

            {/* Header */}
            <header className="demos-header">
                <button className="demos-back-btn" onClick={onBack}>
                    <ArrowLeft size={20} />
                    <span>Back to Home</span>
                </button>
                <div className="demos-title-section">
                    <h1>
                        <Sparkles size={32} className="title-icon" />
                        Karyam.ai Tutorials
                    </h1>
                    <p>Learn how to use every feature of Karyam.ai with step-by-step guides</p>
                </div>
            </header>

            {/* Search and Filters */}
            <div className="demos-filters">
                <div className="search-box">
                    <Search size={20} />
                    <input
                        type="text"
                        placeholder="Search tutorials..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <div className="category-filters">
                    {categories.map(category => (
                        <button
                            key={category.id}
                            className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
                            onClick={() => setActiveCategory(category.id)}
                        >
                            {category.icon}
                            <span>{category.label}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Demo Cards */}
            <motion.div
                className="demos-grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
            >
                {filteredDemos.map((demo, index) => (
                    <motion.div
                        key={demo.id}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.05 }}
                    >
                        <DemoCard demo={demo} onStart={() => setSelectedDemo(demo)} />
                    </motion.div>
                ))}

                {filteredDemos.length === 0 && (
                    <div className="no-results">
                        <p>No tutorials found matching your search.</p>
                    </div>
                )}
            </motion.div>

            {/* Demo Viewer Modal */}
            <AnimatePresence>
                {selectedDemo && (
                    <DemoViewer
                        demo={selectedDemo}
                        onClose={() => setSelectedDemo(null)}
                    />
                )}
            </AnimatePresence>
        </div>
    );
};

export default DemosPage;
