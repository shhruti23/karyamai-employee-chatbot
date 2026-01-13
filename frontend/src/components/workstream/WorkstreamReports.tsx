'use client';

import React from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    LineChart,
    Line,
    Legend
} from 'recharts';
import { tasks, employees, sprints, getSprintTasks } from '@/lib/workstreamData';
import { TrendingUp, TrendingDown, Users, CheckCircle2, Clock, AlertTriangle } from 'lucide-react';

interface WorkstreamReportsProps {
    projectId: string;
}

export function WorkstreamReports({ projectId }: WorkstreamReportsProps) {
    const activeSprint = sprints.find(s => s.projectId === projectId && s.status === 'active');
    const sprintTasks = activeSprint ? getSprintTasks(activeSprint.id) : [];

    // Calculate metrics
    const totalTasks = sprintTasks.length;
    const completedTasks = sprintTasks.filter(t => t.status === 'done').length;
    const inProgressTasks = sprintTasks.filter(t => t.status === 'in-progress').length;
    const blockedTasks = sprintTasks.filter(t => t.status === 'review').length;
    const todoTasks = sprintTasks.filter(t => t.status === 'todo').length;

    const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
    const totalStoryPoints = sprintTasks.reduce((sum, t) => sum + (t.storyPoints || 0), 0);
    const completedStoryPoints = sprintTasks.filter(t => t.status === 'done').reduce((sum, t) => sum + (t.storyPoints || 0), 0);

    // Status distribution for pie chart
    const statusData = [
        { name: 'Done', value: completedTasks, color: '#22C55E' },
        { name: 'In Progress', value: inProgressTasks, color: '#3B82F6' },
        { name: 'In Review', value: blockedTasks, color: '#A855F7' },
        { name: 'To Do', value: todoTasks, color: '#64748B' },
    ].filter(d => d.value > 0);

    // Tasks by assignee
    const tasksByAssignee = employees.map(emp => ({
        name: emp.name.split(' ')[0],
        tasks: sprintTasks.filter(t => t.assignee?.id === emp.id).length,
        completed: sprintTasks.filter(t => t.assignee?.id === emp.id && t.status === 'done').length,
    })).filter(d => d.tasks > 0);

    // Burndown data (mock)
    const burndownData = [
        { day: 'Day 1', ideal: 26, actual: 26 },
        { day: 'Day 2', ideal: 24, actual: 25 },
        { day: 'Day 3', ideal: 22, actual: 23 },
        { day: 'Day 4', ideal: 20, actual: 22 },
        { day: 'Day 5', ideal: 18, actual: 20 },
        { day: 'Day 6', ideal: 16, actual: 18 },
        { day: 'Day 7', ideal: 14, actual: 16 },
        { day: 'Today', ideal: 12, actual: totalStoryPoints - completedStoryPoints },
    ];

    // Priority distribution
    const priorityData = [
        { priority: 'Highest', count: sprintTasks.filter(t => t.priority === 'highest').length },
        { priority: 'High', count: sprintTasks.filter(t => t.priority === 'high').length },
        { priority: 'Medium', count: sprintTasks.filter(t => t.priority === 'medium').length },
        { priority: 'Low', count: sprintTasks.filter(t => t.priority === 'low').length },
    ];

    return (
        <div className="flex-1 flex flex-col min-w-0 bg-slate-900 overflow-y-auto">
            {/* Header */}
            <div className="h-14 px-6 flex items-center justify-between border-b border-slate-800 bg-slate-900/80 shrink-0">
                <div>
                    <h1 className="text-lg font-bold text-white">Reports & Analytics</h1>
                    <p className="text-xs text-slate-500">Sprint performance and team metrics</p>
                </div>
            </div>

            <div className="p-6 space-y-6">
                {/* KPI Cards */}
                <div className="grid grid-cols-4 gap-4">
                    <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-xs text-slate-500">Completion Rate</span>
                            <CheckCircle2 className="w-4 h-4 text-green-500" />
                        </div>
                        <div className="flex items-end space-x-2">
                            <span className="text-2xl font-bold text-white">{completionRate}%</span>
                            <span className="text-xs text-green-400 flex items-center pb-1">
                                <TrendingUp className="w-3 h-3 mr-1" />
                                +12%
                            </span>
                        </div>
                    </div>

                    <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-xs text-slate-500">Story Points</span>
                            <TrendingUp className="w-4 h-4 text-blue-500" />
                        </div>
                        <div className="flex items-end space-x-2">
                            <span className="text-2xl font-bold text-white">{completedStoryPoints}/{totalStoryPoints}</span>
                            <span className="text-xs text-slate-400 pb-1">SP completed</span>
                        </div>
                    </div>

                    <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-xs text-slate-500">Team Velocity</span>
                            <Users className="w-4 h-4 text-purple-500" />
                        </div>
                        <div className="flex items-end space-x-2">
                            <span className="text-2xl font-bold text-white">24</span>
                            <span className="text-xs text-slate-400 pb-1">SP/sprint avg</span>
                        </div>
                    </div>

                    <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-xs text-slate-500">Days Remaining</span>
                            <Clock className="w-4 h-4 text-orange-500" />
                        </div>
                        <div className="flex items-end space-x-2">
                            <span className="text-2xl font-bold text-white">6</span>
                            <span className="text-xs text-orange-400 flex items-center pb-1">
                                <AlertTriangle className="w-3 h-3 mr-1" />
                                On track
                            </span>
                        </div>
                    </div>
                </div>

                {/* Charts Row 1 */}
                <div className="grid grid-cols-2 gap-6">
                    {/* Burndown Chart */}
                    <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700/50">
                        <h3 className="text-sm font-semibold text-white mb-4">Sprint Burndown</h3>
                        <div className="h-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={burndownData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                    <XAxis dataKey="day" stroke="#64748B" tick={{ fontSize: 11 }} />
                                    <YAxis stroke="#64748B" tick={{ fontSize: 11 }} />
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: '#1E293B',
                                            border: '1px solid #334155',
                                            borderRadius: '8px',
                                        }}
                                    />
                                    <Legend />
                                    <Line type="monotone" dataKey="ideal" stroke="#64748B" strokeDasharray="5 5" name="Ideal" />
                                    <Line type="monotone" dataKey="actual" stroke="#3B82F6" strokeWidth={2} name="Actual" />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Status Distribution */}
                    <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700/50">
                        <h3 className="text-sm font-semibold text-white mb-4">Task Distribution</h3>
                        <div className="h-64 flex items-center">
                            <ResponsiveContainer width="50%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={statusData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={50}
                                        outerRadius={80}
                                        paddingAngle={3}
                                        dataKey="value"
                                    >
                                        {statusData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: '#1E293B',
                                            border: '1px solid #334155',
                                            borderRadius: '8px',
                                        }}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="flex-1 space-y-2">
                                {statusData.map(item => (
                                    <div key={item.name} className="flex items-center justify-between">
                                        <div className="flex items-center space-x-2">
                                            <div className="w-3 h-3 rounded" style={{ backgroundColor: item.color }} />
                                            <span className="text-sm text-slate-300">{item.name}</span>
                                        </div>
                                        <span className="text-sm font-medium text-white">{item.value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Charts Row 2 */}
                <div className="grid grid-cols-2 gap-6">
                    {/* Tasks by Assignee */}
                    <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700/50">
                        <h3 className="text-sm font-semibold text-white mb-4">Tasks by Team Member</h3>
                        <div className="h-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={tasksByAssignee} layout="vertical">
                                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                    <XAxis type="number" stroke="#64748B" tick={{ fontSize: 11 }} />
                                    <YAxis type="category" dataKey="name" stroke="#64748B" tick={{ fontSize: 11 }} width={60} />
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: '#1E293B',
                                            border: '1px solid #334155',
                                            borderRadius: '8px',
                                        }}
                                    />
                                    <Legend />
                                    <Bar dataKey="completed" fill="#22C55E" name="Completed" radius={[0, 4, 4, 0]} />
                                    <Bar dataKey="tasks" fill="#3B82F6" name="Total" radius={[0, 4, 4, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Priority Distribution */}
                    <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700/50">
                        <h3 className="text-sm font-semibold text-white mb-4">Tasks by Priority</h3>
                        <div className="h-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={priorityData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                    <XAxis dataKey="priority" stroke="#64748B" tick={{ fontSize: 11 }} />
                                    <YAxis stroke="#64748B" tick={{ fontSize: 11 }} />
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: '#1E293B',
                                            border: '1px solid #334155',
                                            borderRadius: '8px',
                                        }}
                                    />
                                    <Bar dataKey="count" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                {/* Team Performance Table */}
                <div className="bg-slate-800/50 rounded-xl border border-slate-700/50 overflow-hidden">
                    <div className="px-5 py-4 border-b border-slate-700/50">
                        <h3 className="text-sm font-semibold text-white">Team Performance</h3>
                    </div>
                    <table className="w-full">
                        <thead>
                            <tr className="text-xs text-slate-500 uppercase tracking-wider">
                                <th className="px-5 py-3 text-left">Team Member</th>
                                <th className="px-5 py-3 text-center">Assigned</th>
                                <th className="px-5 py-3 text-center">Completed</th>
                                <th className="px-5 py-3 text-center">In Progress</th>
                                <th className="px-5 py-3 text-center">Story Points</th>
                                <th className="px-5 py-3 text-center">Completion Rate</th>
                            </tr>
                        </thead>
                        <tbody>
                            {employees.slice(0, 4).map(emp => {
                                const empTasks = sprintTasks.filter(t => t.assignee?.id === emp.id);
                                const empCompleted = empTasks.filter(t => t.status === 'done').length;
                                const empInProgress = empTasks.filter(t => t.status === 'in-progress').length;
                                const empPoints = empTasks.reduce((sum, t) => sum + (t.storyPoints || 0), 0);
                                const empRate = empTasks.length > 0 ? Math.round((empCompleted / empTasks.length) * 100) : 0;

                                return (
                                    <tr key={emp.id} className="border-t border-slate-700/30 hover:bg-slate-800/30">
                                        <td className="px-5 py-3">
                                            <div className="flex items-center space-x-3">
                                                <img src={emp.avatar} alt={emp.name} className="w-8 h-8 rounded-full" />
                                                <div>
                                                    <span className="text-sm font-medium text-white">{emp.name}</span>
                                                    <p className="text-xs text-slate-500">{emp.role}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-5 py-3 text-center text-sm text-slate-300">{empTasks.length}</td>
                                        <td className="px-5 py-3 text-center text-sm text-green-400">{empCompleted}</td>
                                        <td className="px-5 py-3 text-center text-sm text-blue-400">{empInProgress}</td>
                                        <td className="px-5 py-3 text-center text-sm text-slate-300">{empPoints} SP</td>
                                        <td className="px-5 py-3 text-center">
                                            <div className="flex items-center justify-center space-x-2">
                                                <div className="w-16 h-2 bg-slate-700 rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full bg-green-500 rounded-full"
                                                        style={{ width: `${empRate}%` }}
                                                    />
                                                </div>
                                                <span className="text-xs text-slate-400">{empRate}%</span>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
