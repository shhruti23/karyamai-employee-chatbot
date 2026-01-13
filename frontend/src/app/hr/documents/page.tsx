'use client';

import React from 'react';
import { FileText, Download, Upload } from 'lucide-react';

const documents = [
    { id: 1, name: 'Employee Handbook 2026.pdf', category: 'Policy', size: '2.4 MB', date: 'Jan 10, 2026' },
    { id: 2, name: 'Health Insurance Benefits.pdf', category: 'Benefits', size: '1.2 MB', date: 'Jan 05, 2026' },
    { id: 3, name: 'Holiday Calendar 2026.pdf', category: 'General', size: '0.5 MB', date: 'Dec 20, 2025' },
    { id: 4, name: 'Anti-Harassment Policy.pdf', category: 'Compliance', size: '1.8 MB', date: 'Jan 12, 2026' },
];

export default function DocumentsPage() {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Documents & Policy</h1>
                <button className="flex items-center space-x-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors">
                    <Upload className="w-4 h-4" />
                    <span>Upload Document</span>
                </button>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 dark:bg-gray-900/50 text-gray-500 dark:text-gray-400 text-xs uppercase font-semibold">
                        <tr>
                            <th className="px-6 py-4">Name</th>
                            <th className="px-6 py-4">Category</th>
                            <th className="px-6 py-4">Size</th>
                            <th className="px-6 py-4">Upload Date</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                        {documents.map((doc) => (
                            <tr key={doc.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                                <td className="px-6 py-4">
                                    <div className="flex items-center space-x-3">
                                        <FileText className="w-5 h-5 text-gray-400" />
                                        <span className="font-medium text-gray-900 dark:text-white">{doc.name}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-300">
                                    <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded text-xs">{doc.category}</span>
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">{doc.size}</td>
                                <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">{doc.date}</td>
                                <td className="px-6 py-4 text-right">
                                    <button className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors">
                                        <Download className="w-4 h-4" />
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
