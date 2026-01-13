'use client';

import React from 'react';
import {
    MoreHorizontal,
    MessageSquare,
    Paperclip,
    Calendar,
    User,
    AlertCircle,
    CheckCircle2,
    Clock,
    Bug,
    BookOpen,
    Layers,
    ChevronUp,
    ChevronDown as ChevronDownIcon
} from 'lucide-react';
import type { WorkstreamTask } from '@/lib/workstreamData';

interface TaskRowProps {
    task: WorkstreamTask;
    onClick?: () => void;
}

const priorityConfig = {
    highest: { icon: ChevronUp, color: 'text-red-500', bg: 'bg-red-500/10' },
    high: { icon: ChevronUp, color: 'text-orange-500', bg: 'bg-orange-500/10' },
    medium: { icon: null, color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
    low: { icon: ChevronDownIcon, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    lowest: { icon: ChevronDownIcon, color: 'text-slate-400', bg: 'bg-slate-500/10' },
};

const typeConfig = {
    story: { icon: BookOpen, color: 'text-green-500', bg: 'bg-green-500' },
    task: { icon: CheckCircle2, color: 'text-blue-500', bg: 'bg-blue-500' },
    bug: { icon: Bug, color: 'text-red-500', bg: 'bg-red-500' },
    subtask: { icon: Layers, color: 'text-cyan-500', bg: 'bg-cyan-500' },
};

const statusConfig = {
    'todo': { label: 'To Do', color: 'bg-slate-500/20 text-slate-400 border-slate-500/30' },
    'in-progress': { label: 'In Progress', color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
    'review': { label: 'In Review', color: 'bg-purple-500/20 text-purple-400 border-purple-500/30' },
    'done': { label: 'Done', color: 'bg-green-500/20 text-green-400 border-green-500/30' },
};

export function TaskRow({ task, onClick }: TaskRowProps) {
    const priority = priorityConfig[task.priority];
    const type = typeConfig[task.type];
    const status = statusConfig[task.status];
    const PriorityIcon = priority.icon;
    const TypeIcon = type.icon;

    return (
        <div
            onClick={onClick}
            className="group flex items-center px-4 py-3 bg-slate-800/50 hover:bg-slate-800 border-b border-slate-700/50 cursor-pointer transition-colors"
        >
            {/* Type Icon */}
            <div className={`w-5 h-5 rounded-sm flex items-center justify-center mr-3 ${type.bg}`}>
                <TypeIcon className="w-3 h-3 text-white" />
            </div>

            {/* Key */}
            <span className="text-xs font-mono text-slate-500 w-20 shrink-0">{task.key}</span>

            {/* Title */}
            <span className="flex-1 text-sm text-slate-200 truncate mr-4 group-hover:text-white transition-colors">
                {task.title}
            </span>

            {/* Labels */}
            <div className="hidden md:flex items-center space-x-1 mr-4">
                {task.labels?.slice(0, 2).map(label => (
                    <span key={label} className="px-1.5 py-0.5 text-[10px] rounded bg-slate-700 text-slate-400">
                        {label}
                    </span>
                ))}
            </div>

            {/* Story Points */}
            {task.storyPoints && (
                <span className="text-xs font-medium text-slate-500 bg-slate-700/50 px-2 py-0.5 rounded-full mr-3 w-8 text-center">
                    {task.storyPoints}
                </span>
            )}

            {/* Priority */}
            <div className={`flex items-center justify-center w-6 h-6 rounded ${priority.bg} mr-3`}>
                {PriorityIcon && <PriorityIcon className={`w-3 h-3 ${priority.color}`} />}
                {!PriorityIcon && <span className={`w-2 h-2 rounded-full ${priority.color.replace('text-', 'bg-')}`} />}
            </div>

            {/* Status */}
            <span className={`text-[10px] px-2 py-1 rounded border shrink-0 w-24 text-center ${status.color}`}>
                {status.label}
            </span>

            {/* Assignee */}
            <div className="ml-3 w-8">
                {task.assignee ? (
                    <img
                        src={task.assignee.avatar}
                        alt={task.assignee.name}
                        className="w-6 h-6 rounded-full ring-2 ring-slate-700"
                        title={task.assignee.name}
                    />
                ) : (
                    <div className="w-6 h-6 rounded-full bg-slate-700 flex items-center justify-center">
                        <User className="w-3 h-3 text-slate-500" />
                    </div>
                )}
            </div>

            {/* Actions */}
            <div className="ml-3 flex items-center space-x-2 text-slate-500">
                {task.comments && task.comments > 0 && (
                    <div className="flex items-center text-xs">
                        <MessageSquare className="w-3 h-3 mr-1" />
                        {task.comments}
                    </div>
                )}
                {task.attachments && task.attachments > 0 && (
                    <div className="flex items-center text-xs">
                        <Paperclip className="w-3 h-3 mr-1" />
                        {task.attachments}
                    </div>
                )}
            </div>
        </div>
    );
}
