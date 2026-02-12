
'use client';

import React, { useState, useEffect } from 'react';
import { MainLayout } from '@/components/MainLayout';
import { AttendanceWidget } from '@/components/AttendanceWidget';
import { attendanceApi, Attendance } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import { Calendar, User, Users, Briefcase } from 'lucide-react';

export default function AttendancePage() {
    const { user } = useAuth();
    const [history, setHistory] = useState<Attendance[]>([]);
    const [teamHistory, setTeamHistory] = useState<Attendance[]>([]);
    const [orgHistory, setOrgHistory] = useState<Attendance[]>([]);
    const [activeTab, setActiveTab] = useState<'my' | 'team' | 'org'>('my');
    const [isLoading, setIsLoading] = useState(true);

    const isManager = user?.role === 'manager';
    const isHR = user?.department === 'HR' || user?.role === 'admin';

    useEffect(() => {
        fetchData();
    }, [activeTab]);

    const fetchData = async () => {
        setIsLoading(true);
        try {
            if (activeTab === 'my') {
                const res = await attendanceApi.getHistory();
                if (res.data) setHistory(res.data);
            } else if (activeTab === 'team' && isManager) {
                const res = await attendanceApi.getTeamAttendance();
                if (res.data) setTeamHistory(res.data);
            } else if (activeTab === 'org' && isHR) {
                const res = await attendanceApi.getOrgAttendance();
                if (res.data) setOrgHistory(res.data);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    const StatusBadge = ({ status }: { status: string }) => {
        const colors: Record<string, string> = {
            Present: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
            Absent: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
            OnLeave: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
            HalfDay: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400'
        };
        return (
            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${colors[status] || 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'}`}>
                {status}
            </span>
        );
    };

    return (
        <MainLayout>
            <div className="p-8 space-y-8 bg-gray-50 min-h-screen dark:bg-gray-900 transition-colors">
                <div className="flex flex-col md:flex-row gap-6 items-start">
                    <div className="flex-1">
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Attendance</h1>
                        <p className="text-gray-500 mt-2">Track your work hours and history.</p>

                        {/* Tabs */}
                        <div className="flex space-x-2 mt-8 bg-white dark:bg-gray-800 p-1.5 rounded-xl w-fit shadow-sm border border-gray-200 dark:border-gray-700">
                            <button
                                onClick={() => setActiveTab('my')}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'my' ? 'bg-blue-600 text-white shadow-md' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-700/50'
                                    }`}
                            >
                                <div className="flex items-center gap-2">
                                    <User className="w-4 h-4" /> My Attendance
                                </div>
                            </button>
                            {isManager && (
                                <button
                                    onClick={() => setActiveTab('team')}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'team' ? 'bg-blue-600 text-white shadow-md' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-700/50'
                                        }`}
                                >
                                    <div className="flex items-center gap-2">
                                        <Users className="w-4 h-4" /> Team View
                                    </div>
                                </button>
                            )}
                            {isHR && (
                                <button
                                    onClick={() => setActiveTab('org')}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'org' ? 'bg-blue-600 text-white shadow-md' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-700/50'
                                        }`}
                                >
                                    <div className="flex items-center gap-2">
                                        <Briefcase className="w-4 h-4" /> Organization
                                    </div>
                                </button>
                            )}
                        </div>
                    </div>

                    <div className="w-full md:w-96">
                        <AttendanceWidget />
                    </div>
                </div>

                {/* Content */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden min-h-[400px]">
                    {isLoading ? (
                        <div className="flex flex-col items-center justify-center h-64 text-gray-500">
                            <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                            Loading attendance data...
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm text-gray-600 dark:text-gray-300">
                                <thead className="bg-gray-50 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-700">
                                    <tr>
                                        <th className="px-6 py-4 font-semibold text-gray-900 dark:text-white">Date</th>
                                        {activeTab !== 'my' && <th className="px-6 py-4 font-semibold text-gray-900 dark:text-white">Employee</th>}
                                        <th className="px-6 py-4 font-semibold text-gray-900 dark:text-white">Clock In</th>
                                        <th className="px-6 py-4 font-semibold text-gray-900 dark:text-white">Clock Out</th>
                                        <th className="px-6 py-4 font-semibold text-gray-900 dark:text-white">Total Hours</th>
                                        <th className="px-6 py-4 font-semibold text-gray-900 dark:text-white">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 dark:divide-gray-700/50">
                                    {(activeTab === 'my' ? history : activeTab === 'team' ? teamHistory : orgHistory).map((record) => (
                                        <tr key={record.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                                            <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                                                {new Date(record.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
                                            </td>
                                            {activeTab !== 'my' && (
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 flex items-center justify-center text-xs font-bold ring-2 ring-white dark:ring-gray-800">
                                                            {record.employee_name.charAt(0)}
                                                        </div>
                                                        <span className="font-medium text-gray-900 dark:text-white">{record.employee_name}</span>
                                                    </div>
                                                </td>
                                            )}
                                            <td className="px-6 py-4">
                                                {new Date(record.clock_in).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </td>
                                            <td className="px-6 py-4">
                                                {record.clock_out ? new Date(record.clock_out).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : <span className="text-gray-400">-</span>}
                                            </td>
                                            <td className="px-6 py-4 font-mono font-medium text-blue-600 dark:text-blue-400">
                                                {record.total_hours > 0 ? `${record.total_hours} hrs` : '-'}
                                            </td>
                                            <td className="px-6 py-4">
                                                <StatusBadge status={record.status} />
                                            </td>
                                        </tr>
                                    ))}
                                    {(activeTab === 'my' ? history : activeTab === 'team' ? teamHistory : orgHistory).length === 0 && (
                                        <tr>
                                            <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                                                <div className="flex flex-col items-center justify-center">
                                                    <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-full mb-3">
                                                        <Calendar className="w-6 h-6 text-gray-400" />
                                                    </div>
                                                    <p>No attendance records found for this period.</p>
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </MainLayout>
    );
}

