
'use client';

import React, { useState, useEffect } from 'react';
import { MainLayout } from '@/components/MainLayout';
import { AttendanceWidget } from '@/components/AttendanceWidget';
import { attendanceApi, Attendance, AttendanceRegularizationRequest } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import { Calendar, User, Users, Briefcase, AlertTriangle, CheckCircle, Clock, MapPin, Search, Download } from 'lucide-react';

export default function AttendancePage() {
    const { user } = useAuth();
    const [history, setHistory] = useState<Attendance[]>([]);
    const [teamHistory, setTeamHistory] = useState<Attendance[]>([]);
    const [orgHistory, setOrgHistory] = useState<Attendance[]>([]);
    const [activeTab, setActiveTab] = useState<'my' | 'team' | 'org' | 'regularization'>('my');
    const [isLoading, setIsLoading] = useState(true);

    // Regularization State
    const [showRegModal, setShowRegModal] = useState(false);
    const [selectedRecord, setSelectedRecord] = useState<Attendance | null>(null);
    const [regReason, setRegReason] = useState("");
    const [regTimeIn, setRegTimeIn] = useState("");
    const [regTimeOut, setRegTimeOut] = useState("");

    // Manager Approval State
    const [pendingRequests, setPendingRequests] = useState<AttendanceRegularizationRequest[]>([]);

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
            } else if (activeTab === 'regularization' && isManager) {
                const res = await attendanceApi.getPendingRegularizations();
                if (res.data) setPendingRequests(res.data);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleRegularize = (record: Attendance) => {
        setSelectedRecord(record);
        // Pre-fill with existing or current time
        setRegTimeIn(record.clock_in ? new Date(record.clock_in).toTimeString().slice(0, 5) : "09:00");
        setRegTimeOut(record.clock_out ? new Date(record.clock_out).toTimeString().slice(0, 5) : "18:00");
        setShowRegModal(true);
    };

    const submitRegularization = async () => {
        if (!selectedRecord) return;

        // Construct ISO strings from time input
        // Since input is HH:MM, we combine with record Date
        const datePart = selectedRecord.date; // YYYY-MM-DD
        const newIn = `${datePart}T${regTimeIn}:00`;
        const newOut = `${datePart}T${regTimeOut}:00`;

        try {
            await attendanceApi.requestRegularization({
                attendance_id: selectedRecord.id,
                date: selectedRecord.date,
                original_clock_in: selectedRecord.clock_in,
                original_clock_out: selectedRecord.clock_out,
                requested_clock_in: newIn,
                requested_clock_out: newOut,
                reason: regReason
            });
            alert("Request submitted to manager");
            setShowRegModal(false);
            fetchData();
        } catch (e) {
            console.error(e);
            alert("Failed to submit request");
        }
    };

    const handleApproval = async (id: string, action: 'approve' | 'reject') => {
        try {
            await attendanceApi.actionRegularization(id, action);
            // Remove from list
            setPendingRequests(prev => prev.filter(r => r.id !== id));
        } catch (e) {
            console.error(e);
            alert("Action failed");
        }
    };

    const handleExport = () => {
        const data = activeTab === 'team' ? teamHistory :
            activeTab === 'org' ? orgHistory : history;

        if (!data || data.length === 0) {
            alert("No data to export");
            return;
        }

        const headers = ["Employee", "Date", "Clock In", "Clock Out", "Total Hours", "Status"];
        const csvContent = [
            headers.join(","),
            ...data.map(row => [
                `"${row.employee_name || ''}"`,
                row.date,
                row.clock_in ? new Date(row.clock_in).toLocaleTimeString() : '',
                row.clock_out ? new Date(row.clock_out).toLocaleTimeString() : '',
                row.total_hours,
                row.status
            ].join(","))
        ].join("\n");

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement("a");
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", `attendance_report_${activeTab}_${new Date().toISOString().slice(0, 10)}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const StatusBadge = ({ status, regStatus }: { status: string, regStatus?: string }) => {
        const colors: Record<string, string> = {
            Present: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
            Absent: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
            OnBreak: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
            OnLeave: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
        };

        return (
            <div className="flex gap-1 flex-wrap">
                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${colors[status] || 'bg-gray-100 text-gray-700'}`}>
                    {status}
                </span>
                {regStatus === 'Pending' && (
                    <span className="px-2 py-1 rounded-full text-xs font-semibold bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400">
                        Pending Approval
                    </span>
                )}
                {(regStatus === 'Approved' || regStatus === 'Regularized') && (
                    <span className="px-2 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                        Regularized
                    </span>
                )}
                {regStatus === 'Rejected' && (
                    <span className="px-2 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">
                        Rejected
                    </span>
                )}
            </div>
        );
    };

    // --- Render Content Based on Tab ---

    const renderMyHistory = () => (
        <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-600 dark:text-gray-300">
                <thead className="bg-gray-50 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-700">
                    <tr>
                        <th className="px-6 py-4 font-semibold text-gray-900 dark:text-white">Date</th>
                        <th className="px-6 py-4 font-semibold text-gray-900 dark:text-white">Check In / Out</th>
                        <th className="px-6 py-4 font-semibold text-gray-900 dark:text-white">Net Hours</th>
                        <th className="px-6 py-4 font-semibold text-gray-900 dark:text-white">Breaks</th>
                        <th className="px-6 py-4 font-semibold text-gray-900 dark:text-white">Status</th>
                        <th className="px-6 py-4 font-semibold text-gray-900 dark:text-white">Action</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-700/50">
                    {history.map((record) => (
                        <tr key={record.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                            <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                                {new Date(record.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
                            </td>
                            <td className="px-6 py-4">
                                <div className="flex flex-col text-xs">
                                    <span className="flex items-center gap-1 text-green-600 font-medium">
                                        <Clock size={12} /> {record.clock_in ? new Date(record.clock_in).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Pending'}
                                    </span>
                                    <span className="flex items-center gap-1 text-red-600 mt-1">
                                        <Clock size={12} /> {record.clock_out ? new Date(record.clock_out).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Working'}
                                    </span>
                                </div>
                            </td>
                            <td className="px-6 py-4 font-mono font-medium text-blue-600 dark:text-blue-400">
                                {record.total_hours > 0 ? `${record.total_hours} hrs` : '-'}
                            </td>
                            <td className="px-6 py-4 text-xs">
                                {record.total_break_minutes > 0 ? `${record.total_break_minutes} mins` : '-'}
                            </td>
                            <td className="px-6 py-4">
                                <StatusBadge status={record.status} regStatus={record.regularization_status} />
                            </td>
                            <td className="px-6 py-4">
                                <button
                                    onClick={() => handleRegularize(record)}
                                    className="text-blue-600 hover:underline text-xs font-medium"
                                >
                                    Regularize
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );

    const renderApprovalView = () => (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6">
            {pendingRequests.length === 0 && (
                <div className="col-span-2 text-center py-12 text-gray-500">
                    <CheckCircle className="w-12 h-12 mx-auto text-green-500 mb-2 opacity-50" />
                    <p>No pending approvals. You're all caught up!</p>
                </div>
            )}
            {pendingRequests.map(req => (
                <div key={req.id} className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-yellow-200 dark:border-yellow-900 shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-yellow-500/10 rounded-bl-full"></div>

                    <div className="flex justify-between items-start mb-3">
                        <div>
                            <h4 className="font-bold text-gray-900 dark:text-white">{req.employee_name}</h4>
                            <p className="text-xs text-gray-500">Request for {req.date}</p>
                        </div>
                        <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full font-bold">Pending</span>
                    </div>

                    <div className="bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg text-sm mb-3 font-mono border-l-4 border-yellow-400">
                        <div className="grid grid-cols-2 gap-2 text-xs">
                            <div className="text-gray-500">Original In:</div>
                            <div>{req.original_clock_in ? new Date(req.original_clock_in).toLocaleTimeString() : 'None'}</div>

                            <div className="text-blue-600 font-bold">New In:</div>
                            <div className="font-bold">{req.requested_clock_in ? new Date(req.requested_clock_in).toLocaleTimeString() : '-'}</div>

                            <div className="text-gray-500">Original Out:</div>
                            <div>{req.original_clock_out ? new Date(req.original_clock_out).toLocaleTimeString() : 'None'}</div>

                            <div className="text-blue-600 font-bold">New Out:</div>
                            <div className="font-bold">{req.requested_clock_out ? new Date(req.requested_clock_out).toLocaleTimeString() : '-'}</div>
                        </div>
                    </div>

                    <p className="text-sm text-gray-600 italic mb-4">"{req.reason}"</p>

                    <div className="flex gap-2">
                        <button
                            onClick={() => handleApproval(req.id, 'reject')}
                            className="flex-1 py-2 text-red-600 font-medium hover:bg-red-50 rounded-lg transition-colors border border-transparent hover:border-red-200"
                        >
                            Reject
                        </button>
                        <button
                            onClick={() => handleApproval(req.id, 'approve')}
                            className="flex-1 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 shadow-sm"
                        >
                            Approve
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );

    return (
        <MainLayout>
            <div className="p-8 space-y-8 bg-gray-50 min-h-screen dark:bg-gray-900 transition-colors">
                <div className="flex flex-col md:flex-row gap-6 items-start">
                    <div className="flex-1">
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Attendance</h1>
                        <p className="text-gray-500 mt-2">Manage work hours, breaks, and regularization.</p>

                        {/* Tabs */}
                        <div className="flex space-x-2 mt-8 bg-white dark:bg-gray-800 p-1.5 rounded-xl w-fit shadow-sm border border-gray-200 dark:border-gray-700 overflow-x-auto">
                            <button onClick={() => setActiveTab('my')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${activeTab === 'my' ? 'bg-blue-600 text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'}`}>
                                <User className="w-4 h-4" /> My Logs
                            </button>
                            {isManager && (
                                <>
                                    <button onClick={() => setActiveTab('team')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${activeTab === 'team' ? 'bg-blue-600 text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'}`}>
                                        <Users className="w-4 h-4" /> Team Logs
                                    </button>
                                    <button onClick={() => setActiveTab('regularization')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${activeTab === 'regularization' ? 'bg-blue-600 text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'}`}>
                                        <AlertTriangle className="w-4 h-4" /> Approvals
                                        {pendingRequests.length > 0 && <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">{pendingRequests.length}</span>}
                                    </button>
                                </>
                            )}
                            {isHR && (
                                <button onClick={() => setActiveTab('org')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${activeTab === 'org' ? 'bg-blue-600 text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'}`}>
                                    <Briefcase className="w-4 h-4" /> All Records
                                </button>
                            )}
                        </div>
                    </div>

                    <div className="w-full md:w-96 sticky top-24">
                        <AttendanceWidget />

                        {/* Quick Stats? */}
                        <div className="mt-4 grid grid-cols-2 gap-4">
                            <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                                <p className="text-xs text-gray-500 uppercase font-bold">This Month</p>
                                <p className="text-2xl font-bold text-gray-900">98%</p>
                                <p className="text-xs text-green-500">Attendance</p>
                            </div>
                            <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                                <p className="text-xs text-gray-500 uppercase font-bold">Avg Hours</p>
                                <p className="text-2xl font-bold text-gray-900">8.4</p>
                                <p className="text-xs text-blue-500">Per Day</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Content Area */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden min-h-[400px]">
                    <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                        <h2 className="font-bold text-gray-800 dark:text-white">
                            {activeTab === 'my' && 'My Attendance History'}
                            {activeTab === 'team' && 'Team Daily Logs'}
                            {activeTab === 'regularization' && 'Pending Requests'}
                            {activeTab === 'org' && 'Organization Reports'}
                        </h2>

                        {/* Filters or Export Button */}
                        {(activeTab === 'org' || activeTab === 'team') && (
                            <button
                                onClick={handleExport}
                                className="flex items-center gap-2 px-3 py-1.5 text-sm bg-green-50 text-green-700 rounded-lg hover:bg-green-100 border border-green-200 font-medium"
                            >
                                <Download className="w-4 h-4" /> Export Excel
                            </button>
                        )}
                    </div>

                    {isLoading ? (
                        <div className="flex flex-col items-center justify-center h-64 text-gray-500">
                            <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                            Loading records...
                        </div>
                    ) : (
                        <>
                            {activeTab === 'my' && renderMyHistory()}
                            {activeTab === 'regularization' && renderApprovalView()}
                            {(activeTab === 'team' || activeTab === 'org') && (
                                <div className="p-8 text-center text-gray-500">
                                    <Clock className="w-12 h-12 mx-auto mb-2 opacity-50" />
                                    <p>Detailed tabular view for Team/Org is similar to My Logs but with "Name" column.</p>
                                    {/* Re-use table logic but add User Column */}
                                    <table className="w-full text-left text-sm text-gray-600 mt-4">
                                        <thead className="bg-gray-50">
                                            <tr>
                                                <th className="px-6 py-3">Employee</th>
                                                <th className="px-6 py-3">Date</th>
                                                <th className="px-6 py-3">In / Out</th>
                                                <th className="px-6 py-3">Hours</th>
                                                <th className="px-6 py-3">Status</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {(activeTab === 'team' ? teamHistory : orgHistory).map(r => (
                                                <tr key={r.id} className="border-b">
                                                    <td className="px-6 py-3 font-bold">{r.employee_name}</td>
                                                    <td className="px-6 py-3">{r.date}</td>
                                                    <td className="px-6 py-3 text-xs">{r.clock_in ? r.clock_in.split('T')[1].slice(0, 5) : '-'} / {r.clock_out ? r.clock_out.split('T')[1].slice(0, 5) : '-'}</td>
                                                    <td className="px-6 py-3 font-mono">{r.total_hours}</td>
                                                    <td className="px-6 py-3"><StatusBadge status={r.status} regStatus={r.regularization_status} /></td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>

            {/* Regularization Modal */}
            {showRegModal && selectedRecord && (
                <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 backdrop-blur-sm">
                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl w-full max-w-md p-6 animate-in zoom-in-95">
                        <h3 className="text-xl font-bold mb-4">Regularize Attendance</h3>
                        <p className="text-sm text-gray-500 mb-6">Correction for <span className="font-bold text-gray-900">{selectedRecord.date}</span></p>

                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 mb-1">Clock In Time</label>
                                    <input
                                        type="time"
                                        value={regTimeIn}
                                        onChange={(e) => setRegTimeIn(e.target.value)}
                                        className="w-full p-2 border rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white border-gray-200 dark:border-gray-600 focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 mb-1">Clock Out Time</label>
                                    <input
                                        type="time"
                                        value={regTimeOut}
                                        onChange={(e) => setRegTimeOut(e.target.value)}
                                        className="w-full p-2 border rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white border-gray-200 dark:border-gray-600 focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-500 mb-1">Reason for Adjustment</label>
                                <textarea
                                    value={regReason}
                                    onChange={(e) => setRegReason(e.target.value)}
                                    placeholder="e.g., Forgot to swipe card, Biometric issue..."
                                    className="w-full p-2 border rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white border-gray-200 dark:border-gray-600 min-h-[100px] focus:ring-2 focus:ring-blue-500"
                                ></textarea>
                            </div>
                        </div>

                        <div className="flex justify-end gap-3 mt-8">
                            <button onClick={() => setShowRegModal(false)} className="px-4 py-2 text-gray-500 hover:bg-gray-100 rounded-lg">Cancel</button>
                            <button onClick={submitRegularization} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-lg">Submit Request</button>
                        </div>
                    </div>
                </div>
            )}
        </MainLayout>
    );
}
