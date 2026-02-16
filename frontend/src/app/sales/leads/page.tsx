'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
    Users, Briefcase, DollarSign, Bell, Search,
    Filter, Plus, MoreHorizontal, Phone, Mail, Calendar
} from 'lucide-react';

const leads = [
    {
        id: 1,
        name: 'John Smith',
        company: 'TechCorp Solutions',
        email: 'john.smith@techcorp.com',
        phone: '+1 (555) 123-4567',
        status: 'New',
        value: '$12,000',
        lastContact: '2 days ago',
        avatar: 'https://ui-avatars.com/api/?name=John+Smith&background=2563eb&color=fff'
    },
    {
        id: 2,
        name: 'Sarah Johnson',
        company: 'Global Industries',
        email: 's.johnson@global.com',
        phone: '+1 (555) 987-6543',
        status: 'Contacted',
        value: '$25,000',
        lastContact: '1 week ago',
        avatar: 'https://ui-avatars.com/api/?name=Sarah+Johnson&background=16a34a&color=fff'
    },
    {
        id: 3,
        name: 'Michael Brown',
        company: 'StartUp Inc',
        email: 'm.brown@startup.io',
        phone: '+1 (555) 456-7890',
        status: 'Qualified',
        value: '$8,500',
        lastContact: '3 days ago',
        avatar: 'https://ui-avatars.com/api/?name=Michael+Brown&background=ea580c&color=fff'
    },
    {
        id: 4,
        name: 'Emily Davis',
        company: 'Alpha Agency',
        email: 'emily.d@alpha.com',
        phone: '+1 (555) 234-5678',
        status: 'New',
        value: '$15,000',
        lastContact: 'Just now',
        avatar: 'https://ui-avatars.com/api/?name=Emily+Davis&background=9333ea&color=fff'
    },
    {
        id: 5,
        name: 'David Wilson',
        company: 'Beta Corp',
        email: 'david.w@betacorp.com',
        phone: '+1 (555) 876-5432',
        status: 'Proposal',
        value: '$42,000',
        lastContact: '5 days ago',
        avatar: 'https://ui-avatars.com/api/?name=David+Wilson&background=db2777&color=fff'
    }
];

export default function LeadsPage() {
    return (
        <div className="p-6 space-y-6 max-w-7xl mx-auto">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Leads Management</h1>
                    <p className="text-gray-500 dark:text-gray-400">Track and manage your potential customers</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors">
                    <Plus className="w-5 h-5" />
                    Add Lead
                </button>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search leads..."
                        className="w-full pl-10 pr-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500/50 outline-none transition-all"
                    />
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                    <Filter className="w-5 h-5 text-gray-500" />
                    <span>Filter</span>
                </button>
            </div>

            {/* Leads List */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
                <table className="w-full text-sm text-left">
                    <thead className="text-xs text-gray-700 dark:text-gray-300 uppercase bg-gray-50 dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-700">
                        <tr>
                            <th className="px-6 py-4 font-medium">Name & Company</th>
                            <th className="px-6 py-4 font-medium">Contact Info</th>
                            <th className="px-6 py-4 font-medium">Status</th>
                            <th className="px-6 py-4 font-medium">Est. Value</th>
                            <th className="px-6 py-4 font-medium">Last Contact</th>
                            <th className="px-6 py-4 font-medium text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                        {leads.map((lead) => (
                            <tr key={lead.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <img src={lead.avatar} alt={lead.name} className="w-10 h-10 rounded-full" />
                                        <div>
                                            <p className="font-medium text-gray-900 dark:text-white">{lead.name}</p>
                                            <p className="text-xs text-gray-500 dark:text-gray-400">{lead.company}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                                            <Mail className="w-3 h-3" />
                                            <span>{lead.email}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                                            <Phone className="w-3 h-3" />
                                            <span>{lead.phone}</span>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${lead.status === 'New' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300' :
                                            lead.status === 'Contacted' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300' :
                                                lead.status === 'Qualified' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300' :
                                                    'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300'
                                        }`}>
                                        {lead.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                                    {lead.value}
                                </td>
                                <td className="px-6 py-4 text-gray-500 dark:text-gray-400">
                                    {lead.lastContact}
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                                        <MoreHorizontal className="w-5 h-5 text-gray-500" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
