'use client';

import React, { useState } from 'react';
import { Loader2, Download, AlertCircle, Lock, FileText, CheckCircle, Printer } from 'lucide-react';

export default function InterestedProspectsPage() {
    const [password, setPassword] = useState('');
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [data, setData] = useState<any[]>([]);

    const handleAccess = async () => {
        setIsLoading(true);
        setError('');
        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
            const response = await fetch(`${apiUrl}/landing/interested-people?password=${password}`);

            if (response.ok) {
                const result = await response.json();
                setData(result);
                setIsAuthenticated(true);
            } else {
                setError('Invalid password or unauthorized access.');
            }
        } catch (err) {
            setError('Failed to fetch data. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleDownload = async () => {
        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
            const url = `${apiUrl}/landing/interested-people/download?password=${password}`;

            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', 'interested_people.xlsx');
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } catch (err) {
            console.error(err);
            alert('Download failed');
        }
    };

    // Filter states
    const [searchTerm, setSearchTerm] = useState('');
    const [roleFilter, setRoleFilter] = useState('all');
    const [orgSizeFilter, setOrgSizeFilter] = useState('all');
    const [dateFilter, setDateFilter] = useState('all');

    if (!isAuthenticated) {
        return (
            <div className="flex items-center justify-center min-h-[60vh] p-4">
                <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
                    <div className="p-6 text-center border-b border-gray-200 dark:border-gray-700">
                        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 mb-4">
                            <Lock className="w-6 h-6" />
                        </div>
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Protected Access</h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Enter password to view prospect data</p>
                    </div>
                    <div className="p-6 space-y-4">
                        <div className="space-y-2">
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleAccess()}
                                placeholder="Enter access code..."
                                className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 outline-none transition-all"
                            />
                        </div>
                        {error && (
                            <div className="flex items-center gap-2 p-3 text-sm text-red-600 bg-red-50 dark:bg-red-900/20 dark:text-red-400 rounded-lg border border-red-200 dark:border-red-900/50">
                                <AlertCircle className="w-4 h-4 shrink-0" />
                                <span>{error}</span>
                            </div>
                        )}
                        <button
                            className="w-full flex items-center justify-center py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            onClick={handleAccess}
                            disabled={isLoading || !password}
                        >
                            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Access Data'}
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    // Filter Logic
    const filteredData = data.filter(item => {
        const name = item['Name'] || item['name'] || '';
        const email = item['Email'] || item['email'] || '';
        const role = item['Role'] || item['role'] || '';
        const orgSize = item['Org Strength'] || item['org_strength'] || '';

        const matchesSearch = name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            email.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesRole = roleFilter === 'all' || role === roleFilter;
        // Simple exact match for org size, could be improved with ranges
        const matchesOrgSize = orgSizeFilter === 'all' || orgSize === orgSizeFilter;

        let matchesDate = true;
        if (dateFilter !== 'all') {
            const dateStr = item['Created At'] || item['created_at'];
            if (dateStr) {
                const date = new Date(dateStr);
                const now = new Date();
                const diffTime = Math.abs(now.getTime() - date.getTime());
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

                if (dateFilter === 'today') {
                    matchesDate = diffDays <= 1;
                } else if (dateFilter === 'week') {
                    matchesDate = diffDays <= 7;
                } else if (dateFilter === 'month') {
                    matchesDate = diffDays <= 30;
                }
            }
        }

        return matchesSearch && matchesRole && matchesOrgSize && matchesDate;
    });

    // Unique values for filters
    const roles = Array.from(new Set(data.map(item => item['Role'] || item['role']))).filter(Boolean);
    const orgSizes = Array.from(new Set(data.map(item => item['Org Strength'] || item['org_strength']))).filter(Boolean);

    return (
        <div className="p-6 space-y-6 max-w-7xl mx-auto print:max-w-none print:p-0">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                        <FileText className="w-6 h-6 text-blue-600" />
                        Interested Prospects
                    </h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">
                        Viewing {filteredData.length} of {data.length} submissions
                    </p>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={handleDownload}
                        className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors shadow-sm"
                    >
                        <Download className="w-4 h-4" />
                        Download Excel
                    </button>
                    <button
                        onClick={() => window.print()}
                        className="flex items-center gap-2 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors shadow-sm"
                    >
                        <Printer className="w-4 h-4" />
                        Print / PDF
                    </button>
                </div>
            </div>

            {/* Print Header */}
            <div className="hidden print:block mb-6">
                <h1 className="text-2xl font-bold text-black mb-2">Interested Prospects Report</h1>
                <p className="text-gray-600">Generated on {new Date().toLocaleDateString()}</p>
            </div>

            {/* Filters */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm print:hidden">
                <input
                    type="text"
                    placeholder="Search by name or email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <select
                    value={roleFilter}
                    onChange={(e) => setRoleFilter(e.target.value)}
                    className="px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <option value="all">All Roles</option>
                    {roles.map((role: any) => (
                        <option key={role} value={role}>{role}</option>
                    ))}
                </select>
                <select
                    value={orgSizeFilter}
                    onChange={(e) => setOrgSizeFilter(e.target.value)}
                    className="px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <option value="all">All Organization Sizes</option>
                    {orgSizes.map((size: any) => (
                        <option key={size} value={size}>{size}</option>
                    ))}
                </select>
                <select
                    value={dateFilter}
                    onChange={(e) => setDateFilter(e.target.value)}
                    className="px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <option value="all">All Time</option>
                    <option value="today">Today</option>
                    <option value="week">Last 7 Days</option>
                    <option value="month">Last 30 Days</option>
                </select>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden print:shadow-none print:border-0">
                <div className="overflow-x-auto print:overflow-visible">
                    <table className="w-full text-sm text-left print:text-xs">
                        <thead className="text-xs text-gray-700 dark:text-gray-300 uppercase bg-gray-50 dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-700 print:bg-gray-100 print:text-black">
                            <tr>
                                <th className="px-6 py-3 font-medium print:px-2">Name</th>
                                <th className="px-6 py-3 font-medium print:px-2">Email</th>
                                <th className="px-6 py-3 font-medium print:px-2">Phone</th>
                                <th className="px-6 py-3 font-medium print:px-2">Organization</th>
                                <th className="px-6 py-3 font-medium print:px-2">Role</th>
                                <th className="px-6 py-3 font-medium print:px-2">Date</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 dark:divide-gray-700 print:divide-gray-300">
                            {filteredData.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="px-6 py-8 text-center text-gray-500 dark:text-gray-400">
                                        No matching records found.
                                    </td>
                                </tr>
                            ) : (
                                filteredData.map((row, index) => (
                                    <tr key={index} className="bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors print:bg-white">
                                        <td className="px-6 py-4 font-medium text-gray-900 dark:text-white print:px-2 print:text-black">
                                            {row['Name'] || row['name']}
                                        </td>
                                        <td className="px-6 py-4 text-gray-600 dark:text-gray-300 print:px-2 print:text-black">
                                            {row['Email'] || row['email']}
                                        </td>
                                        <td className="px-6 py-4 text-gray-600 dark:text-gray-300 print:px-2 print:text-black">
                                            {row['Phone'] || row['phone'] || row['phone_number']}
                                        </td>
                                        <td className="px-6 py-4 text-gray-600 dark:text-gray-300 print:px-2 print:text-black">
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 print:bg-transparent print:p-0 print:text-black">
                                                {row['Org Strength'] || row['org_strength']}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-gray-600 dark:text-gray-300 print:px-2 print:text-black">
                                            {row['Role'] || row['role']}
                                        </td>
                                        <td className="px-6 py-4 text-gray-500 dark:text-gray-400 whitespace-nowrap print:px-2 print:text-black">
                                            {row['Created At'] || row['created_at']}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
            {/* Print Footer */}
            <div className="hidden print:block mt-8 text-xs text-gray-500 text-center">
                &copy; {new Date().getFullYear()} Karyam.ai - Confidential
            </div>
        </div>
    );
}
