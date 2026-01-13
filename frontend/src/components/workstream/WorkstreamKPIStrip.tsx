'use client';

import React from 'react';
import { useWorkstreamState } from '@/contexts/WorkstreamStateContext';
import { employees } from '@/lib/workstreamData';
import { TrendingUp, TrendingDown, CheckCircle2, Clock, Users, Target } from 'lucide-react';

export function WorkstreamKPIStrip() {
    const { tasks, getTeamProductivity, getSprintProgress } = useWorkstreamState();

    const sprintProgress = getSprintProgress('sprint-1');
    const productivity = getTeamProductivity();

    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.status === 'done').length;
    const inProgressTasks = tasks.filter(t => t.status === 'in-progress').length;
    const blockedTasks = tasks.filter(t => t.status === 'review').length;

    const kpis = [
        {
            label: 'Sprint Progress',
            value: `${sprintProgress.percentage}%`,
            subtext: `${sprintProgress.completed}/${sprintProgress.total} tasks`,
            icon: Target,
            color: 'text-blue-500',
            bgColor: 'bg-blue-500/10',
            trend: sprintProgress.percentage > 50 ? 'up' : 'down'
        },
        {
            label: 'Team Productivity',
            value: `${productivity}%`,
            subtext: 'Based on task completion',
            icon: TrendingUp,
            color: 'text-green-500',
            bgColor: 'bg-green-500/10',
            trend: 'up'
        },
        {
            label: 'In Progress',
            value: inProgressTasks.toString(),
            subtext: 'Active tasks',
            icon: Clock,
            color: 'text-orange-500',
            bgColor: 'bg-orange-500/10'
        },
        {
            label: 'Completed',
            value: completedTasks.toString(),
            subtext: `of ${totalTasks} total`,
            icon: CheckCircle2,
            color: 'text-emerald-500',
            bgColor: 'bg-emerald-500/10',
            trend: 'up'
        },
        {
            label: 'Team Members',
            value: employees.length.toString(),
            subtext: 'Active contributors',
            icon: Users,
            color: 'text-purple-500',
            bgColor: 'bg-purple-500/10'
        }
    ];

    return (
        <div className="grid grid-cols-5 gap-4 p-4 bg-slate-800/30 border-b border-slate-700/50">
            {kpis.map((kpi, index) => (
                <div
                    key={index}
                    className="flex items-center space-x-3 p-3 bg-slate-800/50 rounded-lg border border-slate-700/30 hover:border-slate-600/50 transition-colors"
                >
                    <div className={`p-2 rounded-lg ${kpi.bgColor}`}>
                        <kpi.icon className={`w-5 h-5 ${kpi.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-xs text-slate-500 truncate">{kpi.label}</p>
                        <div className="flex items-center space-x-1.5">
                            <span className="text-lg font-bold text-white">{kpi.value}</span>
                            {kpi.trend === 'up' && (
                                <TrendingUp className="w-3.5 h-3.5 text-green-400" />
                            )}
                            {kpi.trend === 'down' && (
                                <TrendingDown className="w-3.5 h-3.5 text-red-400" />
                            )}
                        </div>
                        <p className="text-[10px] text-slate-500 truncate">{kpi.subtext}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}
