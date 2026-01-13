'use client';

import React from 'react';
import { MainLayout } from '@/components/MainLayout';
import { Clock, Calendar as CalendarIcon, FileText, ArrowRight, Sun, AlertCircle } from 'lucide-react';

export default function TimeAbsencePage() {
    const weekDays = [
        { day: 'Mon', date: 'Jan 05', hours: '8:00' },
        { day: 'Tue', date: 'Jan 06', hours: '8:00' },
        { day: 'Wed', date: 'Jan 07', hours: '8:00' },
        { day: 'Thu', date: 'Jan 08', hours: '4:30' },
        { day: 'Fri', date: 'Jan 09', hours: '-' },
    ];

    return (
        <MainLayout>
            <div className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-900 transition-colors duration-300 p-8">
                <div className="max-w-7xl mx-auto space-y-8">

                    {/* Header */}
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Time & Absence</h1>
                        <p className="text-gray-500 mt-1">Manage your timesheets and leave requests.</p>
                    </div>

                    {/* Quick Actions & Balances */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Balance Card 1 */}
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm flex items-center justify-between group">
                            <div>
                                <p className="text-gray-500 text-sm font-medium">PTO Available</p>
                                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mt-1">124 hrs</h2>
                                <p className="text-green-600 text-xs mt-1 font-medium">+8 hrs this pay period</p>
                            </div>
                            <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                                <Sun className="w-6 h-6" />
                            </div>
                        </div>

                        {/* Balance Card 2 */}
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm flex items-center justify-between group">
                            <div>
                                <p className="text-gray-500 text-sm font-medium">Sick Leave</p>
                                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mt-1">40 hrs</h2>
                                <p className="text-gray-400 text-xs mt-1">Resets Jan 1st</p>
                            </div>
                            <div className="w-12 h-12 bg-red-50 dark:bg-red-900/20 rounded-full flex items-center justify-center text-red-600 dark:text-red-400 group-hover:scale-110 transition-transform">
                                <AlertCircle className="w-6 h-6" />
                            </div>
                        </div>

                        {/* Action Card */}
                        <button className="bg-blue-600 hover:bg-blue-700 text-white p-6 rounded-xl shadow-lg transition-all flex flex-col justify-between text-left group">
                            <div>
                                <h3 className="font-bold text-lg mb-1">Request Time Off</h3>
                                <p className="text-blue-100 text-sm opacity-90">Plan your next vacation or appointment.</p>
                            </div>
                            <div className="flex items-center gap-2 mt-4 font-semibold group-hover:translate-x-1 transition-transform">
                                Start Request <ArrowRight className="w-4 h-4" />
                            </div>
                        </button>
                    </div>

                    {/* Timesheet Section */}
                    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
                        <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                                <Clock className="w-5 h-5 text-blue-500" />
                                Current Timesheet
                                <span className="text-sm font-normal text-gray-400 ml-2">(Jan 05 - Jan 11)</span>
                            </h2>
                            <button className="text-blue-600 font-medium hover:text-blue-700 text-sm">View History</button>
                        </div>

                        <div className="p-6">
                            <div className="grid grid-cols-5 gap-4">
                                {weekDays.map((day, idx) => (
                                    <div key={idx} className="bg-gray-50 dark:bg-gray-900/50 rounded-xl p-4 text-center border border-gray-100 dark:border-gray-800">
                                        <p className="text-xs text-gray-500 uppercase font-bold tracking-wide mb-1">{day.day}</p>
                                        <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">{day.date}</p>
                                        <div className={`
                                    text-xl font-bold font-mono py-2 rounded-lg 
                                    ${day.hours === '-' ? 'text-gray-300 dark:text-gray-600 bg-gray-100 dark:bg-gray-800' : 'text-blue-600 bg-white dark:bg-gray-800 shadow-sm group-hover:shadow-md'}
                                `}>
                                            {day.hours}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="p-4 bg-gray-50 dark:bg-gray-900/30 border-t border-gray-200 dark:border-gray-700 flex justify-end gap-3">
                            <button className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium text-sm">Save Draft</button>
                            <button className="px-6 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 shadow-sm">Submit for Approval</button>
                        </div>
                    </div>

                </div>
            </div>
        </MainLayout>
    );
}
