'use client';

import React, { useState } from 'react';
import { Search, Filter, Mail, Phone, MapPin, MoreHorizontal, UserCheck, UserX, Award } from 'lucide-react';

const EMPLOYEES = [
    {
        id: 1,
        name: 'Alex Chen',
        role: 'Senior Accountant',
        department: 'Accounts',
        email: 'alex.chen@karyam.ai',
        phone: '+1 555-0201',
        location: 'New York, USA',
        status: 'Active',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop'
    },
    {
        id: 2,
        name: 'Maria Garcia',
        role: 'Financial Analyst',
        department: 'Accounts',
        email: 'maria.garcia@karyam.ai',
        phone: '+1 555-0202',
        location: 'London, UK',
        status: 'Active',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop'
    },
    {
        id: 3,
        name: 'John Krasinski',
        role: 'Recruitment Specialist',
        department: 'HR',
        email: 'john.krasinski@karyam.ai',
        phone: '+1 555-0203',
        location: 'Scranton, PA',
        status: 'Active',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop'
    },
    {
        id: 4,
        name: 'Jenna Fischer',
        role: 'HR Generalist',
        department: 'HR',
        email: 'jenna.fischer@karyam.ai',
        phone: '+1 555-0204',
        location: 'Scranton, PA',
        status: 'On Leave',
        avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop'
    },
    // Add more dummy data as needed
];

export default function EmployeesPage() {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredEmployees = EMPLOYEES.filter(emp =>
        emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.department.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Employee Directory</h1>
                    <p className="text-gray-500 dark:text-gray-400">Manage all organization employees</p>
                </div>
                <div className="flex items-center space-x-3 w-full sm:w-auto">
                    <div className="relative flex-1 sm:flex-none">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <input
                            type="text"
                            placeholder="Search employees..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full sm:w-64 pl-10 pr-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                        />
                    </div>
                    <button className="p-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                        <Filter className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredEmployees.map((employee) => (
                    <div key={employee.id} className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-all group relative">
                        <div className="absolute top-4 right-4">
                            <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                                <MoreHorizontal className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="flex flex-col items-center text-center space-y-3">
                            <div className="relative">
                                <img src={employee.avatar} alt={employee.name} className="w-20 h-20 rounded-full object-cover shadow-lg group-hover:scale-105 transition-transform duration-300" />
                                <span className={`absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-white dark:border-gray-800 
                                    ${employee.status === 'Active' ? 'bg-emerald-500' : 'bg-yellow-500'}`}
                                    title={employee.status}
                                ></span>
                            </div>

                            <div>
                                <h3 className="font-bold text-gray-900 dark:text-white text-lg">{employee.name}</h3>
                                <p className="text-blue-600 dark:text-blue-400 text-sm font-medium">{employee.role}</p>
                                <p className="text-gray-500 dark:text-gray-400 text-xs mt-1">{employee.department}</p>
                            </div>
                        </div>

                        <div className="mt-6 space-y-3 pt-6 border-t border-gray-100 dark:border-gray-700">
                            <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                                <Mail className="w-4 h-4 mr-3 text-gray-400" />
                                <span className="truncate">{employee.email}</span>
                            </div>
                            <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                                <Phone className="w-4 h-4 mr-3 text-gray-400" />
                                <span>{employee.phone}</span>
                            </div>
                            <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                                <MapPin className="w-4 h-4 mr-3 text-gray-400" />
                                <span>{employee.location}</span>
                            </div>
                        </div>

                        <div className="mt-6 flex space-x-2">
                            <button className="flex-1 flex items-center justify-center space-x-2 py-2 px-3 bg-gray-50 dark:bg-gray-700/50 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 rounded-lg text-xs font-medium transition-colors">
                                <Award className="w-3.5 h-3.5" />
                                <span>Promote</span>
                            </button>
                            <button className="flex-1 flex items-center justify-center space-x-2 py-2 px-3 bg-gray-50 dark:bg-gray-700/50 hover:bg-red-50 dark:hover:bg-red-900/20 text-gray-600 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 rounded-lg text-xs font-medium transition-colors">
                                <UserX className="w-3.5 h-3.5" />
                                <span>Terminate</span>
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
