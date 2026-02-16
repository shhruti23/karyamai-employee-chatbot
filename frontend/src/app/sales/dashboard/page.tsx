'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
    Users, TrendingUp, DollarSign, Target,
    ArrowUpRight, ArrowDownRight, Calendar,
    MessageSquare, Phone, Mail
} from 'lucide-react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
    BarChart, Bar, Legend, PieChart, Pie, Cell
} from 'recharts';

// Mock Data
const stats = [
    { title: 'Total Prospects', value: '1,234', change: '+12.5%', isPositive: true, icon: Users, color: 'blue' },
    { title: 'Active Leads', value: '856', change: '+8.2%', isPositive: true, icon: Target, color: 'green' },
    { title: 'Conversion Rate', value: '3.2%', change: '-0.4%', isPositive: false, icon: TrendingUp, color: 'purple' },
    { title: 'Pipeline Value', value: '$45.2k', change: '+15.3%', isPositive: true, icon: DollarSign, color: 'orange' },
];

const revenueData = [
    { month: 'Jan', revenue: 45000, target: 40000 },
    { month: 'Feb', revenue: 52000, target: 45000 },
    { month: 'Mar', revenue: 49000, target: 45000 },
    { month: 'Apr', revenue: 63000, target: 50000 },
    { month: 'May', revenue: 58000, target: 50000 },
    { month: 'Jun', revenue: 71000, target: 55000 },
];

const recentLeads = [
    { id: 1, name: 'TechCorp Solutions', contact: 'John Smith', status: 'New', value: '$12,000', source: 'Website' },
    { id: 2, name: 'Global Industries', contact: 'Sarah Johnson', status: 'Negotiation', value: '$25,000', source: 'Referral' },
    { id: 3, name: 'StartUp Inc', contact: 'Mike Brown', status: 'In Progress', value: '$8,500', source: 'LinkedIn' },
    { id: 4, name: 'Alpha Agency', contact: 'Emily Davis', status: 'New', value: '$15,000', source: 'Website' },
];

export default function SalesDashboard() {
    return (
        <div className="p-6 space-y-6 max-w-7xl mx-auto">
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Sales Dashboard</h1>
                    <p className="text-gray-500 dark:text-gray-400">Overview of sales performance and pipeline</p>
                </div>
                <div className="flex gap-3">
                    <button className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                        Download Report
                    </button>
                    <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors">
                        Add New Lead
                    </button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm"
                    >
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{stat.title}</p>
                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-2">{stat.value}</h3>
                            </div>
                            <div className={`p-3 rounded-lg bg-${stat.color}-50 dark:bg-${stat.color}-900/20`}>
                                <stat.icon className={`w-5 h-5 text-${stat.color}-600 dark:text-${stat.color}-400`} />
                            </div>
                        </div>
                        <div className="flex items-center mt-4">
                            {stat.isPositive ? (
                                <ArrowUpRight className="w-4 h-4 text-green-500 mr-1" />
                            ) : (
                                <ArrowDownRight className="w-4 h-4 text-red-500 mr-1" />
                            )}
                            <span className={`text-sm font-medium ${stat.isPositive ? 'text-green-500' : 'text-red-500'}`}>
                                {stat.change}
                            </span>
                            <span className="text-sm text-gray-500 dark:text-gray-400 ml-2">vs last month</span>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Revenue Chart */}
                <div className="lg:col-span-2 bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Revenue Overview</h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={revenueData}>
                                <defs>
                                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                <XAxis dataKey="month" axisLine={false} tickLine={false} />
                                <YAxis axisLine={false} tickLine={false} />
                                <RechartsTooltip
                                    contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e5e7eb' }}
                                />
                                <Area type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorRevenue)" />
                                <Area type="monotone" dataKey="target" stroke="#9ca3af" strokeWidth={2} strokeDasharray="5 5" fill="none" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Recent Leads */}
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Recent Leads</h3>
                    <div className="space-y-4">
                        {recentLeads.map((lead) => (
                            <div key={lead.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                                <div>
                                    <h4 className="font-medium text-gray-900 dark:text-white">{lead.name}</h4>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">{lead.contact}</p>
                                </div>
                                <div className="text-right">
                                    <p className="font-medium text-gray-900 dark:text-white">{lead.value}</p>
                                    <span className={`text-xs px-2 py-1 rounded-full ${lead.status === 'New' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300' :
                                        lead.status === 'Negotiation' ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300' :
                                            'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'
                                        }`}>
                                        {lead.status}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="w-full mt-6 py-2 text-sm text-blue-600 hover:text-blue-700 font-medium">
                        View All Leads
                    </button>
                </div>
            </div>
        </div>
    );
}
