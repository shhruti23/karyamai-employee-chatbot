'use client';

import React from 'react';
import { X, BookOpen, Trophy, Clock, Heart, Users, Calendar, Settings, MessageSquare, Briefcase, ChevronDown, ChevronRight, User, DollarSign, FileText, Building2, CreditCard, PiggyBank, Receipt, TrendingUp, Calculator, UserCheck, Network, GraduationCap, Shield } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { SettingsModal } from './SettingsModal';
import { useAuth, UserRole } from '@/contexts/AuthContext';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

type MenuItem = {
    icon: any;
    label: string;
    href: string;
    roles: UserRole[];
    departments?: string[]; // Which departments can see this
    description?: string;
};

type MenuSection = {
    id: string;
    icon: any;
    label: string;
    color: string;
    bgColor: string;
    borderColor: string;
    departments: string[]; // Which departments can see this section
    roles: UserRole[];
    items: MenuItem[];
};

export function Sidebar({ isOpen, onClose }: SidebarProps) {
    const router = useRouter();
    const { user } = useAuth();
    const [expandedSections, setExpandedSections] = React.useState<Set<string>>(new Set());
    const [isSettingsOpen, setIsSettingsOpen] = React.useState(false);

    const toggleSection = (sectionId: string) => {
        setExpandedSections(prev => {
            const newSet = new Set(prev);
            if (newSet.has(sectionId)) {
                newSet.delete(sectionId);
            } else {
                newSet.add(sectionId);
            }
            return newSet;
        });
    };

    // Common menu items available to all departments
    const commonMenuItems: MenuItem[] = [
        { icon: Briefcase, label: 'Workstream', href: '/workstream', roles: ['manager', 'employee', 'admin'], description: 'Tasks & Projects' },
        { icon: BookOpen, label: 'Learning', href: '/learning', roles: ['employee', 'manager', 'admin'], description: 'Training & Courses' },
        { icon: Trophy, label: 'Skills', href: '/skills', roles: ['employee', 'manager', 'admin'], description: 'Skill Assessment' },
        { icon: Clock, label: 'Time & Absence', href: '/time-absence', roles: ['employee', 'manager', 'admin'], description: 'Leave Requests' },
        { icon: UserCheck, label: 'Attendance', href: '/attendance', roles: ['employee', 'manager', 'admin'], description: 'Clock In/Out Logs' },
        { icon: Heart, label: 'Benefits', href: '/benefits', roles: ['employee', 'manager', 'admin'], description: 'Perks & Benefits' },
        { icon: MessageSquare, label: 'Communication', href: '/communication', roles: ['manager', 'employee', 'admin'], description: 'Messages' },
        { icon: Network, label: 'Team Directory', href: '/team-directory', roles: ['manager', 'employee', 'admin'], description: 'Org Structure' },
        { icon: Calendar, label: 'Team Calendar', href: '/team-calendar', roles: ['manager', 'admin'], description: 'Events & Holidays' },
        { icon: Users, label: 'Interview Dashboard', href: '/hr/employee-dashboard', roles: ['employee', 'manager', 'admin'], description: 'Interview Requests & Schedule' },
        { icon: Receipt, label: 'Expenses', href: '/finance/expenses', roles: ['manager', 'employee', 'admin'], description: 'Submit & Track Expenses' },
        { icon: FileText, label: 'Documents', href: '/documents', roles: ['manager', 'employee', 'admin'], description: 'Company Policies & Docs' },
    ];

    // Department-specific sections
    const departmentSections: MenuSection[] = [
        // Admin Section (only for admins)
        {
            id: 'admin',
            icon: Shield,
            label: 'Administration',
            color: 'text-red-600 dark:text-red-400',
            bgColor: 'bg-red-50/50 dark:bg-red-900/20',
            borderColor: 'border-red-100 dark:border-red-900/50',
            departments: ['Admin'],
            roles: ['admin'],
            items: [
                { icon: TrendingUp, label: 'Admin Dashboard', href: '/admin/dashboard', roles: ['admin'] },
                { icon: Users, label: 'User Management', href: '/admin/users', roles: ['admin'] },
                { icon: Building2, label: 'Departments', href: '/admin/departments', roles: ['admin'] },
                { icon: Settings, label: 'System Settings', href: '/admin/settings', roles: ['admin'] },
            ]
        },
        // Finance & Accounting Section (for Accounts dept or admin)
        {
            id: 'finance',
            icon: DollarSign,
            label: 'Finance & Accounting',
            color: 'text-emerald-600 dark:text-emerald-400',
            bgColor: 'bg-emerald-50/50 dark:bg-emerald-900/20',
            borderColor: 'border-emerald-100 dark:border-emerald-900/50',
            departments: ['Accounts'],
            roles: ['manager', 'employee', 'admin'],
            items: [
                { icon: TrendingUp, label: 'Dashboard', href: '/finance', roles: ['manager', 'admin'] },
                { icon: FileText, label: 'General Ledger', href: '/finance/general-ledger', roles: ['manager', 'admin'] },
                { icon: Building2, label: 'Accounts Payable', href: '/finance/accounts-payable', roles: ['manager', 'admin'] },
                { icon: CreditCard, label: 'Accounts Receivable', href: '/finance/accounts-receivable', roles: ['manager', 'admin'] },
                { icon: Briefcase, label: 'Payroll', href: '/finance/payroll', roles: ['manager', 'employee', 'admin'] },
                { icon: Calculator, label: 'Tax Management', href: '/finance/tax-management', roles: ['manager', 'admin'] },
                { icon: PiggyBank, label: 'Budgeting', href: '/finance/budgeting', roles: ['manager', 'employee', 'admin'] },
            ]
        },
        // Human Resources Section (for HR dept or admin)
        {
            id: 'hr',
            icon: Users,
            label: 'Human Resources',
            color: 'text-purple-600 dark:text-purple-400',
            bgColor: 'bg-purple-50/50 dark:bg-purple-900/20',
            borderColor: 'border-purple-100 dark:border-purple-900/50',
            departments: ['HR'],
            roles: ['manager', 'employee', 'admin'],
            items: [
                { icon: TrendingUp, label: 'HR Dashboard', href: '/hr/dashboard', roles: ['manager', 'admin'] },
                { icon: TrendingUp, label: 'Dashboard', href: '/hr/employee-dashboard', roles: ['employee'] },
                { icon: Briefcase, label: 'Jobs', href: '/hr/jobs', roles: ['manager', 'admin'] },
                { icon: Users, label: 'Recruitment', href: '/hr/recruitment', roles: ['manager', 'admin'] },
                { icon: User, label: 'Employees', href: '/hr/employees', roles: ['manager', 'admin'] },
                { icon: Trophy, label: 'Performance', href: '/hr/performance', roles: ['manager', 'admin'] },
                { icon: UserCheck, label: 'Onboarding', href: '/hr/onboarding', roles: ['manager', 'admin'] },
            ]
        },
        // Sales Section
        {
            id: 'sales',
            icon: TrendingUp,
            label: 'Sales',
            color: 'text-blue-600 dark:text-blue-400',
            bgColor: 'bg-blue-50/50 dark:bg-blue-900/20',
            borderColor: 'border-blue-100 dark:border-blue-900/50',
            departments: ['Sales'],
            roles: ['manager', 'employee', 'admin'],
            items: [
                { icon: TrendingUp, label: 'Sales Dashboard', href: '/sales/dashboard', roles: ['manager', 'admin'] },
                { icon: FileText, label: 'Interested Prospects', href: '/sales/prospects', roles: ['manager', 'employee', 'admin'] },
                { icon: Users, label: 'Leads', href: '/sales/leads', roles: ['manager', 'employee', 'admin'] },
                { icon: Briefcase, label: 'Opportunities', href: '/sales/opportunities', roles: ['manager', 'employee', 'admin'] },
            ]
        },
    ];

    // Employees list (for managers)
    const employees = [
        { id: '1', name: 'Alex Chen' },
        { id: '2', name: 'Maria Garcia' },
        { id: '3', name: 'James Wilson' },
        { id: '4', name: 'Priya Patel' },
    ];

    // Filter common menu items based on user role
    const filteredCommonItems = commonMenuItems.filter(item =>
        user && item.roles.includes(user.role)
    );

    // Filter department sections
    const filteredSections = departmentSections.filter(section => {
        if (!user) return false;
        // Admin sees all sections
        if (user.role === 'admin') return true;
        // Department-specific filter
        return section.departments.includes(user.department) && section.roles.includes(user.role);
    }).map(section => ({
        ...section,
        items: section.items.filter(item => user && item.roles.includes(user.role))
    }));

    const showEmployees = user?.role === 'manager' || user?.role === 'admin';

    return (
        <>
            <AnimatePresence>
                {isOpen && (
                    <>
                        {/* Overlay */}
                        <motion.div
                            key="overlay"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
                            onClick={onClose}
                        />

                        {/* Sidebar */}
                        <motion.div
                            key="sidebar"
                            initial={{ x: "-100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "-100%" }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            className={cn(
                                "fixed top-0 left-0 h-full w-80 z-50 shadow-2xl border-r border-white/20",
                                "bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl",
                                "flex flex-col"
                            )}
                        >
                            {/* Header */}
                            <div className="flex items-center justify-between p-6 border-b border-gray-200/50 dark:border-gray-800/50">
                                <div className="flex items-center space-x-3 cursor-pointer" onClick={() => {
                                    let target = '/';
                                    if (user) {
                                        if (user.role === 'admin') {
                                            target = '/admin/dashboard';
                                        } else if (user.department === 'HR') {
                                            target = user.role === 'manager' ? '/hr/dashboard' : '/hr/employee-dashboard';
                                        } else if (user.department === 'Accounts') {
                                            target = user.role === 'manager' ? '/finance' : '/accounts/employee';
                                            target = '/accounts/employee';
                                        } else if (user.department === 'Sales') {
                                            target = '/sales/dashboard';
                                        } else {
                                            target = '/accounts/employee';
                                        }
                                    }
                                    router.push(target);
                                    onClose();
                                }}>
                                    <div className="flex items-center space-x-3">
                                        <img
                                            src="/logo.png"
                                            alt="Karyam.ai"
                                            className="h-10 w-auto object-contain"
                                        />
                                        <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent dark:text-white">karyam.ai</span>
                                    </div>
                                    {user && (
                                        <p className="text-xs text-gray-500 dark:text-gray-400 ml-2 hidden sm:block border-l border-gray-300 dark:border-gray-700 pl-2">{user.department} • {user.role}</p>
                                    )}
                                </div>
                                <button
                                    onClick={onClose}
                                    className="p-2 text-gray-500 hover:bg-gray-100/50 dark:hover:bg-gray-800/50 rounded-lg transition-colors"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                                {/* Department-specific Sections */}
                                {filteredSections.map((section) => (
                                    <div key={section.id} className="space-y-1">
                                        <button
                                            onClick={() => toggleSection(section.id)}
                                            className={`w-full flex items-center justify-between px-4 py-3.5 ${section.bgColor} rounded-xl transition-all group hover:shadow-sm`}
                                        >
                                            <div className="flex items-center space-x-3">
                                                <section.icon className={`w-5 h-5 ${section.color} transition-colors`} />
                                                <span className={`font-semibold ${section.color} transition-colors`}>{section.label}</span>
                                            </div>
                                            {expandedSections.has(section.id) ? <ChevronDown className="w-4 h-4 text-gray-400" /> : <ChevronRight className="w-4 h-4 text-gray-400" />}
                                        </button>

                                        <AnimatePresence>
                                            {expandedSections.has(section.id) && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: "auto", opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    className={`overflow-hidden ml-4 pl-4 border-l-2 ${section.borderColor} space-y-1`}
                                                >
                                                    {section.items.map((item, index) => (
                                                        <Link
                                                            key={index}
                                                            href={item.href}
                                                            className={`flex items-center space-x-2 px-4 py-2.5 text-sm text-gray-600 dark:text-gray-400 hover:${section.color.replace('text-', 'text-')} hover:bg-white/50 dark:hover:bg-gray-800/50 rounded-lg transition-all`}
                                                            onClick={onClose}
                                                        >
                                                            <item.icon className="w-4 h-4" />
                                                            <span className="font-medium">{item.label}</span>
                                                        </Link>
                                                    ))}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                ))}

                                {/* Employees Accordion - Only for Managers */}
                                {showEmployees && (
                                    <div className="space-y-1">
                                        <button
                                            onClick={() => toggleSection('employees')}
                                            className="w-full flex items-center justify-between px-4 py-3.5 text-gray-600 dark:text-gray-300 hover:bg-blue-50/50 dark:hover:bg-blue-900/20 rounded-xl transition-all group"
                                        >
                                            <div className="flex items-center space-x-3">
                                                <Users className="w-5 h-5 text-blue-500 dark:text-blue-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
                                                <span className="font-medium group-hover:text-blue-700 dark:group-hover:text-blue-300 transition-colors">My Team</span>
                                            </div>
                                            {expandedSections.has('employees') ? <ChevronDown className="w-4 h-4 text-gray-400" /> : <ChevronRight className="w-4 h-4 text-gray-400" />}
                                        </button>

                                        <AnimatePresence>
                                            {expandedSections.has('employees') && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: "auto", opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    className="overflow-hidden ml-4 pl-4 border-l-2 border-blue-100 dark:border-blue-900/50 space-y-1"
                                                >
                                                    {employees.map(emp => (
                                                        <Link
                                                            key={emp.id}
                                                            href={`/employees/${emp.id}`}
                                                            className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-white/50 dark:hover:bg-gray-800/50 rounded-lg transition-all"
                                                            onClick={onClose}
                                                        >
                                                            <User className="w-4 h-4" />
                                                            <span>{emp.name}</span>
                                                        </Link>
                                                    ))}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                )}

                                {/* Divider */}
                                <div className="my-4 border-t border-gray-200/50 dark:border-gray-700/50"></div>

                                {/* Common Menu Items */}
                                <div className="space-y-1">
                                    <p className="px-4 py-2 text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Common</p>
                                    {filteredCommonItems.map((item, index) => (
                                        <Link href={item.href || '#'} key={index} className="block">
                                            <motion.button
                                                whileHover={{ scale: 1.01, x: 2 }}
                                                whileTap={{ scale: 0.99 }}
                                                className="w-full flex items-center space-x-3 px-4 py-3 text-gray-600 dark:text-gray-300 hover:bg-gray-100/50 dark:hover:bg-gray-800/50 rounded-xl transition-all group"
                                                onClick={onClose}
                                            >
                                                <item.icon className="w-5 h-5 text-gray-500 dark:text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
                                                <div className="flex-1 text-left">
                                                    <span className="font-medium group-hover:text-blue-700 dark:group-hover:text-blue-300 transition-colors">
                                                        {item.label}
                                                    </span>
                                                    {item.description && (
                                                        <p className="text-xs text-gray-400 dark:text-gray-500">{item.description}</p>
                                                    )}
                                                </div>
                                            </motion.button>
                                        </Link>
                                    ))}
                                </div>
                            </nav>

                            {/* Bottom Section */}
                            <div className="p-4 border-t border-gray-200/50 dark:border-gray-800/50 bg-gray-50/50 dark:bg-gray-900/50">
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    onClick={() => setIsSettingsOpen(true)}
                                    className="w-full flex items-center space-x-3 px-4 py-3 text-gray-600 dark:text-gray-300 hover:bg-white/50 dark:hover:bg-gray-800/50 rounded-xl transition-all shadow-sm hover:shadow border border-transparent hover:border-gray-200 dark:hover:border-gray-700"
                                >
                                    <Settings className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                                    <span className="font-medium">Settings</span>
                                </motion.button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
            <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
        </>
    );
}
