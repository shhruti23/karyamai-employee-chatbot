
'use client';

import React, { useState, useEffect } from 'react';
import { MainLayout } from '@/components/MainLayout';
import { Clock, Calendar as CalendarIcon, FileText, ArrowRight, Sun, AlertCircle, Check, X, Bell } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { leaveApi, LeaveRequest } from '@/lib/api';

export default function TimeAbsencePage() {
    const { user } = useAuth();
    const [myLeaves, setMyLeaves] = useState<LeaveRequest[]>([]);
    const [teamLeaves, setTeamLeaves] = useState<LeaveRequest[]>([]);
    const [hrLeaves, setHrLeaves] = useState<LeaveRequest[]>([]);
    const [activeTab, setActiveTab] = useState<'my' | 'team' | 'hr'>('my');
    const [isLoading, setIsLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Form State
    const [newLeave, setNewLeave] = useState({
        start_date: '',
        end_date: '',
        leave_type: 'PTO',
        reason: ''
    });

    const isManager = user?.role === 'manager';
    const isHR = user?.department === 'HR' || user?.role === 'admin';

    useEffect(() => {
        fetchData();
    }, [user]);

    const fetchData = async () => {
        setIsLoading(true);
        try {
            const myLeavesRes = await leaveApi.getMyLeaves();
            if (myLeavesRes.data) setMyLeaves(myLeavesRes.data);

            if (isManager) {
                const teamLeavesRes = await leaveApi.getTeamLeaves();
                if (teamLeavesRes.data) setTeamLeaves(teamLeavesRes.data);
            }

            if (isHR) {
                const hrLeavesRes = await leaveApi.getAllLeavesAdmin();
                if (hrLeavesRes.data) setHrLeaves(hrLeavesRes.data);
            }
        } catch (error) {
            console.error("Failed to fetch leaves", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleCreateLeave = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await leaveApi.create(newLeave);
            setIsModalOpen(false);
            setNewLeave({ start_date: '', end_date: '', leave_type: 'PTO', reason: '' });
            fetchData(); // Refresh list
        } catch (error) {
            console.error("Failed to create leave", error);
        }
    };

    const handleApprove = async (id: string) => {
        try {
            await leaveApi.approve(id);
            fetchData();
        } catch (error) {
            console.error("Failed to approve", error);
        }
    };

    const handleReject = async (id: string) => {
        try {
            await leaveApi.reject(id);
            fetchData();
        } catch (error) {
            console.error("Failed to reject", error);
        }
    };

    // Calculate balances (Mock for now as backend doesn't store balances yet)
    const ptoBalance = 124;
    const sickBalance = 40;

    return (
        <MainLayout>
            <div className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-900 transition-colors duration-300 p-8">
                <div className="max-w-7xl mx-auto space-y-8">

                    {/* Header */}
                    <div className="flex justify-between items-center">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Time & Absence</h1>
                            <p className="text-gray-500 mt-1">Manage your timesheets and leave requests.</p>
                        </div>
                        {isHR && (
                            <div className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2">
                                <Bell className="w-4 h-4" /> HR Admin View Active
                            </div>
                        )}
                    </div>

                    {/* Quick Actions & Balances */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Balance Card 1 */}
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm flex items-center justify-between group">
                            <div>
                                <p className="text-gray-500 text-sm font-medium">PTO Available</p>
                                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mt-1">{ptoBalance} hrs</h2>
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
                                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mt-1">{sickBalance} hrs</h2>
                                <p className="text-gray-400 text-xs mt-1">Resets Jan 1st</p>
                            </div>
                            <div className="w-12 h-12 bg-red-50 dark:bg-red-900/20 rounded-full flex items-center justify-center text-red-600 dark:text-red-400 group-hover:scale-110 transition-transform">
                                <AlertCircle className="w-6 h-6" />
                            </div>
                        </div>

                        {/* Action Card */}
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="bg-blue-600 hover:bg-blue-700 text-white p-6 rounded-xl shadow-lg transition-all flex flex-col justify-between text-left group"
                        >
                            <div>
                                <h3 className="font-bold text-lg mb-1">Request Time Off</h3>
                                <p className="text-blue-100 text-sm opacity-90">Plan your next vacation or appointment.</p>
                            </div>
                            <div className="flex items-center gap-2 mt-4 font-semibold group-hover:translate-x-1 transition-transform">
                                Start Request <ArrowRight className="w-4 h-4" />
                            </div>
                        </button>
                    </div>

                    {/* Tabs */}
                    <div className="flex space-x-1 border-b border-gray-200 dark:border-gray-700">
                        <button
                            onClick={() => setActiveTab('my')}
                            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${activeTab === 'my'
                                ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                                : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400'
                                }`}
                        >
                            My Requests
                        </button>
                        {isManager && (
                            <button
                                onClick={() => setActiveTab('team')}
                                className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${activeTab === 'team'
                                    ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400'
                                    }`}
                            >
                                Team Approvals
                                {teamLeaves.filter(l => l.status === 'pending').length > 0 && (
                                    <span className="ml-2 bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400 text-xs px-2 py-0.5 rounded-full">
                                        {teamLeaves.filter(l => l.status === 'pending').length}
                                    </span>
                                )}
                            </button>
                        )}
                        {isHR && (
                            <button
                                onClick={() => setActiveTab('hr')}
                                className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${activeTab === 'hr'
                                    ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400'
                                    }`}
                            >
                                All Leaves (HR)
                                {hrLeaves.filter(l => l.status === 'pending').length > 0 && (
                                    <span className="ml-2 bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400 text-xs px-2 py-0.5 rounded-full">
                                        {hrLeaves.filter(l => l.status === 'pending').length}
                                    </span>
                                )}
                            </button>
                        )}
                    </div>

                    {/* Content Section */}
                    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden min-h-[400px]">
                        {isLoading ? (
                            <div className="p-8 text-center text-gray-500">Loading...</div>
                        ) : (
                            <div className="divide-y divide-gray-200 dark:divide-gray-700">
                                {activeTab === 'my' && (
                                    myLeaves.length === 0 ? (
                                        <div className="p-8 text-center text-gray-500">No leave requests found.</div>
                                    ) : (
                                        myLeaves.map(leave => (
                                            <div key={leave.id} className="p-6 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                                <div>
                                                    <div className="flex items-center gap-3">
                                                        <span className={`px-2 py-1 rounded-md text-xs font-medium ${leave.status === 'approved' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                                                            leave.status === 'rejected' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                                                                'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                                                            }`}>
                                                            {leave.status.charAt(0).toUpperCase() + leave.status.slice(1)}
                                                        </span>
                                                        <h3 className="font-semibold text-gray-900 dark:text-white">{leave.leave_type}</h3>
                                                    </div>
                                                    <p className="text-sm text-gray-500 mt-1">
                                                        {leave.start_date} to {leave.end_date} • {leave.reason}
                                                    </p>
                                                    {leave.approved_by && (
                                                        <p className="text-xs text-gray-400 mt-1">Approved by {leave.approved_by}</p>
                                                    )}
                                                </div>
                                                <div className="text-right text-sm text-gray-500">
                                                    requested on <br /> {new Date(leave.created_at).toLocaleDateString()}
                                                </div>
                                            </div>
                                        ))
                                    )
                                )}

                                {activeTab === 'team' && (
                                    teamLeaves.length === 0 ? (
                                        <div className="p-8 text-center text-gray-500">No team requests found.</div>
                                    ) : (
                                        teamLeaves.map(leave => (
                                            <div key={leave.id} className="p-6 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                                <div>
                                                    <div className="flex items-center gap-3">
                                                        <h3 className="font-semibold text-gray-900 dark:text-white">{leave.employee_name}</h3>
                                                        <span className="text-sm text-gray-500">requests {leave.leave_type}</span>
                                                    </div>
                                                    <p className="text-sm text-gray-500 mt-1">
                                                        {leave.start_date} to {leave.end_date}
                                                    </p>
                                                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 italic">"{leave.reason}"</p>
                                                </div>

                                                {leave.status === 'pending' ? (
                                                    <div className="flex gap-2">
                                                        <button
                                                            onClick={() => handleReject(leave.id)}
                                                            className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors border border-gray-200 dark:border-gray-700"
                                                            title="Reject"
                                                        >
                                                            <X className="w-5 h-5" />
                                                        </button>
                                                        <button
                                                            onClick={() => handleApprove(leave.id)}
                                                            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 shadow-sm flex items-center gap-2"
                                                        >
                                                            <Check className="w-4 h-4" /> Approve
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <div className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded text-gray-600 dark:text-gray-300 text-sm">
                                                        {leave.status.charAt(0).toUpperCase() + leave.status.slice(1)}
                                                    </div>
                                                )}
                                            </div>
                                        ))
                                    )
                                )}

                                {activeTab === 'hr' && (
                                    hrLeaves.length === 0 ? (
                                        <div className="p-8 text-center text-gray-500">No leaves found.</div>
                                    ) : (
                                        hrLeaves
                                            .sort((a, b) => (a.status === 'pending' ? -1 : 1)) // Show pending first
                                            .map(leave => (
                                                <div key={leave.id} className={`p-6 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors border-l-4 ${leave.status === 'approved' ? 'border-green-500' :
                                                        leave.status === 'rejected' ? 'border-red-500' : 'border-yellow-500'
                                                    }`}>
                                                    <div className="flex justify-between items-start">
                                                        <div>
                                                            <h3 className="font-semibold text-gray-900 dark:text-white text-lg">{leave.employee_name}</h3>
                                                            <div className="flex items-center gap-2 mt-1">
                                                                <span className="text-sm font-medium text-blue-600 dark:text-blue-400">{leave.leave_type}</span>
                                                                <span className="text-gray-300">•</span>
                                                                <span className="text-sm text-gray-600 dark:text-gray-300">{leave.start_date} - {leave.end_date}</span>
                                                            </div>
                                                            {leave.reason && <p className="text-sm text-gray-500 mt-2 italic">"{leave.reason}"</p>}
                                                            {leave.approved_by && (
                                                                <p className="text-sm text-gray-500 mt-2">
                                                                    {leave.status === 'approved' ? 'Approved' : 'Rejected'} by <span className="font-medium text-gray-700 dark:text-gray-200">{leave.approved_by}</span> {leave.approved_at && `on ${new Date(leave.approved_at).toLocaleDateString()}`}
                                                                </p>
                                                            )}
                                                        </div>

                                                        <div className="text-right">
                                                            {leave.status === 'pending' ? (
                                                                <div className="flex gap-2">
                                                                    <button
                                                                        onClick={() => handleReject(leave.id)}
                                                                        className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors border border-gray-200 dark:border-gray-700"
                                                                        title="Reject"
                                                                    >
                                                                        <X className="w-5 h-5" />
                                                                    </button>
                                                                    <button
                                                                        onClick={() => handleApprove(leave.id)}
                                                                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 shadow-sm flex items-center gap-2"
                                                                    >
                                                                        <Check className="w-4 h-4" /> Approve
                                                                    </button>
                                                                </div>
                                                            ) : (
                                                                <span className={`px-2 py-1 rounded-md text-xs font-medium ${leave.status === 'approved' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                                                                        leave.status === 'rejected' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                                                                            'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30'
                                                                    }`}>
                                                                    {leave.status.charAt(0).toUpperCase() + leave.status.slice(1)}
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            ))
                                    )
                                )}
                            </div>
                        )}
                    </div>

                </div>

                {/* Create Modal */}
                {isModalOpen && (
                    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
                        <div className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-md shadow-2xl p-6 transform transition-all">
                            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Request Time Off</h2>
                            <form onSubmit={handleCreateLeave} className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Start Date</label>
                                        <input
                                            type="date"
                                            required
                                            value={newLeave.start_date}
                                            onChange={e => setNewLeave({ ...newLeave, start_date: e.target.value })}
                                            className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-blue-500 focus:border-blue-500"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">End Date</label>
                                        <input
                                            type="date"
                                            required
                                            value={newLeave.end_date}
                                            onChange={e => setNewLeave({ ...newLeave, end_date: e.target.value })}
                                            className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-blue-500 focus:border-blue-500"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Type</label>
                                    <select
                                        value={newLeave.leave_type}
                                        onChange={e => setNewLeave({ ...newLeave, leave_type: e.target.value })}
                                        className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-blue-500 focus:border-blue-500"
                                    >
                                        <option value="PTO">Paid Time Off (PTO)</option>
                                        <option value="Sick">Sick Leave</option>
                                        <option value="Unpaid">Unpaid Leave</option>
                                        <option value="Parental">Parental Leave</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Reason</label>
                                    <textarea
                                        required
                                        rows={3}
                                        value={newLeave.reason}
                                        onChange={e => setNewLeave({ ...newLeave, reason: e.target.value })}
                                        className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-blue-500 focus:border-blue-500"
                                        placeholder="Briefly describe why you need time off..."
                                    />
                                </div>

                                <div className="flex gap-3 pt-4">
                                    <button
                                        type="button"
                                        onClick={() => setIsModalOpen(false)}
                                        className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 font-medium"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium shadow-sm"
                                    >
                                        Submit Request
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

            </div>
        </MainLayout>
    );
}
