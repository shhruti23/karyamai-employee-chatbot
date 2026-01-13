'use client';

import React from 'react';
import { Star, TrendingUp, Calendar, CheckCircle } from 'lucide-react';

const reviews = [
    { id: 1, employee: 'Alex Chen', role: 'Senior Accountant', rating: 4.5, lastReview: 'Dec 2025', status: 'Completed' },
    { id: 2, employee: 'Maria Garcia', role: 'Financial Analyst', rating: 4.8, lastReview: 'Dec 2025', status: 'Completed' },
    { id: 3, employee: 'John Krasinski', role: 'Recruitment Specialist', rating: 4.2, lastReview: 'Jan 2026', status: 'Pending Review' },
];

export default function PerformancePage() {
    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Performance Management</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
                    <div className="flex items-center space-x-3 mb-2">
                        <div className="p-2 bg-yellow-100 dark:bg-yellow-900/20 text-yellow-600 rounded-lg">
                            <Star className="w-5 h-5" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Avg Rating</h3>
                    </div>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white">4.5<span className="text-sm text-gray-500 font-normal">/5.0</span></p>
                </div>
                <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
                    <div className="flex items-center space-x-3 mb-2">
                        <div className="p-2 bg-blue-100 dark:bg-blue-900/20 text-blue-600 rounded-lg">
                            <TrendingUp className="w-5 h-5" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Review Cycle</h3>
                    </div>
                    <p className="text-xl font-bold text-gray-900 dark:text-white">Q1 2026<span className="block text-sm text-gray-500 font-normal">In Progress</span></p>
                </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 dark:bg-gray-900/50 text-gray-500 dark:text-gray-400 text-xs uppercase font-semibold">
                        <tr>
                            <th className="px-6 py-4">Employee</th>
                            <th className="px-6 py-4">Role</th>
                            <th className="px-6 py-4">Last Rating</th>
                            <th className="px-6 py-4">Review Date</th>
                            <th className="px-6 py-4">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                        {reviews.map((review) => (
                            <tr key={review.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                                <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{review.employee}</td>
                                <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">{review.role}</td>
                                <td className="px-6 py-4 text-sm text-gray-900 dark:text-white font-semibold flex items-center">
                                    <Star className="w-4 h-4 text-yellow-400 mr-1 fill-current" />
                                    {review.rating}
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">{review.lastReview}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 text-xs font-medium rounded-full 
                                        ${review.status === 'Completed' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' :
                                            'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400'}`}>
                                        {review.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
