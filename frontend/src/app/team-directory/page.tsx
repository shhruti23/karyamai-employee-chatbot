'use client';

import React, { useState } from 'react';
import { MainLayout } from '@/components/MainLayout';
import { OrgTree, OrgNode } from '@/components/OrgTree';
import { useAuth } from '@/contexts/AuthContext';
import { motion } from 'framer-motion';
import { Building2, Users, Network, List, Filter, Download } from 'lucide-react';

// Accounts Department Organization Structure
const ACCOUNTS_ORG_DATA: OrgNode = {
    id: 'cfo',
    name: 'Michael Roberts',
    role: 'Chief Financial Officer',
    department: 'Accounts',
    email: 'michael.roberts@karyam.ai',
    phone: '+1 (555) 100-0001',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop',
    ringColor: 'bg-gradient-to-br from-amber-400 to-amber-600',
    children: [
        {
            id: 'am1',
            name: 'Sarah Connor',
            role: 'Accounts Manager',
            department: 'Accounts',
            email: 'sarah.connor@karyam.ai',
            phone: '+1 (555) 100-0002',
            avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
            ringColor: 'bg-gradient-to-br from-orange-400 to-orange-600',
            children: [
                {
                    id: 'ae1',
                    name: 'Alex Chen',
                    role: 'Senior Accountant',
                    department: 'Accounts',
                    email: 'alex.chen@karyam.ai',
                    phone: '+1 (555) 100-0003',
                    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
                    ringColor: 'bg-gradient-to-br from-yellow-400 to-yellow-600',
                    children: [
                        {
                            id: 'ae4',
                            name: 'Tom Harris',
                            role: 'Junior Accountant',
                            department: 'Accounts',
                            email: 'tom.harris@karyam.ai',
                            phone: '+1 (555) 100-0007',
                            avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
                            ringColor: 'bg-gradient-to-br from-lime-400 to-lime-600',
                        },
                        {
                            id: 'ae5',
                            name: 'Lisa Park',
                            role: 'Junior Accountant',
                            department: 'Accounts',
                            email: 'lisa.park@karyam.ai',
                            phone: '+1 (555) 100-0008',
                            avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
                            ringColor: 'bg-gradient-to-br from-lime-400 to-lime-600',
                        },
                        {
                            id: 'ae6',
                            name: 'Kevin Brown',
                            role: 'Accounts Intern',
                            department: 'Accounts',
                            email: 'kevin.brown@karyam.ai',
                            phone: '+1 (555) 100-0009',
                            avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop',
                            ringColor: 'bg-gradient-to-br from-lime-400 to-lime-600',
                        },
                    ]
                },
                {
                    id: 'ae2',
                    name: 'Maria Garcia',
                    role: 'Financial Analyst',
                    department: 'Accounts',
                    email: 'maria.garcia@karyam.ai',
                    phone: '+1 (555) 100-0004',
                    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
                    ringColor: 'bg-gradient-to-br from-blue-400 to-blue-600',
                    children: [
                        {
                            id: 'ae7',
                            name: 'Anna White',
                            role: 'Jr. Analyst',
                            department: 'Accounts',
                            email: 'anna.white@karyam.ai',
                            phone: '+1 (555) 100-0010',
                            avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop',
                            ringColor: 'bg-gradient-to-br from-cyan-400 to-cyan-600',
                        },
                        {
                            id: 'ae8',
                            name: 'David Lee',
                            role: 'Jr. Analyst',
                            department: 'Accounts',
                            email: 'david.lee@karyam.ai',
                            phone: '+1 (555) 100-0011',
                            avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=200&h=200&fit=crop',
                            ringColor: 'bg-gradient-to-br from-cyan-400 to-cyan-600',
                        },
                    ]
                },
                {
                    id: 'ae3',
                    name: 'James Wilson',
                    role: 'Accounts Clerk',
                    department: 'Accounts',
                    email: 'james.wilson@karyam.ai',
                    phone: '+1 (555) 100-0005',
                    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
                    ringColor: 'bg-gradient-to-br from-teal-400 to-teal-600',
                },
            ]
        },
        {
            id: 'tax_mgr',
            name: 'Jennifer Adams',
            role: 'Tax Manager',
            department: 'Accounts',
            email: 'jennifer.adams@karyam.ai',
            phone: '+1 (555) 100-0006',
            avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop',
            ringColor: 'bg-gradient-to-br from-red-400 to-red-600',
            children: [
                {
                    id: 'tax1',
                    name: 'Robert Chen',
                    role: 'Tax Specialist',
                    department: 'Accounts',
                    email: 'robert.chen@karyam.ai',
                    phone: '+1 (555) 100-0012',
                    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
                    ringColor: 'bg-gradient-to-br from-pink-400 to-pink-600',
                },
                {
                    id: 'tax2',
                    name: 'Nancy Taylor',
                    role: 'Tax Analyst',
                    department: 'Accounts',
                    email: 'nancy.taylor@karyam.ai',
                    phone: '+1 (555) 100-0013',
                    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop',
                    ringColor: 'bg-gradient-to-br from-pink-400 to-pink-600',
                },
                {
                    id: 'tax3',
                    name: 'Mark Johnson',
                    role: 'Tax Associate',
                    department: 'Accounts',
                    email: 'mark.johnson@karyam.ai',
                    phone: '+1 (555) 100-0014',
                    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop',
                    ringColor: 'bg-gradient-to-br from-pink-400 to-pink-600',
                },
            ]
        },
    ]
};

