'use client';

import React, { useState } from 'react';
import { X, ChevronDown, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { projects, employees, epics, sprints } from '@/lib/workstreamData';

interface CreateIssueModalProps {
    isOpen: boolean;
    onClose: () => void;
    defaultStatus?: string;
}

export function CreateIssueModal({ isOpen, onClose, defaultStatus = 'todo' }: CreateIssueModalProps) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [type, setType] = useState<'story' | 'task' | 'bug' | 'subtask'>('task');
    const [priority, setPriority] = useState<'highest' | 'high' | 'medium' | 'low' | 'lowest'>('medium');
    const [assigneeId, setAssigneeId] = useState('');
    const [projectId, setProjectId] = useState('proj-1');
    const [epicId, setEpicId] = useState('');
    const [sprintId, setSprintId] = useState('');
    const [storyPoints, setStoryPoints] = useState<number | ''>('');
    const [dueDate, setDueDate] = useState('');

    const projectEpics = epics.filter(e => e.projectId === projectId);
    const projectSprints = sprints.filter(s => s.projectId === projectId);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim()) return;

        // In a real app, this would call an API to create the issue
        console.log('Creating issue:', {
            title,
            description,
            type,
            priority,
            assigneeId,
            projectId,
            epicId,
            sprintId,
            storyPoints,
            dueDate,
            status: defaultStatus
        });

        // Reset form and close
        setTitle('');
        setDescription('');
        setType('task');
        setPriority('medium');
        setAssigneeId('');
        setEpicId('');
        setSprintId('');
        setStoryPoints('');
        setDueDate('');
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
                        onClick={onClose}
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="fixed inset-0 m-auto max-w-2xl h-fit max-h-[90vh] bg-slate-900 rounded-xl border border-slate-800 shadow-2xl z-50 overflow-hidden flex flex-col"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 shrink-0">
                            <h2 className="text-lg font-bold text-white">Create Issue</h2>
                            <button
                                onClick={onClose}
                                className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
                            {/* Project */}
                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-1.5">Project *</label>
                                <select
                                    value={projectId}
                                    onChange={(e) => setProjectId(e.target.value)}
                                    className="w-full px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    {projects.map(p => (
                                        <option key={p.id} value={p.id}>{p.name} ({p.key})</option>
                                    ))}
                                </select>
                            </div>

                            {/* Issue Type */}
                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-1.5">Issue Type *</label>
                                <div className="grid grid-cols-4 gap-2">
                                    {(['story', 'task', 'bug', 'subtask'] as const).map(t => (
                                        <button
                                            key={t}
                                            type="button"
                                            onClick={() => setType(t)}
                                            className={`px-3 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${type === t
                                                    ? t === 'story' ? 'bg-green-600 text-white'
                                                        : t === 'task' ? 'bg-blue-600 text-white'
                                                            : t === 'bug' ? 'bg-red-600 text-white'
                                                                : 'bg-cyan-600 text-white'
                                                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                                                }`}
                                        >
                                            {t}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Title */}
                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-1.5">Summary *</label>
                                <input
                                    type="text"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    placeholder="What needs to be done?"
                                    className="w-full px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    required
                                />
                            </div>

                            {/* Description */}
                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-1.5">Description</label>
                                <textarea
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    placeholder="Add a description..."
                                    rows={3}
                                    className="w-full px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                                />
                            </div>

                            {/* Two columns */}
                            <div className="grid grid-cols-2 gap-4">
                                {/* Assignee */}
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1.5">Assignee</label>
                                    <select
                                        value={assigneeId}
                                        onChange={(e) => setAssigneeId(e.target.value)}
                                        className="w-full px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option value="">Unassigned</option>
                                        {employees.map(emp => (
                                            <option key={emp.id} value={emp.id}>{emp.name}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* Priority */}
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1.5">Priority</label>
                                    <select
                                        value={priority}
                                        onChange={(e) => setPriority(e.target.value as any)}
                                        className="w-full px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option value="highest">Highest</option>
                                        <option value="high">High</option>
                                        <option value="medium">Medium</option>
                                        <option value="low">Low</option>
                                        <option value="lowest">Lowest</option>
                                    </select>
                                </div>
                            </div>

                            {/* Sprint & Epic */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1.5">Sprint</label>
                                    <select
                                        value={sprintId}
                                        onChange={(e) => setSprintId(e.target.value)}
                                        className="w-full px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option value="">Backlog</option>
                                        {projectSprints.map(s => (
                                            <option key={s.id} value={s.id}>{s.name}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1.5">Epic</label>
                                    <select
                                        value={epicId}
                                        onChange={(e) => setEpicId(e.target.value)}
                                        className="w-full px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option value="">None</option>
                                        {projectEpics.map(e => (
                                            <option key={e.id} value={e.id}>{e.name}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {/* Story Points & Due Date */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1.5">Story Points</label>
                                    <input
                                        type="number"
                                        value={storyPoints}
                                        onChange={(e) => setStoryPoints(e.target.value ? parseInt(e.target.value) : '')}
                                        placeholder="0"
                                        min="0"
                                        className="w-full px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1.5">Due Date</label>
                                    <input
                                        type="date"
                                        value={dueDate}
                                        onChange={(e) => setDueDate(e.target.value)}
                                        className="w-full px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>
                        </form>

                        {/* Footer */}
                        <div className="flex items-center justify-end space-x-3 px-6 py-4 border-t border-slate-800 bg-slate-900/50 shrink-0">
                            <button
                                type="button"
                                onClick={onClose}
                                className="px-4 py-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSubmit}
                                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium shadow-lg shadow-blue-500/20 transition-colors"
                            >
                                Create Issue
                            </button>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
