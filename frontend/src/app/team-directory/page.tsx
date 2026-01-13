'use client';

import React, { useState } from 'react';
import { MainLayout } from '@/components/MainLayout';
import { Search, Mail, Phone, MessageSquare, Filter, Building2, MapPin } from 'lucide-react';
import { Avatar } from '@/components/ui/Avatar';
import Link from 'next/link';

interface Employee {
    id: string;
    name: string;
    role: string;
    department: string;
    email: string;
    phone: string;
    location: string;
    avatar: string;
    status: 'online' | 'offline' | 'busy' | 'away';
}

const employees: Employee[] = [
    {
        id: '1',
        name: 'Alex Chen',
        role: 'Senior Software Engineer',
        department: 'Engineering',
        email: 'alex.chen@karyamai.com',
        phone: '+1 (555) 123-4567',
        location: 'San Francisco, CA',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
        status: 'online'
    },
    {
        id: '2',
        name: 'Maria Garcia',
        role: 'Product Manager',
        department: 'Product',
        email: 'maria.garcia@karyamai.com',
        phone: '+1 (555) 234-5678',
        location: 'New York, NY',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
        status: 'busy'
    },
    {
        id: '3',
        name: 'James Wilson',
        role: 'UX Designer',
        department: 'Design',
        email: 'james.wilson@karyamai.com',
        phone: '+1 (555) 345-6789',
        location: 'Remote',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
        status: 'away'
    },
    {
        id: '4',
        name: 'Sarah Johnson',
        role: 'Head of People',
        department: 'HR',
        email: 'sarah.j@karyamai.com',
        phone: '+1 (555) 456-7890',
        location: 'London, UK',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
        status: 'online'
    },
    {
        id: '5',
        name: 'Michael Chang',
        role: 'Backend Developer',
        department: 'Engineering',
        email: 'michael.c@karyamai.com',
        phone: '+1 (555) 567-8901',
        location: 'San Francisco, CA',
        avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=200&h=200&fit=crop',
        status: 'online'
    },
    {
        id: '6',
        name: 'Priya Patel',
        role: 'Marketing Specialist',
        department: 'Marketing',
        email: 'priya.p@karyamai.com',
        phone: '+1 (555) 678-9012',
        location: 'Mumbai, IN',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop',
        status: 'offline'
    },
    {
        id: '7',
        name: 'David Kim',
        role: 'DevOps Engineer',
        department: 'Engineering',
        email: 'david.k@karyamai.com',
        phone: '+1 (555) 789-0123',
        location: 'Austin, TX',
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop',
        status: 'busy'
    },
    {
        id: '8',
        name: 'Emma Watson',
        role: 'Customer Success',
        department: 'Sales',
        email: 'emma.w@karyamai.com',
        phone: '+1 (555) 890-1234',
        location: 'San Francisco, CA',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop',
        status: 'online'
    }
];

const departments = ['All', 'Engineering', 'Product', 'Design', 'HR', 'Marketing', 'Sales'];

export default function TeamDirectoryPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedDept, setSelectedDept] = useState('All');

    const filteredEmployees = employees.filter(emp => {
        const matchesSearch = emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            emp.role.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesDept = selectedDept === 'All' || emp.department === selectedDept;
        return matchesSearch && matchesDept;
    });

    return (
        <MainLayout>
            <div className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-900 transition-colors duration-300 p-8">
                <div className="max-w-7xl mx-auto space-y-8">

                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Team Directory</h1>
                            <p className="text-gray-500 mt-2">Find and connect with your {employees.length} colleagues.</p>
                        </div>

                        <div className="flex items-center gap-3">
                            <button className="flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors shadow-sm">
                                <Filter className="w-4 h-4" />
                                <span>Filter</span>
                            </button>
                            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl font-medium shadow-sm transition-colors">
                                Download Directory
                            </button>
                        </div>
                    </div>

                    {/* Controls */}
                    <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm flex flex-col md:flex-row gap-4 items-center">
                        <div className="relative flex-1 w-full">
                            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search by name, role, or ID..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                            />
                        </div>

                        <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 custom-scrollbar">
                            {departments.map(dept => (
                                <button
                                    key={dept}
                                    onClick={() => setSelectedDept(dept)}
                                    className={`
                                px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors
                                ${selectedDept === dept
                                            ? 'bg-blue-600 text-white'
                                            : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'}
                            `}
                                >
                                    {dept}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredEmployees.map(emp => (
                            <div key={emp.id} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center group relative overflow-hidden">
                                {/* Status Indicator */}
                                <div className={`absolute top-4 right-4 w-3 h-3 rounded-full border-2 border-white dark:border-gray-800 ${emp.status === 'online' ? 'bg-green-500' :
                                        emp.status === 'busy' ? 'bg-red-500' :
                                            emp.status === 'away' ? 'bg-yellow-500' : 'bg-gray-400'
                                    }`} />

                                <Avatar
                                    src={emp.avatar}
                                    alt={emp.name}
                                    className="w-24 h-24 rounded-full mb-4 border-4 border-gray-50 dark:border-gray-700 group-hover:scale-105 transition-transform duration-300"
                                    size="lg"
                                />

                                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">{emp.name}</h3>
                                <p className="text-blue-600 dark:text-blue-400 text-sm font-medium mb-3">{emp.role}</p>

                                <div className="w-full space-y-2 mb-6">
                                    <div className="flex items-center justify-center text-gray-500 text-xs gap-1.5">
                                        <Building2 className="w-3.5 h-3.5" />
                                        <span>{emp.department}</span>
                                    </div>
                                    <div className="flex items-center justify-center text-gray-500 text-xs gap-1.5">
                                        <MapPin className="w-3.5 h-3.5" />
                                        <span>{emp.location}</span>
                                    </div>
                                </div>

                                <div className="mt-auto flex gap-2 w-full">
                                    <Link href="/communication" className="flex-1">
                                        <button className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors text-sm font-medium">
                                            <MessageSquare className="w-4 h-4" />
                                            Messages
                                        </button>
                                    </Link>
                                    <button className="p-2 border border-gray-200 dark:border-gray-700 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors" title={emp.email}>
                                        <Mail className="w-4 h-4" />
                                    </button>
                                    <button className="p-2 border border-gray-200 dark:border-gray-700 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors" title={emp.phone}>
                                        <Phone className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {filteredEmployees.length === 0 && (
                        <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-xl border border-dashed border-gray-300 dark:border-gray-700">
                            <p className="text-gray-500">No employees found matching your search.</p>
                        </div>
                    )}
                </div>
            </div>
        </MainLayout>
    );
}