// HR Department Organization Structure
const HR_ORG_DATA: OrgNode = {
    id: 'chro',
    name: 'Diana Mitchell',
    role: 'Chief HR Officer',
    department: 'HR',
    email: 'diana.mitchell@karyam.ai',
    phone: '+1 (555) 200-0001',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop',
    ringColor: 'bg-gradient-to-br from-purple-500 to-purple-700',
    children: [
        {
            id: 'hrm1',
            name: 'Emily Blunt',
            role: 'HR Director',
            department: 'HR',
            email: 'emily.blunt@karyam.ai',
            phone: '+1 (555) 200-0002',
            avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
            ringColor: 'bg-gradient-to-br from-violet-400 to-violet-600',
            children: [
                {
                    id: 'hre1',
                    name: 'John Krasinski',
                    role: 'Recruitment Lead',
                    department: 'HR',
                    email: 'john.krasinski@karyam.ai',
                    phone: '+1 (555) 200-0003',
                    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
                    ringColor: 'bg-gradient-to-br from-blue-400 to-blue-600',
                    children: [
                        {
                            id: 'rec1',
                            name: 'Sophie Turner',
                            role: 'Recruiter',
                            department: 'HR',
                            email: 'sophie.turner@karyam.ai',
                            phone: '+1 (555) 200-0007',
                            avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
                            ringColor: 'bg-gradient-to-br from-cyan-400 to-cyan-600',
                        },
                        {
                            id: 'rec2',
                            name: 'Ryan Moore',
                            role: 'Recruiter',
                            department: 'HR',
                            email: 'ryan.moore@karyam.ai',
                            phone: '+1 (555) 200-0008',
                            avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
                            ringColor: 'bg-gradient-to-br from-cyan-400 to-cyan-600',
                        },
                    ]
                },
                {
                    id: 'hre2',
                    name: 'Jenna Fischer',
                    role: 'HR Generalist',
                    department: 'HR',
                    email: 'jenna.fischer@karyam.ai',
                    phone: '+1 (555) 200-0004',
                    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop',
                    ringColor: 'bg-gradient-to-br from-fuchsia-400 to-fuchsia-600',
                    children: [
                        {
                            id: 'hr_asst1',
                            name: 'Chris Evans',
                            role: 'HR Assistant',
                            department: 'HR',
                            email: 'chris.evans@karyam.ai',
                            phone: '+1 (555) 200-0009',
                            avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop',
                            ringColor: 'bg-gradient-to-br from-rose-400 to-rose-600',
                        },
                    ]
                },
            ]
        },
        {
            id: 'training_mgr',
            name: 'Patricia Green',
            role: 'L&D Manager',
            department: 'HR',
            email: 'patricia.green@karyam.ai',
            phone: '+1 (555) 200-0005',
            avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop',
            ringColor: 'bg-gradient-to-br from-emerald-400 to-emerald-600',
            children: [
                {
                    id: 'trainer1',
                    name: 'Mike Ross',
                    role: 'Training Specialist',
                    department: 'HR',
                    email: 'mike.ross@karyam.ai',
                    phone: '+1 (555) 200-0010',
                    avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=200&h=200&fit=crop',
                    ringColor: 'bg-gradient-to-br from-teal-400 to-teal-600',
                },
                {
                    id: 'trainer2',
                    name: 'Rachel Zane',
                    role: 'Training Coordinator',
                    department: 'HR',
                    email: 'rachel.zane@karyam.ai',
                    phone: '+1 (555) 200-0011',
                    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop',
                    ringColor: 'bg-gradient-to-br from-teal-400 to-teal-600',
                },
            ]
        },
        {
            id: 'comp_mgr',
            name: 'Daniel Castro',
            role: 'Compensation Manager',
            department: 'HR',
            email: 'daniel.castro@karyam.ai',
            phone: '+1 (555) 200-0006',
            avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop',
            ringColor: 'bg-gradient-to-br from-amber-400 to-amber-600',
            children: [
                {
                    id: 'comp1',
                    name: 'Laura Kim',
                    role: 'Benefits Specialist',
                    department: 'HR',
                    email: 'laura.kim@karyam.ai',
                    phone: '+1 (555) 200-0012',
                    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
                    ringColor: 'bg-gradient-to-br from-orange-400 to-orange-600',
                },
                {
                    id: 'comp2',
                    name: 'Steve Martinez',
                    role: 'Payroll Specialist',
                    department: 'HR',
                    email: 'steve.martinez@karyam.ai',
                    phone: '+1 (555) 200-0013',
                    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
                    ringColor: 'bg-gradient-to-br from-orange-400 to-orange-600',
                },
            ]
        },
    ]
};

