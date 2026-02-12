
'use client';

import React, { useState, useEffect } from 'react';
import { Clock, LogIn, LogOut } from 'lucide-react';
import { attendanceApi, AttendanceStatus } from '@/lib/api';

export function AttendanceWidget() {
    const [status, setStatus] = useState<AttendanceStatus | null>(null);
    const [loading, setLoading] = useState(true);
    const [elapsed, setElapsed] = useState(0);

    useEffect(() => {
        fetchStatus();
    }, []);

    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (status?.is_clocked_in && status.record?.clock_in) {
            const startTime = new Date(status.record.clock_in).getTime();

            const updateTimer = () => {
                const now = new Date().getTime();
                setElapsed(Math.floor((now - startTime) / 1000));
            };

            updateTimer(); // Initial call
            interval = setInterval(updateTimer, 1000);
        } else {
            setElapsed(0);
        }
        return () => clearInterval(interval);
    }, [status]);

    const fetchStatus = async () => {
        try {
            const res = await attendanceApi.getStatus();
            if (res.data) setStatus(res.data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const handleClockIn = async () => {
        setLoading(true);
        try {
            await attendanceApi.clockIn();
            await fetchStatus();
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const handleClockOut = async () => {
        setLoading(true);
        try {
            await attendanceApi.clockOut();
            await fetchStatus();
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const formatTime = (seconds: number) => {
        const h = Math.floor(seconds / 3600);
        const m = Math.floor((seconds % 3600) / 60);
        const s = seconds % 60;
        return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    if (loading && !status) return <div className="animate-pulse h-48 bg-gray-100 rounded-xl"></div>;

    return (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm relative overflow-hidden group">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl -mr-16 -mt-16 transition-all group-hover:bg-blue-500/10"></div>

            <div className="relative z-10">
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                            <Clock className="w-5 h-5 text-blue-500" />
                            Attendance
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                            {new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
                        </p>
                    </div>
                    {status?.is_clocked_in && (
                        <span className="px-3 py-1 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 text-xs font-semibold rounded-full flex items-center gap-1">
                            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                            Clocked In
                        </span>
                    )}
                </div>

                <div className="flex flex-col items-center justify-center py-6 mb-2">
                    <div className="text-5xl font-mono font-bold text-gray-900 dark:text-white tracking-widest tabular-nums">
                        {status?.is_clocked_in ? formatTime(elapsed) : '00:00:00'}
                    </div>
                    <p className="text-sm text-gray-500 mt-2 font-medium">
                        {status?.is_clocked_in ? 'You are currently working' : 'Ready to start your day?'}
                    </p>
                </div>

                <div className="mt-4">
                    {!status?.is_clocked_in ? (
                        status?.record?.clock_out ? (
                            <div className="text-center p-4 bg-gray-50 dark:bg-gray-700/30 rounded-xl border border-gray-100 dark:border-gray-700">
                                <p className="text-sm font-medium text-gray-900 dark:text-white">
                                    Clocked out at {new Date(status.record.clock_out).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </p>
                                <p className="text-xs text-gray-500 mt-1">Total Session: {status.record.total_hours} hrs</p>
                            </div>
                        ) : (
                            <button
                                onClick={handleClockIn}
                                disabled={loading}
                                className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl font-bold shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 transition-all active:scale-95 transform hover:-translate-y-0.5"
                            >
                                <LogIn className="w-5 h-5" /> CLOCK IN
                            </button>
                        )
                    ) : (
                        <button
                            onClick={handleClockOut}
                            disabled={loading}
                            className="w-full py-4 bg-white dark:bg-gray-700 border-2 border-red-500/20 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl font-bold flex items-center justify-center gap-2 transition-all active:scale-95"
                        >
                            <LogOut className="w-5 h-5" /> CLOCK OUT
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
