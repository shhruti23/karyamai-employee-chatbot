'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Briefcase, MapPin, DollarSign, Building, FileText, CheckCircle, Linkedin, Globe, Search } from 'lucide-react';
import { api, JobPosting } from '@/lib/api';

interface PostJobModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
    jobToEdit?: JobPosting;
}

const DEPARTMENTS = ['Engineering', 'Design', 'Product', 'Marketing', 'Sales', 'HR', 'Finance', 'Legal', 'Operations'];
const JOB_TYPES = ['Full-time', 'Part-time', 'Contract', 'Internship', 'Freelance'];
const PLATFORMS = [
    { id: 'linkedin', name: 'LinkedIn', icon: Linkedin },
    { id: 'glassdoor', name: 'Glassdoor', icon: Building },
    { id: 'indeed', name: 'Indeed', icon: Search },
    { id: 'website', name: 'Company Website', icon: Globe },
];

export default function PostJobModal({ isOpen, onClose, onSuccess, jobToEdit }: PostJobModalProps) {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState<Partial<JobPosting>>({
        title: '',
        department: 'Engineering',
        location: '',
        type: 'Full-time',
        description: '',
        requirements: '',
        salary_range: '',
        posting_platforms: ['website'],
        status: 'Open'
    });

    // Populate form data when editing
    React.useEffect(() => {
        if (jobToEdit) {
            setFormData({
                title: jobToEdit.title,
                department: jobToEdit.department,
                location: jobToEdit.location,
                type: jobToEdit.type,
                description: jobToEdit.description,
                requirements: jobToEdit.requirements,
                salary_range: jobToEdit.salary_range,
                posting_platforms: jobToEdit.posting_platforms || [],
                status: jobToEdit.status
            });
        }
    }, [jobToEdit]);

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            let response;
            if (jobToEdit) {
                // @ts-ignore
                response = await api.hr.updateJob(jobToEdit.id, formData);
            } else {
                // @ts-ignore
                response = await api.hr.createJob(formData);
            }

            if (response.error) {
                alert(response.error);
            } else {
                onSuccess();
                onClose();
            }
        } catch (error) {
            console.error('Failed to save job:', error);
            alert('Failed to save job. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const togglePlatform = (platformId: string) => {
        const platforms = formData.posting_platforms || [];
        if (platforms.includes(platformId)) {
            setFormData({ ...formData, posting_platforms: platforms.filter(p => p !== platformId) });
        } else {
            setFormData({ ...formData, posting_platforms: [...platforms, platformId] });
        }
    };

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                />

                <motion.div
                    initial={{ scale: 0.95, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.95, opacity: 0, y: 20 }}
                    className="relative w-full max-w-2xl bg-white dark:bg-gray-900 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
                >
                    {/* Header */}
                    <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                                {jobToEdit ? 'Edit Job Posting' : 'Post a New Job'}
                            </h2>
                            <p className="text-gray-500 dark:text-gray-400 text-sm">
                                {jobToEdit ? 'Update job details and requirements.' : 'Create a new job listing to find talent.'}
                            </p>
                        </div>
                        <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
                            <X className="w-6 h-6 text-gray-500" />
                        </button>
                    </div>

                    {/* Scrollable Content */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
                        <form id="post-job-form" onSubmit={handleSubmit} className="space-y-6">

                            {/* Title & Department */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Job Title</label>
                                    <div className="relative">
                                        <Briefcase className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                                        <input
                                            type="text"
                                            required
                                            placeholder="e.g. Senior Frontend Engineer"
                                            className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                            value={formData.title}
                                            onChange={e => setFormData({ ...formData, title: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Department</label>
                                    <select
                                        className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                        value={formData.department}
                                        onChange={e => setFormData({ ...formData, department: e.target.value })}
                                    >
                                        {DEPARTMENTS.map(dept => (
                                            <option key={dept} value={dept}>{dept}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {/* Location & Type */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Location</label>
                                    <div className="relative">
                                        <MapPin className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                                        <input
                                            type="text"
                                            required
                                            placeholder="e.g. Remote / New York"
                                            className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                            value={formData.location}
                                            onChange={e => setFormData({ ...formData, location: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Job Type</label>
                                    <select
                                        className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                        value={formData.type}
                                        // @ts-ignore
                                        onChange={e => setFormData({ ...formData, type: e.target.value })}
                                    >
                                        {JOB_TYPES.map(type => (
                                            <option key={type} value={type}>{type}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {/* Salary Range */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Salary Range (Optional)</label>
                                <div className="relative">
                                    <DollarSign className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                                    <input
                                        type="text"
                                        placeholder="e.g. $120k - $150k"
                                        className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                        value={formData.salary_range}
                                        onChange={e => setFormData({ ...formData, salary_range: e.target.value })}
                                    />
                                </div>
                            </div>

                            {/* Description */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Job Description</label>
                                <div className="relative">
                                    <FileText className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                                    <textarea
                                        required
                                        rows={4}
                                        placeholder="Describe the role and responsibilities..."
                                        className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
                                        value={formData.description}
                                        onChange={e => setFormData({ ...formData, description: e.target.value })}
                                    />
                                </div>
                            </div>

                            {/* Requirements */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Requirements</label>
                                <div className="relative">
                                    <CheckCircle className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                                    <textarea
                                        rows={4}
                                        placeholder="List the key requirements..."
                                        className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
                                        value={formData.requirements}
                                        onChange={e => setFormData({ ...formData, requirements: e.target.value })}
                                    />
                                </div>
                            </div>

                            {/* Status (Only for editing) */}
                            {jobToEdit && (
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Status</label>
                                    <div className="flex gap-2">
                                        {['Open', 'Closed', 'Draft'].map(status => (
                                            <button
                                                key={status}
                                                type="button"
                                                onClick={() => setFormData({ ...formData, status: status as any })}
                                                className={`px-4 py-2 text-sm font-medium rounded-xl transition-all
                                                    ${formData.status === status
                                                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                                                        : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                                                    }`}
                                            >
                                                {status}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Publishing Platforms */}
                            <div className="space-y-3">
                                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Publish To</label>
                                <div className="grid grid-cols-2 gap-4">
                                    {PLATFORMS.map(platform => {
                                        const isSelected = (formData.posting_platforms || []).includes(platform.id);
                                        const Icon = platform.icon;
                                        return (
                                            <div
                                                key={platform.id}
                                                onClick={() => togglePlatform(platform.id)}
                                                className={`
                                                    cursor-pointer p-3 rounded-xl border flex items-center gap-3 transition-all
                                                    ${isSelected
                                                        ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 ring-1 ring-blue-500/20'
                                                        : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:border-blue-300'
                                                    }
                                                `}
                                            >
                                                <div className={`
                                                    p-2 rounded-lg
                                                    ${isSelected ? 'bg-blue-100 dark:bg-blue-800 text-blue-600 dark:text-blue-200' : 'bg-gray-100 dark:bg-gray-700 text-gray-500'}
                                                `}>
                                                    <Icon className="w-4 h-4" />
                                                </div>
                                                <span className={`text-sm font-medium ${isSelected ? 'text-blue-700 dark:text-blue-300' : 'text-gray-600 dark:text-gray-400'}`}>
                                                    {platform.name}
                                                </span>
                                                {isSelected && <CheckCircle className="w-4 h-4 text-blue-500 ml-auto" />}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                        </form>
                    </div>

                    {/* Footer / Actions */}
                    <div className="p-6 border-t border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/50 flex justify-end gap-3 backdrop-blur-xl">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-5 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-white dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl transition-all"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            form="post-job-form"
                            disabled={loading}
                            className="px-5 py-2.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-xl flex items-center gap-2 shadow-lg shadow-blue-500/20 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <>
                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    <span>{jobToEdit ? 'Saving...' : 'Posting...'}</span>
                                </>
                            ) : (
                                <>
                                    <CheckCircle className="w-4 h-4" />
                                    <span>{jobToEdit ? 'Save Changes' : 'Post Job Now'}</span>
                                </>
                            )}
                        </button>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
