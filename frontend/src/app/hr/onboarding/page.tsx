'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UserPlus, CheckCircle2, Circle, Loader2, Calendar, MoreVertical, RefreshCcw, X, Trash2 } from 'lucide-react';
import { hrApi, OnboardingChecklist, OnboardingTask, employeeApi, Employee } from '@/lib/api';

export default function OnboardingPage() {
    const [checklists, setChecklists] = useState<OnboardingChecklist[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [employees, setEmployees] = useState<Employee[]>([]);
    const [selectedEmployeeId, setSelectedEmployeeId] = useState('');
    const [startDate, setStartDate] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const fetchChecklists = async () => {
        try {
            setIsLoading(true);
            const response = await hrApi.getOnboardingChecklists();
            if (response.error) {
                setError(response.error);
            } else if (response.data) {
                setChecklists(response.data);
                setError(null);
            }
        } catch (err) {
            setError('Failed to fetch onboarding data');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    const fetchEmployees = async () => {
        const response = await employeeApi.list();
        if (response.data) {
            setEmployees(response.data);
        }
    };

    useEffect(() => {
        fetchChecklists();

        // Auto-refresh periodically
        const interval = setInterval(fetchChecklists, 5000 * 60);
        return () => clearInterval(interval);
    }, []);

    const handleOpenModal = () => {
        setIsModalOpen(true);
        fetchEmployees();
        // Default start date to today
        setStartDate(new Date().toISOString().split('T')[0]);
    };

    const handleCreateChecklist = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedEmployeeId || !startDate) return;

        setIsSubmitting(true);
        try {
            const response = await hrApi.createOnboardingChecklist({
                employee_id: selectedEmployeeId,
                start_date: startDate
            });

            if (response.error) {
                alert(response.error); // Simple alert for now
            } else {
                setIsModalOpen(false);
                setSelectedEmployeeId('');
                fetchChecklists(); // Refresh list
            }
        } catch (err) {
            console.error(err);
            alert("Failed to create checklist");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDeleteChecklist = async (id: string) => {
        if (!confirm("Are you sure you want to delete this onboarding checklist?")) return;

        try {
            await hrApi.deleteOnboardingChecklist(id);
            // Optimistic remove
            setChecklists(prev => prev.filter(c => c.id !== id));
        } catch (err) {
            console.error(err);
            alert("Failed to delete checklist");
            fetchChecklists(); // Revert if failed
        }
    };

    if (isLoading && checklists.length === 0) {
        return (
            <div className="flex items-center justify-center h-64">
                <Loader2 className="w-6 h-6 text-blue-600 animate-spin" />
            </div>
        );
    }

    return (
        <div className="space-y-6 p-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-xl font-bold text-gray-900 dark:text-white">Onboarding Pipeline</h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Track integration of new hires</p>
                </div>
                <div className="flex space-x-2">
                    <button
                        onClick={fetchChecklists}
                        className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm"
                        title="Refresh Status"
                    >
                        <RefreshCcw className="w-4 h-4" />
                    </button>
                    <button
                        onClick={handleOpenModal}
                        className="flex items-center space-x-2 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-all shadow-sm text-sm font-medium active:scale-95"
                    >
                        <UserPlus className="w-4 h-4" />
                        <span>New Hire</span>
                    </button>
                </div>
            </div>

            {error && (
                <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-3 rounded-lg border border-red-200 dark:border-red-800 text-sm">
                    {error}
                </div>
            )}

            {checklists.length === 0 && !isLoading && !error ? (
                <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl border border-dashed border-gray-300 dark:border-gray-700">
                    <div className="bg-gray-50 dark:bg-gray-900 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                        <UserPlus className="w-6 h-6 text-gray-400" />
                    </div>
                    <h3 className="text-sm font-medium text-gray-900 dark:text-white">No active onboardings</h3>
                </div>
            ) : (
                <div className="space-y-4">
                    {checklists.map((checklist) => (
                        <ChecklistCard
                            key={checklist.id}
                            checklist={{
                                ...checklist,
                                tasks: [...checklist.tasks].sort((a, b) => a.id.localeCompare(b.id))
                            }}
                            onDelete={() => handleDeleteChecklist(checklist.id)}
                        />
                    ))}
                </div>
            )}

            {/* Create Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full max-w-md overflow-hidden"
                        >
                            <div className="flex justify-between items-center p-6 border-b border-gray-100 dark:border-gray-700">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Start Onboarding</h3>
                                <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300">
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <form onSubmit={handleCreateChecklist} className="p-6 space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Select Employee</label>
                                    <select
                                        required
                                        value={selectedEmployeeId}
                                        onChange={(e) => setSelectedEmployeeId(e.target.value)}
                                        className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-blue-500 focus:border-blue-500"
                                    >
                                        <option value="">-- Select Employee --</option>
                                        {employees.map(emp => (
                                            <option key={emp.id} value={emp.id}>{emp.name} ({emp.department})</option>
                                        ))}
                                    </select>
                                    <p className="text-xs text-gray-500 mt-1">Only active employees are shown</p>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Start Date</label>
                                    <input
                                        type="date"
                                        required
                                        value={startDate}
                                        onChange={(e) => setStartDate(e.target.value)}
                                        className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-blue-500 focus:border-blue-500"
                                    />
                                </div>

                                <div className="pt-4 flex justify-end space-x-3">
                                    <button
                                        type="button"
                                        onClick={() => setIsModalOpen(false)}
                                        className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center"
                                    >
                                        {isSubmitting && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                                        Start Onboarding
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}

function ChecklistCard({ checklist, onDelete }: { checklist: OnboardingChecklist; onDelete: () => void }) {
    const progressPercent = Math.round(checklist.progress);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    // Close menu when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsMenuOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 z-10"
        >
            {/* Compact Header */}
            <div className="flex justify-between items-center mb-6 relative">
                <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-md">
                        {checklist.employee_name.charAt(0)}
                    </div>
                    <div>
                        <h3 className="text-base font-bold text-gray-900 dark:text-white">{checklist.employee_name}</h3>
                        <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                            <Calendar className="w-3 h-3 mr-1" />
                            <span>{checklist.start_date}</span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center space-x-4">
                    <div className="text-right">
                        <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Status</span>
                        <div className="flex items-center justify-end space-x-2">
                            <div className="w-32 h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                                <div className="h-full bg-blue-500 rounded-full transition-all duration-500" style={{ width: `${progressPercent}%` }} />
                            </div>
                            <span className="text-sm font-bold text-gray-900 dark:text-white min-w-[3ch] text-right">{progressPercent}%</span>
                        </div>
                    </div>

                    {/* Menu Button */}
                    <div className="relative" ref={menuRef}>
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="p-1.5 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg text-gray-400 transition-colors"
                        >
                            <MoreVertical className="w-4 h-4" />
                        </button>

                        {/* Dropdown Menu */}
                        <AnimatePresence>
                            {isMenuOpen && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95, y: -5 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95, y: -5 }}
                                    className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 py-1 z-50 origin-top-right"
                                >
                                    <button
                                        onClick={() => { onDelete(); setIsMenuOpen(false); }}
                                        className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center"
                                    >
                                        <Trash2 className="w-4 h-4 mr-2" />
                                        Delete Checklist
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            {/* Linear Process Flow */}
            <div className="relative pt-2 pb-6 px-2">
                {/* Connection Line Layer */}
                <div className="absolute top-5 left-0 w-full h-0.5 bg-gray-100 dark:bg-gray-700 rounded-full" />

                {/* Active Line Layer - controlled by progress percent */}
                <div
                    className="absolute top-5 left-0 h-0.5 bg-blue-500 rounded-full transition-all duration-500"
                    style={{ width: `${progressPercent}%` }}
                />

                {/* Nodes Layer */}
                <div className="relative flex justify-between w-full">
                    {checklist.tasks.map((task) => {
                        const isCompleted = task.status === 'completed';

                        return (
                            <div key={task.id} className="flex flex-col items-center group w-1/4">
                                {/* Status Icon */}
                                <div className={`
                                    w-6 h-6 rounded-full flex items-center justify-center border-2 z-10 transition-all duration-300 bg-white dark:bg-gray-800
                                    ${isCompleted
                                        ? 'border-blue-600 text-blue-600 shadow-md shadow-blue-500/20'
                                        : 'border-gray-300 dark:border-gray-600 text-transparent'
                                    }
                                `}>
                                    <div className={`w-3 h-3 rounded-full transition-all duration-300 ${isCompleted ? 'bg-blue-600' : 'bg-transparent'}`} />
                                </div>

                                {/* Label Section */}
                                <div className="mt-3 text-center px-1">
                                    <p className={`text-xs font-medium leading-tight mb-0.5 transition-colors ${isCompleted ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'
                                        }`}>
                                        {task.title}
                                    </p>
                                    <p className="text-[10px] text-gray-400 dark:text-gray-500">
                                        {task.assignee}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </motion.div>
    );
}