type ViewMode = 'tree' | 'list';
type DepartmentFilter = 'all' | 'Accounts' | 'HR';

export default function TeamDirectoryPage() {
    const { user } = useAuth();
    const [viewMode, setViewMode] = useState<ViewMode>('tree');
    const [selectedDepartment, setSelectedDepartment] = useState<DepartmentFilter>(
        user?.department === 'HR' ? 'HR' : user?.department === 'Accounts' ? 'Accounts' : 'all'
    );

    const getOrgData = () => {
        if (selectedDepartment === 'Accounts') return ACCOUNTS_ORG_DATA;
        if (selectedDepartment === 'HR') return HR_ORG_DATA;
        return null;
    };

    const orgData = getOrgData();

    // Count total employees in an org tree
    const countEmployees = (node: OrgNode): number => {
        let count = 1;
        if (node.children) {
            node.children.forEach(child => {
                count += countEmployees(child);
            });
        }
        return count;
    };

    const totalAccountsEmployees = countEmployees(ACCOUNTS_ORG_DATA);
    const totalHREmployees = countEmployees(HR_ORG_DATA);

    return (
        <MainLayout>
            <div className="flex-1 overflow-y-auto bg-gradient-to-br from-gray-50 via-white to-blue-50/30 dark:from-gray-900 dark:via-gray-900 dark:to-blue-900/10 transition-colors duration-300 p-8">
                <div className="max-w-7xl mx-auto space-y-8">

                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                                <Network className="w-8 h-8 text-blue-600" />
                                Team Directory
                            </h1>
                            <p className="text-gray-500 mt-2">
                                View and explore the organizational structure. Click on nodes to expand or collapse.
                            </p>
                        </div>

                        <div className="flex items-center gap-3">
                            <button className="flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors shadow-sm">
                                <Download className="w-4 h-4" />
                                <span>Export</span>
                            </button>
                        </div>
                    </div>

                    {/* Controls */}
                    <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
                        {/* Department Tabs */}
                        <div className="flex gap-2">
                            <button
                                onClick={() => setSelectedDepartment('Accounts')}
                                className={`
                                    flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium transition-all
                                    ${selectedDepartment === 'Accounts'
                                        ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/25'
                                        : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'}
                                `}
                            >
                                <Building2 className="w-4 h-4" />
                                <span>Accounts</span>
                                <span className="ml-1 px-2 py-0.5 text-xs rounded-full bg-white/20">{totalAccountsEmployees}</span>
                            </button>
                            <button
                                onClick={() => setSelectedDepartment('HR')}
                                className={`
                                    flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium transition-all
                                    ${selectedDepartment === 'HR'
                                        ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/25'
                                        : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'}
                                `}
                            >
                                <Users className="w-4 h-4" />
                                <span>Human Resources</span>
                                <span className="ml-1 px-2 py-0.5 text-xs rounded-full bg-white/20">{totalHREmployees}</span>
                            </button>
                        </div>

                        {/* View Mode Toggle */}
                        <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-700 p-1 rounded-lg">
                            <button
                                onClick={() => setViewMode('tree')}
                                className={`
                                    p-2 rounded-lg transition-all
                                    ${viewMode === 'tree'
                                        ? 'bg-white dark:bg-gray-600 text-blue-600 dark:text-blue-400 shadow-sm'
                                        : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'}
                                `}
                                title="Tree View"
                            >
                                <Network className="w-5 h-5" />
                            </button>
                            <button
                                onClick={() => setViewMode('list')}
                                className={`
                                    p-2 rounded-lg transition-all
                                    ${viewMode === 'list'
                                        ? 'bg-white dark:bg-gray-600 text-blue-600 dark:text-blue-400 shadow-sm'
                                        : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'}
                                `}
                                title="List View"
                            >
                                <List className="w-5 h-5" />
                            </button>
                        </div>
                    </div>

                    {/* Org Chart */}
                    {orgData && viewMode === 'tree' && (
                        <motion.div
                            key={selectedDepartment}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-lg overflow-hidden"
                        >
                            <div className="p-6 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-750">
                                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                                    {selectedDepartment} Department Structure
                                </h2>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                                    Click on employees with the expand icon to see their reports
                                </p>
                            </div>
                            <div className="p-6 overflow-x-auto">
                                <OrgTree data={orgData} department={selectedDepartment} />
                            </div>
                        </motion.div>
                    )}

                    {/* List View Placeholder */}
                    {viewMode === 'list' && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-lg p-12 text-center"
                        >
                            <List className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                                List View
                            </h3>
                            <p className="text-gray-500 dark:text-gray-400">
                                Switch to Tree View to see the organizational hierarchy
                            </p>
                        </motion.div>
                    )}

                    {!orgData && (
                        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-lg p-12 text-center">
                            <Building2 className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                                Select a Department
                            </h3>
                            <p className="text-gray-500 dark:text-gray-400">
                                Choose Accounts or HR to view the organizational structure
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </MainLayout>
    );
}
