'use client';

import React from 'react';
import { X, BookOpen, Trophy, Clock, Heart, Users, Calendar, Settings, MessageSquare, Briefcase, ChevronDown, ChevronRight, User, Shield, DollarSign, FileText, Building2, CreditCard, PiggyBank, Receipt, TrendingUp, Calculator, UserCheck } from 'lucide-react';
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
};

type FinanceSubItem = {
    icon: any;
    label: string;
    href: string;
    roles: UserRole[];
};

export function Sidebar({ isOpen, onClose }: SidebarProps) {
    const router = useRouter();
    const { user, login } = useAuth();
    const [isEmployeesOpen, setIsEmployeesOpen] = React.useState(false);
    const [isFinanceOpen, setIsFinanceOpen] = React.useState(false);
    const [isHROpen, setIsHROpen] = React.useState(false);
    const [isSettingsOpen, setIsSettingsOpen] = React.useState(false);

    const menuItems: MenuItem[] = [
        { icon: Briefcase, label: 'Workstream', href: '/workstream', roles: ['manager', 'employee', 'admin'] },
        { icon: BookOpen, label: 'Learning', href: '/learning', roles: ['employee', 'manager', 'admin'] },
        { icon: Trophy, label: 'Skills', href: '/skills', roles: ['employee', 'manager', 'admin'] },
        { icon: Clock, label: 'Time & Absence', href: '/time-absence', roles: ['employee', 'manager', 'admin'] },
        { icon: Heart, label: 'Benefits', href: '/benefits', roles: ['employee', 'manager', 'admin'] },
        { icon: MessageSquare, label: 'Communication', href: '/communication', roles: ['manager', 'employee', 'admin'] },
        { icon: Users, label: 'Team Directory', href: '/team-directory', roles: ['manager', 'admin'] },
        { icon: Calendar, label: 'Team Calendar', href: '/team-calendar', roles: ['manager', 'admin'] },
    ];

    const financeSubItems: FinanceSubItem[] = [
        { icon: TrendingUp, label: 'Dashboard', href: '/finance', roles: ['manager', 'admin'] },
        { icon: FileText, label: 'General Ledger', href: '/finance/general-ledger', roles: ['manager', 'admin'] },
        { icon: Building2, label: 'Accounts Payable', href: '/finance/accounts-payable', roles: ['manager', 'admin'] },
        { icon: CreditCard, label: 'Accounts Receivable', href: '/finance/accounts-receivable', roles: ['manager', 'admin'] },
        { icon: Briefcase, label: 'Payroll', href: '/finance/payroll', roles: ['manager', 'employee', 'admin'] },
        { icon: Calculator, label: 'Tax Management', href: '/finance/tax-management', roles: ['manager', 'admin'] },
        { icon: PiggyBank, label: 'Budgeting', href: '/finance/budgeting', roles: ['manager', 'employee', 'admin'] },
        { icon: Receipt, label: 'Expenses', href: '/finance/expenses', roles: ['manager', 'employee', 'admin'] },
    ];

    const hrSubItems: MenuItem[] = [
        { icon: TrendingUp, label: 'Dashboard', href: '/hr/dashboard', roles: ['manager'] },
        { icon: Users, label: 'Recruitment', href: '/hr/recruitment', roles: ['manager'] },
        { icon: User, label: 'Employees', href: '/hr/employees', roles: ['manager'] },
        { icon: Trophy, label: 'Performance', href: '/hr/performance', roles: ['manager'] },
        { icon: UserCheck, label: 'Onboarding', href: '/hr/onboarding', roles: ['manager'] },
        { icon: FileText, label: 'Documents', href: '/hr/documents', roles: ['manager'] },
        { icon: TrendingUp, label: 'My Dashboard', href: '/hr/employee-dashboard', roles: ['employee'] },
    ];

    const employees = [
        { id: '1', name: 'Alex Chen' },
        { id: '2', name: 'Maria Garcia' },
        { id: '3', name: 'James Wilson' },
        { id: '4', name: 'Priya Patel' },
    ];

    const filteredMenuItems = menuItems.filter(item =>
        user && item.roles.includes(user.role) && user.department !== 'HR'
    );

    const filteredFinanceItems = user?.department === 'Accounts' || user?.role === 'admin' ? financeSubItems.filter(item =>
        user && item.roles.includes(user.role)
    ) : [];

    const filteredHRItems = user?.department === 'HR' ? hrSubItems.filter(item => item.roles.includes(user.role)) : [];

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
                                "fixed top-0 left-0 h-full w-72 z-50 shadow-2xl border-r border-white/20",
                                "bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl",
                                "flex flex-col"
                            )}
                        >
                            {/* Header */}
                            <div className="flex items-center justify-between p-6 border-b border-gray-200/50 dark:border-gray-800/50">
                                <div className="flex items-center space-x-3 cursor-pointer" onClick={() => router.push('/')}>
                                    <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                                        <span className="text-white font-bold text-lg">K</span>
                                    </div>
                                    <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300">
                                        Karyam.ai
                                    </span>
                                </div>
                                <button
                                    onClick={onClose}
                                    className="p-2 text-gray-500 hover:bg-gray-100/50 dark:hover:bg-gray-800/50 rounded-lg transition-colors"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                                {/* HR Menu for HR Department */}
                                {filteredHRItems.length > 0 && (
                                    <div className="space-y-1">
                                        <button
                                            onClick={() => setIsHROpen(!isHROpen)}
                                            className="w-full flex items-center justify-between px-4 py-3.5 text-gray-600 dark:text-gray-300 hover:bg-purple-50/50 dark:hover:bg-purple-900/20 rounded-xl transition-all group"
                                        >
                                            <div className="flex items-center space-x-3">
                                                <Users className="w-5 h-5 text-purple-600 dark:text-purple-400 group-hover:text-purple-700 dark:group-hover:text-purple-300 transition-colors" />
                                                <span className="font-medium group-hover:text-purple-700 dark:group-hover:text-purple-300 transition-colors">Human Resources</span>
                                            </div>
                                            {isHROpen ? <ChevronDown className="w-4 h-4 text-gray-400" /> : <ChevronRight className="w-4 h-4 text-gray-400" />}
                                        </button>

                                        <AnimatePresence>
                                            {isHROpen && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: "auto", opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    className="overflow-hidden ml-4 pl-4 border-l-2 border-purple-100 dark:border-purple-900/50 space-y-1"
                                                >
                                                    {filteredHRItems.map((item, index) => (
                                                        <Link
                                                            key={index}
                                                            href={item.href}
                                                            className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-500 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                                                            onClick={onClose}
                                                        >
                                                            <item.icon className="w-4 h-4" />
                                                            <span>{item.label}</span>
                                                        </Link>
                                                    ))}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                )}

                                {/* Employees Accordion - Only for Managers */}
                                {showEmployees && (
                                    <div className="space-y-1">
                                        <button
                                            onClick={() => setIsEmployeesOpen(!isEmployeesOpen)}
                                            className="w-full flex items-center justify-between px-4 py-3.5 text-gray-600 dark:text-gray-300 hover:bg-blue-50/50 dark:hover:bg-blue-900/20 rounded-xl transition-all group"
                                        >
                                            <div className="flex items-center space-x-3">
                                                <Users className="w-5 h-5 text-gray-500 dark:text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
                                                <span className="font-medium group-hover:text-blue-700 dark:group-hover:text-blue-300 transition-colors">Employees</span>
                                            </div>
                                            {isEmployeesOpen ? <ChevronDown className="w-4 h-4 text-gray-400" /> : <ChevronRight className="w-4 h-4 text-gray-400" />}
                                        </button>

                                        <AnimatePresence>
                                            {isEmployeesOpen && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: "auto", opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    className="overflow-hidden ml-4 pl-4 border-l-2 border-gray-100 dark:border-gray-800 space-y-1"
                                                >
                                                    {employees.map(emp => (
                                                        <Link
                                                            key={emp.id}
                                                            href={`/employees/${emp.id}`}
                                                            className="block px-4 py-2 text-sm text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                                                            onClick={onClose}
                                                        >
                                                            {emp.name}
                                                        </Link>
                                                    ))}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                )}

                                {/* Finance & Accounting Accordion */}
                                {filteredFinanceItems.length > 0 && (
                                    <div className="space-y-1">
                                        <button
                                            onClick={() => setIsFinanceOpen(!isFinanceOpen)}
                                            className="w-full flex items-center justify-between px-4 py-3.5 text-gray-600 dark:text-gray-300 hover:bg-emerald-50/50 dark:hover:bg-emerald-900/20 rounded-xl transition-all group"
                                        >
                                            <div className="flex items-center space-x-3">
                                                <DollarSign className="w-5 h-5 text-emerald-600 dark:text-emerald-400 group-hover:text-emerald-700 dark:group-hover:text-emerald-300 transition-colors" />
                                                <span className="font-medium group-hover:text-emerald-700 dark:group-hover:text-emerald-300 transition-colors">Finance & Accounting</span>
                                            </div>
                                            {isFinanceOpen ? <ChevronDown className="w-4 h-4 text-gray-400" /> : <ChevronRight className="w-4 h-4 text-gray-400" />}
                                        </button>

                                        <AnimatePresence>
                                            {isFinanceOpen && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: "auto", opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    className="overflow-hidden ml-4 pl-4 border-l-2 border-emerald-100 dark:border-emerald-900/50 space-y-1"
                                                >
                                                    {filteredFinanceItems.map((item, index) => (
                                                        <Link
                                                            key={index}
                                                            href={item.href}
                                                            className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-500 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                                                            onClick={onClose}
                                                        >
                                                            <item.icon className="w-4 h-4" />
                                                            <span>{item.label}</span>
                                                        </Link>
                                                    ))}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                )}

                                {/* Filtered Menu Items */}
                                {filteredMenuItems.map((item, index) => (
                                    <Link href={item.href || '#'} key={index} className="block">
                                        <motion.button
                                            whileHover={{ scale: 1.02, x: 4 }}
                                            whileTap={{ scale: 0.98 }}
                                            className="w-full flex items-center space-x-3 px-4 py-3.5 text-gray-600 dark:text-gray-300 hover:bg-blue-50/50 dark:hover:bg-blue-900/20 rounded-xl transition-all group"
                                        >
                                            <item.icon className="w-5 h-5 text-gray-500 dark:text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
                                            <span className="font-medium group-hover:text-blue-700 dark:group-hover:text-blue-300 transition-colors">
                                                {item.label}
                                            </span>
                                        </motion.button>
                                    </Link>
                                ))}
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
