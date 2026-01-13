'use client';

import React, { useState } from 'react';
import {
    X,
    MoreHorizontal,
    MessageSquare,
    Paperclip,
    Link2,
    Eye,
    Share2,
    Clock,
    Calendar,
    User,
    Flag,
    Layers,
    Tag,
    CheckCircle2,
    Bug,
    BookOpen,
    ChevronDown,
    Send,
    AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { WorkstreamTask } from '@/lib/workstreamData';
import { employees } from '@/lib/workstreamData';

interface TaskDetailPanelProps {
    task: WorkstreamTask | null;
    isOpen: boolean;
    onClose: () => void;
}

const typeConfig = {
    story: { icon: BookOpen, label: 'Story', color: 'text-green-500', bg: 'bg-green-500' },
    task: { icon: CheckCircle2, label: 'Task', color: 'text-blue-500', bg: 'bg-blue-500' },
    bug: { icon: Bug, label: 'Bug', color: 'text-red-500', bg: 'bg-red-500' },
    subtask: { icon: Layers, label: 'Subtask', color: 'text-cyan-500', bg: 'bg-cyan-500' },
};

const priorityConfig = {
    highest: { label: 'Highest', color: 'text-red-500', bg: 'bg-red-500/20' },
    high: { label: 'High', color: 'text-orange-500', bg: 'bg-orange-500/20' },
    medium: { label: 'Medium', color: 'text-yellow-500', bg: 'bg-yellow-500/20' },
    low: { label: 'Low', color: 'text-blue-500', bg: 'bg-blue-500/20' },
    lowest: { label: 'Lowest', color: 'text-slate-400', bg: 'bg-slate-500/20' },
};

const statusConfig = {
    'todo': { label: 'To Do', color: 'bg-slate-600' },
    'in-progress': { label: 'In Progress', color: 'bg-blue-600' },
    'review': { label: 'In Review', color: 'bg-purple-600' },
    'done': { label: 'Done', color: 'bg-green-600' },
};

export function TaskDetailPanel({ task, isOpen, onClose }: TaskDetailPanelProps) {
    const [comment, setComment] = useState('');
    const [activeTab, setActiveTab] = useState<'details' | 'activity'>('details');

    if (!task) return null;

    const type = typeConfig[task.type];
    const priority = priorityConfig[task.priority];
    const status = statusConfig[task.status];
    const TypeIcon = type.icon;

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

                    {/* Panel */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                        className="fixed right-0 top-0 h-full w-full max-w-2xl bg-slate-900 border-l border-slate-800 z-50 flex flex-col shadow-2xl"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
                            <div className="flex items-center space-x-3">
                                <div className={`w-6 h-6 rounded flex items-center justify-center ${type.bg}`}>
                                    <TypeIcon className="w-4 h-4 text-white" />
                                </div>
                                <span className="text-sm font-mono text-slate-400">{task.key}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <button className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors">
                                    <Eye className="w-4 h-4" />
                                </button>
                                <button className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors">
                                    <Share2 className="w-4 h-4" />
                                </button>
                                <button className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors">
                                    <MoreHorizontal className="w-4 h-4" />
                                </button>
                                <button
                                    onClick={onClose}
                                    className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="flex-1 overflow-y-auto">
                            <div className="p-6">
                                {/* Title */}
                                <h1 className="text-xl font-bold text-white mb-4">{task.title}</h1>

                                {/* Status Bar */}
                                <div className="flex items-center space-x-3 mb-6">
                                    <button className={`px-3 py-1.5 rounded-md text-sm font-medium text-white flex items-center space-x-2 ${status.color}`}>
                                        <span>{status.label}</span>
                                        <ChevronDown className="w-3 h-3" />
                                    </button>
                                </div>

                                {/* Description */}
                                <div className="mb-6">
                                    <h3 className="text-sm font-semibold text-slate-400 mb-2">Description</h3>
                                    <p className="text-slate-300 text-sm leading-relaxed">
                                        {task.description || 'No description provided. Click to add a description.'}
                                    </p>
                                </div>

                                {/* Details Grid */}
                                <div className="grid grid-cols-2 gap-4 mb-6">
                                    {/* Assignee */}
                                    <div className="bg-slate-800/50 rounded-lg p-4">
                                        <div className="flex items-center space-x-2 text-slate-500 text-xs mb-2">
                                            <User className="w-3 h-3" />
                                            <span>Assignee</span>
                                        </div>
                                        {task.assignee ? (
                                            <div className="flex items-center space-x-2">
                                                <img
                                                    src={task.assignee.avatar}
                                                    alt={task.assignee.name}
                                                    className="w-8 h-8 rounded-full"
                                                />
                                                <span className="text-sm text-white font-medium">{task.assignee.name}</span>
                                            </div>
                                        ) : (
                                            <span className="text-sm text-slate-400">Unassigned</span>
                                        )}
                                    </div>

                                    {/* Reporter */}
                                    <div className="bg-slate-800/50 rounded-lg p-4">
                                        <div className="flex items-center space-x-2 text-slate-500 text-xs mb-2">
                                            <User className="w-3 h-3" />
                                            <span>Reporter</span>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <img
                                                src={task.reporter.avatar}
                                                alt={task.reporter.name}
                                                className="w-8 h-8 rounded-full"
                                            />
                                            <span className="text-sm text-white font-medium">{task.reporter.name}</span>
                                        </div>
                                    </div>

                                    {/* Priority */}
                                    <div className="bg-slate-800/50 rounded-lg p-4">
                                        <div className="flex items-center space-x-2 text-slate-500 text-xs mb-2">
                                            <Flag className="w-3 h-3" />
                                            <span>Priority</span>
                                        </div>
                                        <span className={`inline-flex items-center px-2 py-1 rounded text-sm font-medium ${priority.bg} ${priority.color}`}>
                                            {priority.label}
                                        </span>
                                    </div>

                                    {/* Story Points */}
                                    <div className="bg-slate-800/50 rounded-lg p-4">
                                        <div className="flex items-center space-x-2 text-slate-500 text-xs mb-2">
                                            <AlertCircle className="w-3 h-3" />
                                            <span>Story Points</span>
                                        </div>
                                        <span className="text-lg font-bold text-white">
                                            {task.storyPoints || '-'}
                                        </span>
                                    </div>

                                    {/* Due Date */}
                                    <div className="bg-slate-800/50 rounded-lg p-4">
                                        <div className="flex items-center space-x-2 text-slate-500 text-xs mb-2">
                                            <Calendar className="w-3 h-3" />
                                            <span>Due Date</span>
                                        </div>
                                        <span className="text-sm text-white font-medium">
                                            {task.dueDate || 'No due date'}
                                        </span>
                                    </div>

                                    {/* Created */}
                                    <div className="bg-slate-800/50 rounded-lg p-4">
                                        <div className="flex items-center space-x-2 text-slate-500 text-xs mb-2">
                                            <Clock className="w-3 h-3" />
                                            <span>Created</span>
                                        </div>
                                        <span className="text-sm text-white font-medium">
                                            {task.createdAt}
                                        </span>
                                    </div>
                                </div>

                                {/* Labels */}
                                {task.labels && task.labels.length > 0 && (
                                    <div className="mb-6">
                                        <div className="flex items-center space-x-2 text-slate-500 text-xs mb-2">
                                            <Tag className="w-3 h-3" />
                                            <span>Labels</span>
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            {task.labels.map(label => (
                                                <span
                                                    key={label}
                                                    className="px-2 py-1 text-xs rounded-full bg-slate-700 text-slate-300"
                                                >
                                                    {label}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Activity */}
                                <div className="border-t border-slate-800 pt-6 mt-6">
                                    <h3 className="text-sm font-semibold text-slate-400 mb-4">Activity</h3>

                                    {/* Comment Input */}
                                    <div className="flex items-start space-x-3 mb-4">
                                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
                                            JD
                                        </div>
                                        <div className="flex-1 relative">
                                            <textarea
                                                value={comment}
                                                onChange={(e) => setComment(e.target.value)}
                                                placeholder="Add a comment..."
                                                className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-sm text-white placeholder-slate-500 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                rows={2}
                                            />
                                            <button
                                                disabled={!comment.trim()}
                                                className="absolute bottom-3 right-3 p-1.5 rounded bg-blue-600 text-white disabled:opacity-50 disabled:cursor-not-allowed"
                                            >
                                                <Send className="w-3 h-3" />
                                            </button>
                                        </div>
                                    </div>

                                    {/* Activity Items */}
                                    <div className="space-y-4">
                                        <div className="flex items-start space-x-3">
                                            <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center shrink-0">
                                                <Clock className="w-4 h-4 text-slate-400" />
                                            </div>
                                            <div>
                                                <p className="text-sm text-slate-300">
                                                    <span className="font-medium text-white">{task.reporter.name}</span> created this issue
                                                </p>
                                                <span className="text-xs text-slate-500">{task.createdAt}</span>
                                            </div>
                                        </div>

                                        {task.assignee && (
                                            <div className="flex items-start space-x-3">
                                                <img
                                                    src={task.assignee.avatar}
                                                    alt={task.assignee.name}
                                                    className="w-8 h-8 rounded-full shrink-0"
                                                />
                                                <div>
                                                    <p className="text-sm text-slate-300">
                                                        <span className="font-medium text-white">{task.assignee.name}</span> was assigned to this issue
                                                    </p>
                                                    <span className="text-xs text-slate-500">{task.updatedAt}</span>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
