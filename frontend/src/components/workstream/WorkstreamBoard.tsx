'use client';

import React, { useState } from 'react';
import { TaskCard } from '../TaskCard';
import { Plus } from 'lucide-react';
import type { Task, TaskStatus } from '@/types/dashboard';
import { useWorkstream } from '@/contexts/WorkstreamContext';
import { TaskCreateModal } from './TaskCreateModal';

const columns: { status: TaskStatus; label: string; color: string }[] = [
    { status: 'todo', label: 'To Do', color: 'bg-gray-100/50 dark:bg-gray-800/50' },
    { status: 'in-progress', label: 'In Progress', color: 'bg-blue-50/50 dark:bg-blue-900/20' },
    { status: 'blocked', label: 'Blocked', color: 'bg-red-50/50 dark:bg-red-900/20' },
    { status: 'done', label: 'Done', color: 'bg-green-50/50 dark:bg-green-900/20' }
];

export function WorkstreamBoard() {
    const { tasks, moveTask } = useWorkstream();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [targetStatus, setTargetStatus] = useState<TaskStatus>('todo');

    const handleTaskClick = (task: Task) => {
        // Simple status cycling for demo purposes
        const statuses: TaskStatus[] = ['todo', 'in-progress', 'done'];
        const currentIndex = statuses.indexOf(task.status);
        if (currentIndex !== -1) {
            const nextStatus = statuses[(currentIndex + 1) % statuses.length];
            moveTask(task.id, nextStatus);
        }
    };

    const openCreateModal = (status: TaskStatus) => {
        setTargetStatus(status);
        setIsModalOpen(true);
    };

    return (
        <div className="flex-1 overflow-x-auto p-6 h-full">
            <div className="flex space-x-6 h-full min-w-max">
                {columns.map(column => {
                    const columnTasks = tasks.filter(task => task.status === column.status);

                    return (
                        <div key={column.status} className="flex-shrink-0 w-80 flex flex-col">
                            <div className={`flex items-center justify-between p-3 rounded-lg mb-4 ${column.color}`}>
                                <div className="flex items-center space-x-2">
                                    <h3 className="font-semibold text-gray-900 dark:text-gray-100 ml-1">
                                        {column.label}
                                    </h3>
                                    <span className="bg-white dark:bg-gray-800 px-2 py-0.5 rounded-full text-xs font-bold text-gray-700 dark:text-gray-300 shadow-sm">
                                        {columnTasks.length}
                                    </span>
                                </div>
                                <button
                                    onClick={() => openCreateModal(column.status)}
                                    className="p-1 hover:bg-white/50 dark:hover:bg-gray-700/50 rounded-md transition-colors"
                                >
                                    <Plus className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                                </button>
                            </div>

                            <div className="flex-1 space-y-3 overflow-y-auto pr-2 custom-scrollbar">
                                {columnTasks.map(task => (
                                    <div key={task.id} onClick={() => handleTaskClick(task)}>
                                        <TaskCard task={task} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>

            <TaskCreateModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                status={targetStatus}
            />
        </div>
    );
}
