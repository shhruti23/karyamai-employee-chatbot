'use client';

import React, { useState } from 'react';
import { Plus, Filter, Search, MoreHorizontal } from 'lucide-react';
import { TaskRow } from './TaskRow';
import { TaskDetailPanel } from './TaskDetailPanel';
import { CreateIssueModal } from './CreateIssueModal';
import { WorkstreamReports } from './WorkstreamReports';
import { tasks, sprints, getSprintTasks, getBacklogTasks, getManagerTasks, getTasksByAssignee } from '@/lib/workstreamData';
import type { WorkstreamTask } from '@/lib/workstreamData';

interface WorkstreamMainAreaProps {
    view: string;
    projectId: string;
}

export function WorkstreamMainArea({ view, projectId }: WorkstreamMainAreaProps) {
    const [selectedTask, setSelectedTask] = useState<WorkstreamTask | null>(null);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const activeSprint = sprints.find(s => s.projectId === projectId && s.status === 'active');

    // Get tasks based on view
    let displayTasks: WorkstreamTask[] = [];
    let title = '';
    let subtitle = '';

    switch (view) {
        case 'board':
        case 'sprints':
            displayTasks = activeSprint ? getSprintTasks(activeSprint.id) : [];
            title = activeSprint?.name || 'No Active Sprint';
            subtitle = activeSprint?.goal || 'No goal set';
            break;
        case 'backlog':
            displayTasks = getBacklogTasks();
            title = 'Backlog';
            subtitle = `${displayTasks.length} items`;
            break;
        case 'my-tasks':
            displayTasks = getTasksByAssignee('1'); // Alex Chen for demo
            title = 'My Tasks';
            subtitle = `${displayTasks.length} assigned to you`;
            break;
        case 'manager':
            displayTasks = getManagerTasks();
            title = 'Manager View';
            subtitle = 'Team tasks and management items';
            break;
        case 'epics':
            displayTasks = tasks.filter(t => t.projectId === projectId && t.epicId);
            title = 'Epics Overview';
            subtitle = 'Tasks grouped by epic';
            break;
        default:
            displayTasks = tasks.filter(t => t.projectId === projectId);
            title = 'All Tasks';
            subtitle = `${displayTasks.length} total items`;
    }

    // Reports View
    if (view === 'reports') {
        return <WorkstreamReports projectId={projectId} />;
    }

    // Group by status for board view
    const groupedByStatus = {
        'todo': displayTasks.filter(t => t.status === 'todo'),
        'in-progress': displayTasks.filter(t => t.status === 'in-progress'),
        'review': displayTasks.filter(t => t.status === 'review'),
        'done': displayTasks.filter(t => t.status === 'done'),
    };

    const statusLabels = {
        'todo': 'To Do',
        'in-progress': 'In Progress',
        'review': 'In Review',
        'done': 'Done',
    };

    const statusColors = {
        'todo': 'bg-slate-500',
        'in-progress': 'bg-blue-500',
        'review': 'bg-purple-500',
        'done': 'bg-green-500',
    };

    // Board View (Kanban)
    if (view === 'board') {
        return (
            <div className="flex-1 flex flex-col min-w-0 bg-slate-900">
                {/* Header */}
                <div className="h-14 px-6 flex items-center justify-between border-b border-slate-800 bg-slate-900/80 shrink-0">
                    <div>
                        <h1 className="text-lg font-bold text-white">{title}</h1>
                        <p className="text-xs text-slate-500">{subtitle}</p>
                    </div>
                    <div className="flex items-center space-x-3">
                        <button className="flex items-center px-3 py-1.5 text-sm bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-md transition-colors">
                            <Filter className="w-4 h-4 mr-2" />
                            Filter
                        </button>
                        <button
                            onClick={() => setIsCreateModalOpen(true)}
                            className="flex items-center px-3 py-1.5 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors"
                        >
                            <Plus className="w-4 h-4 mr-1" />
                            Create
                        </button>
                    </div>
                </div>

                {/* Kanban Board */}
                <div className="flex-1 overflow-x-auto p-6">
                    <div className="flex space-x-4 h-full min-w-max">
                        {Object.entries(groupedByStatus).map(([status, statusTasks]) => (
                            <div key={status} className="w-72 flex flex-col bg-slate-800/30 rounded-lg">
                                {/* Column Header */}
                                <div className="p-3 flex items-center justify-between border-b border-slate-700/50">
                                    <div className="flex items-center space-x-2">
                                        <div className={`w-2 h-2 rounded-full ${statusColors[status as keyof typeof statusColors]}`} />
                                        <span className="text-sm font-medium text-slate-300">
                                            {statusLabels[status as keyof typeof statusLabels]}
                                        </span>
                                        <span className="text-xs text-slate-500 bg-slate-700/50 px-2 py-0.5 rounded-full">
                                            {statusTasks.length}
                                        </span>
                                    </div>
                                    <button className="p-1 hover:bg-slate-700 rounded">
                                        <Plus className="w-4 h-4 text-slate-500" />
                                    </button>
                                </div>

                                {/* Tasks */}
                                <div className="flex-1 p-2 space-y-2 overflow-y-auto custom-scrollbar">
                                    {statusTasks.map(task => (
                                        <TaskCard key={task.id} task={task} onClick={() => setSelectedTask(task)} />
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <TaskDetailPanel
                    task={selectedTask}
                    isOpen={!!selectedTask}
                    onClose={() => setSelectedTask(null)}
                />

                <CreateIssueModal
                    isOpen={isCreateModalOpen}
                    onClose={() => setIsCreateModalOpen(false)}
                />
            </div>
        );
    }

    // List View (Backlog, My Tasks, etc.)
    return (
        <div className="flex-1 flex flex-col min-w-0 bg-slate-900">
            {/* Header */}
            <div className="h-14 px-6 flex items-center justify-between border-b border-slate-800 bg-slate-900/80 shrink-0">
                <div>
                    <h1 className="text-lg font-bold text-white">{title}</h1>
                    <p className="text-xs text-slate-500">{subtitle}</p>
                </div>
                <div className="flex items-center space-x-3">
                    <div className="relative">
                        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                        <input
                            type="text"
                            placeholder="Search tasks..."
                            className="pl-9 pr-4 py-1.5 text-sm bg-slate-800 border border-slate-700 rounded-md text-slate-300 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500 w-64"
                        />
                    </div>
                    <button className="flex items-center px-3 py-1.5 text-sm bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-md transition-colors">
                        <Filter className="w-4 h-4 mr-2" />
                        Filter
                    </button>
                    <button
                        onClick={() => setIsCreateModalOpen(true)}
                        className="flex items-center px-3 py-1.5 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors"
                    >
                        <Plus className="w-4 h-4 mr-1" />
                        Create Issue
                    </button>
                </div>
            </div>

            {/* Column Headers */}
            <div className="flex items-center px-4 py-2 bg-slate-800/50 border-b border-slate-700/50 text-xs font-medium text-slate-500 uppercase tracking-wider">
                <span className="w-8" />
                <span className="w-20">Key</span>
                <span className="flex-1">Summary</span>
                <span className="hidden md:block w-32">Labels</span>
                <span className="w-12 text-center">SP</span>
                <span className="w-8" />
                <span className="w-24 text-center">Status</span>
                <span className="w-10" />
                <span className="w-16" />
            </div>

            {/* Task List */}
            <div className="flex-1 overflow-y-auto custom-scrollbar">
                {displayTasks.length > 0 ? (
                    displayTasks.map(task => (
                        <TaskRow key={task.id} task={task} onClick={() => setSelectedTask(task)} />
                    ))
                ) : (
                    <div className="flex items-center justify-center h-64 text-slate-500">
                        <p>No tasks found</p>
                    </div>
                )}
            </div>

            {/* Footer Stats */}
            <div className="px-6 py-3 bg-slate-800/50 border-t border-slate-700/50 flex items-center justify-between text-xs text-slate-500">
                <span>{displayTasks.length} issues</span>
                <span>
                    Total Story Points: {displayTasks.reduce((sum, t) => sum + (t.storyPoints || 0), 0)}
                </span>
            </div>

            <TaskDetailPanel
                task={selectedTask}
                isOpen={!!selectedTask}
                onClose={() => setSelectedTask(null)}
            />

            <CreateIssueModal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
            />
        </div>
    );
}

// Mini Task Card for Kanban
function TaskCard({ task, onClick }: { task: WorkstreamTask; onClick?: () => void }) {
    const typeColors = {
        story: 'bg-green-500',
        task: 'bg-blue-500',
        bug: 'bg-red-500',
        subtask: 'bg-cyan-500',
    };

    return (
        <div onClick={onClick} className="p-3 bg-slate-800 rounded-lg border border-slate-700/50 hover:border-slate-600 transition-colors cursor-pointer group">
            <div className="flex items-start justify-between mb-2">
                <div className={`w-1 h-4 rounded-full ${typeColors[task.type]}`} />
                <span className="text-[10px] font-mono text-slate-500">{task.key}</span>
            </div>
            <p className="text-sm text-slate-200 mb-3 line-clamp-2 group-hover:text-white transition-colors">
                {task.title}
            </p>
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                    {task.storyPoints && (
                        <span className="text-[10px] px-1.5 py-0.5 bg-slate-700 text-slate-400 rounded">
                            {task.storyPoints} SP
                        </span>
                    )}
                    {task.priority === 'highest' || task.priority === 'high' ? (
                        <span className="text-[10px] px-1.5 py-0.5 bg-red-500/20 text-red-400 rounded">
                            {task.priority}
                        </span>
                    ) : null}
                </div>
                {task.assignee && (
                    <img
                        src={task.assignee.avatar}
                        alt={task.assignee.name}
                        className="w-6 h-6 rounded-full ring-2 ring-slate-700"
                        title={task.assignee.name}
                    />
                )}
            </div>
        </div>
    );
}
