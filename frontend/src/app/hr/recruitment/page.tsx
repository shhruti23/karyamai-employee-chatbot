'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Calendar, Eye, XCircle, Users, Clock, CheckCircle, AlertCircle, Loader2, Plus, X } from 'lucide-react';
import { hrApi, interviewApi, Candidate, MatchedInterviewer, InterviewSlot, InterviewSlotCreate } from '@/lib/api';

export default function RecruitmentPage() {
    const [candidates, setCandidates] = useState<Candidate[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [selectedTab, setSelectedTab] = useState('all');
    const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);
    const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
    const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);

    // Interview scheduling state
    const [matchedInterviewers, setMatchedInterviewers] = useState<MatchedInterviewer[]>([]);
    const [loadingInterviewers, setLoadingInterviewers] = useState(false);
    const [interviewSlots, setInterviewSlots] = useState<InterviewSlotCreate[]>([]);
    const [existingSlots, setExistingSlots] = useState<InterviewSlot[]>([]);
    const [submittingSlots, setSubmittingSlots] = useState(false);

    const tabs = ['all', 'applied', 'screening', 'interview', 'offer', 'hired', 'rejected'];

    // Fetch candidates on mount
    useEffect(() => {
        fetchCandidates();
    }, []);

    const fetchCandidates = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await hrApi.listCandidates();
            if (response.data) {
                setCandidates(response.data);
            } else if (response.error) {
                setError(response.error);
            }
        } catch (err) {
            setError('Failed to fetch candidates');
        } finally {
            setLoading(false);
        }
    };

    const filteredCandidates = selectedTab === 'all'
        ? candidates
        : candidates.filter(c => c.status === selectedTab);

    const handleStatusChange = async (id: string, newStatus: Candidate['status']) => {
        try {
            const response = await hrApi.updateCandidate(id, { status: newStatus });
            if (response.data) {
                setCandidates(candidates.map(c => c.id === id ? response.data! : c));
            }
        } catch (err) {
            console.error('Failed to update status:', err);
        }
    };

    const handleViewDetails = (candidate: Candidate) => {
        setSelectedCandidate(candidate);
        setIsDetailsModalOpen(true);
    };

    const handleOpenScheduleModal = async (candidate: Candidate) => {
        setSelectedCandidate(candidate);
        setIsScheduleModalOpen(true);
        setLoadingInterviewers(true);
        setInterviewSlots([]);

        // Fetch matched interviewers
        try {
            const [matchedResponse, slotsResponse] = await Promise.all([
                interviewApi.getMatchedInterviewers(candidate.id),
                interviewApi.getCandidateSlots(candidate.id)
            ]);

            if (matchedResponse.data) {
                setMatchedInterviewers(matchedResponse.data);
            }
            if (slotsResponse.data) {
                setExistingSlots(slotsResponse.data);
            }
        } catch (err) {
            console.error('Failed to fetch matched interviewers:', err);
        } finally {
            setLoadingInterviewers(false);
        }
    };

    const addSlot = () => {
        // Add a new empty slot with default times
        const now = new Date();
        now.setHours(now.getHours() + 24); // Tomorrow
        now.setMinutes(0, 0, 0);

        const startTime = now.toISOString().slice(0, 16);
        now.setHours(now.getHours() + 1);
        const endTime = now.toISOString().slice(0, 16);

        setInterviewSlots([...interviewSlots, { start_time: startTime, end_time: endTime }]);
    };

    const removeSlot = (index: number) => {
        setInterviewSlots(interviewSlots.filter((_, i) => i !== index));
    };

    const updateSlot = (index: number, field: 'start_time' | 'end_time', value: string) => {
        const updated = [...interviewSlots];
        updated[index] = { ...updated[index], [field]: value };
        setInterviewSlots(updated);
    };

    const handleSubmitSlots = async () => {
        if (!selectedCandidate || interviewSlots.length === 0) return;

        setSubmittingSlots(true);
        try {
            const response = await interviewApi.submitSlots(selectedCandidate.id, interviewSlots);
            if (response.data) {
                // Update candidate status
                await handleStatusChange(selectedCandidate.id, 'interview');
                setIsScheduleModalOpen(false);
                setInterviewSlots([]);
                // Refetch candidates
                fetchCandidates();
            } else if (response.error) {
                alert(response.error);
            }
        } catch (err) {
            console.error('Failed to submit slots:', err);
            alert('Failed to schedule interviews');
        } finally {
            setSubmittingSlots(false);
        }
    };

    const handleUpdateCandidateSkills = async (skills: string, stage: string) => {
        if (!selectedCandidate) return;

        try {
            const response = await hrApi.updateCandidate(selectedCandidate.id, {
                skills,
                interview_stage: stage
            });
            if (response.data) {
                setSelectedCandidate(response.data);
                setCandidates(candidates.map(c => c.id === selectedCandidate.id ? response.data! : c));
            }
        } catch (err) {
            console.error('Failed to update candidate:', err);
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'applied': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
            case 'screening': return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400';
            case 'interview': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
            case 'offer': return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400';
            case 'hired': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
            case 'rejected': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
            default: return 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400';
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Recruitment</h1>
                    <p className="text-gray-500 dark:text-gray-400">Manage applicants and hiring pipeline with automated interviewer allocation</p>
                </div>
            </div>

            {error && (
                <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 text-red-500" />
                    <span className="text-red-700 dark:text-red-400">{error}</span>
                </div>
            )}

            {/* Tabs */}
            <div className="flex space-x-1 border-b border-gray-200 dark:border-gray-700 overflow-x-auto pb-1">
                {tabs.map(tab => (
                    <button
                        key={tab}
                        onClick={() => setSelectedTab(tab)}
                        className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors whitespace-nowrap capitalize
                            ${selectedTab === tab
                                ? 'bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400 shadow-sm'
                                : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800'}`}
                    >
                        {tab}
                        <span className="ml-2 text-xs bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded-full text-gray-600 dark:text-gray-300">
                            {tab === 'all' ? candidates.length : candidates.filter(c => c.status === tab).length}
                        </span>
                    </button>
                ))}
            </div>

            {/* Candidate List */}
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 dark:bg-gray-900/50 text-gray-500 dark:text-gray-400 text-xs uppercase font-semibold">
                        <tr>
                            <th className="px-6 py-4">Candidate</th>
                            <th className="px-6 py-4">Position</th>
                            <th className="px-6 py-4">Skills</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4">Applied</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                        {filteredCandidates.length === 0 ? (
                            <tr>
                                <td colSpan={6} className="px-6 py-12 text-center text-gray-500 dark:text-gray-400">
                                    No candidates found
                                </td>
                            </tr>
                        ) : (
                            filteredCandidates.map((candidate) => (
                                <tr key={candidate.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-medium">
                                                {candidate.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                                            </div>
                                            <div>
                                                <p className="text-sm font-semibold text-gray-900 dark:text-white">{candidate.name}</p>
                                                <p className="text-xs text-gray-500 dark:text-gray-400">{candidate.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-300">{candidate.position}</td>
                                    <td className="px-6 py-4">
                                        {candidate.skills ? (
                                            <div className="flex flex-wrap gap-1">
                                                {candidate.skills.split(',').slice(0, 3).map((skill, i) => (
                                                    <span key={i} className="px-2 py-0.5 text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full">
                                                        {skill.trim()}
                                                    </span>
                                                ))}
                                                {candidate.skills.split(',').length > 3 && (
                                                    <span className="px-2 py-0.5 text-xs text-gray-500">+{candidate.skills.split(',').length - 3}</span>
                                                )}
                                            </div>
                                        ) : (
                                            <span className="text-xs text-gray-400 italic">No skills set</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 text-xs font-medium rounded-full capitalize ${getStatusColor(candidate.status)}`}>
                                            {candidate.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                                        {new Date(candidate.applied_at).toLocaleDateString()}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center justify-end space-x-2">
                                            <button
                                                onClick={() => handleViewDetails(candidate)}
                                                className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                                                title="View Details"
                                            >
                                                <Eye className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => handleOpenScheduleModal(candidate)}
                                                className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                                                title="Schedule Interview"
                                            >
                                                <Calendar className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => handleStatusChange(candidate.id, 'rejected')}
                                                className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                                title="Reject"
                                            >
                                                <XCircle className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Candidate Details Modal */}
            <AnimatePresence>
                {isDetailsModalOpen && selectedCandidate && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl w-full max-w-2xl max-h-[80vh] overflow-hidden flex flex-col"
                        >
                            <div className="p-6 border-b border-gray-200 dark:border-gray-800 flex justify-between items-start">
                                <div className="flex items-center space-x-4">
                                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xl font-medium">
                                        {selectedCandidate.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-bold text-gray-900 dark:text-white">{selectedCandidate.name}</h2>
                                        <p className="text-gray-500 dark:text-gray-400">{selectedCandidate.position}</p>
                                    </div>
                                </div>
                                <button onClick={() => setIsDetailsModalOpen(false)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                                    <X className="w-6 h-6" />
                                </button>
                            </div>

                            <div className="p-6 overflow-y-auto flex-1 space-y-6">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                                        <p className="text-xs text-gray-500 uppercase">Email</p>
                                        <p className="text-sm font-medium dark:text-gray-200">{selectedCandidate.email}</p>
                                    </div>
                                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                                        <p className="text-xs text-gray-500 uppercase">Phone</p>
                                        <p className="text-sm font-medium dark:text-gray-200">{selectedCandidate.phone || 'N/A'}</p>
                                    </div>
                                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                                        <p className="text-xs text-gray-500 uppercase">Department</p>
                                        <p className="text-sm font-medium dark:text-gray-200">{selectedCandidate.department}</p>
                                    </div>
                                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                                        <p className="text-xs text-gray-500 uppercase">Status</p>
                                        <span className={`px-2 py-1 text-xs font-medium rounded-full capitalize ${getStatusColor(selectedCandidate.status)}`}>
                                            {selectedCandidate.status}
                                        </span>
                                    </div>
                                </div>

                                {/* Skills Section */}
                                <div>
                                    <h3 className="text-sm font-bold uppercase text-gray-500 mb-2">Required Skills (for interviewer matching)</h3>
                                    <SkillsEditor
                                        skills={selectedCandidate.skills || ''}
                                        stage={selectedCandidate.interview_stage || 'L1'}
                                        onSave={handleUpdateCandidateSkills}
                                    />
                                </div>

                                {selectedCandidate.notes && (
                                    <div>
                                        <h3 className="text-sm font-bold uppercase text-gray-500 mb-2">Notes</h3>
                                        <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 text-gray-700 dark:text-gray-300">
                                            {selectedCandidate.notes}
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="p-6 border-t border-gray-200 dark:border-gray-800 flex justify-end space-x-3 bg-gray-50 dark:bg-gray-900/50">
                                <button
                                    onClick={() => handleStatusChange(selectedCandidate.id, 'rejected')}
                                    className="px-4 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors font-medium text-sm"
                                >
                                    Reject
                                </button>
                                <button
                                    onClick={() => {
                                        setIsDetailsModalOpen(false);
                                        handleOpenScheduleModal(selectedCandidate);
                                    }}
                                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-medium text-sm shadow-lg shadow-blue-500/30"
                                >
                                    Schedule Interview
                                </button>
                                <button
                                    onClick={() => handleStatusChange(selectedCandidate.id, 'offer')}
                                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors font-medium text-sm shadow-lg shadow-emerald-500/30"
                                >
                                    Extend Offer
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Schedule Interview Modal */}
            <AnimatePresence>
                {isScheduleModalOpen && selectedCandidate && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl w-full max-w-3xl max-h-[85vh] overflow-hidden flex flex-col"
                        >
                            <div className="p-6 border-b border-gray-200 dark:border-gray-800">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Schedule Interview</h2>
                                        <p className="text-gray-500 dark:text-gray-400">For {selectedCandidate.name} - {selectedCandidate.position}</p>
                                    </div>
                                    <button onClick={() => setIsScheduleModalOpen(false)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                                        <X className="w-6 h-6" />
                                    </button>
                                </div>
                            </div>

                            <div className="p-6 overflow-y-auto flex-1 space-y-6">
                                {/* Matched Interviewers Section */}
                                <div>
                                    <h3 className="text-sm font-bold uppercase text-gray-500 mb-3 flex items-center gap-2">
                                        <Users className="w-4 h-4" />
                                        Qualified Interviewers
                                    </h3>

                                    {loadingInterviewers ? (
                                        <div className="flex items-center justify-center p-8">
                                            <Loader2 className="w-6 h-6 animate-spin text-blue-500" />
                                        </div>
                                    ) : matchedInterviewers.length === 0 ? (
                                        <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                                            <div className="flex items-center gap-2 text-yellow-700 dark:text-yellow-400">
                                                <AlertCircle className="w-5 h-5" />
                                                <span>No qualified interviewers found. Make sure:
                                                    <ul className="list-disc ml-6 mt-1 text-sm">
                                                        <li>Candidate has skills set</li>
                                                        <li>Employees have matching skills and is_interviewer enabled</li>
                                                    </ul>
                                                </span>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="grid grid-cols-2 gap-3">
                                            {matchedInterviewers.map((interviewer) => (
                                                <div key={interviewer.id} className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-teal-600 flex items-center justify-center text-white text-sm font-medium">
                                                            {interviewer.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                                                        </div>
                                                        <div className="flex-1 min-w-0">
                                                            <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{interviewer.name}</p>
                                                            <p className="text-xs text-gray-500 dark:text-gray-400">{interviewer.department}</p>
                                                            {interviewer.interview_level && (
                                                                <span className="text-xs px-2 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full">
                                                                    {interviewer.interview_level}
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* Existing Slots */}
                                {existingSlots.length > 0 && (
                                    <div>
                                        <h3 className="text-sm font-bold uppercase text-gray-500 mb-3 flex items-center gap-2">
                                            <Clock className="w-4 h-4" />
                                            Existing Interview Slots
                                        </h3>
                                        <div className="space-y-2">
                                            {existingSlots.map((slot) => (
                                                <div key={slot.id} className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg flex justify-between items-center">
                                                    <div>
                                                        <p className="text-sm font-medium dark:text-white">
                                                            {new Date(slot.start_time).toLocaleString()} - {new Date(slot.end_time).toLocaleTimeString()}
                                                        </p>
                                                        {slot.interviewer_name && (
                                                            <p className="text-xs text-gray-500">Interviewer: {slot.interviewer_name}</p>
                                                        )}
                                                    </div>
                                                    <span className={`px-2 py-1 text-xs font-medium rounded-full capitalize
                                                        ${slot.status === 'scheduled' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                                                            slot.status === 'proposed' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                                                                'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'}`}>
                                                        {slot.status}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Add New Slots */}
                                <div>
                                    <div className="flex justify-between items-center mb-3">
                                        <h3 className="text-sm font-bold uppercase text-gray-500 flex items-center gap-2">
                                            <Calendar className="w-4 h-4" />
                                            Add Interview Time Slots
                                        </h3>
                                        <button
                                            onClick={addSlot}
                                            className="flex items-center gap-1 px-3 py-1.5 text-sm bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors"
                                        >
                                            <Plus className="w-4 h-4" />
                                            Add Slot
                                        </button>
                                    </div>

                                    {interviewSlots.length === 0 ? (
                                        <div className="p-8 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl text-center">
                                            <Calendar className="w-12 h-12 mx-auto text-gray-300 dark:text-gray-600 mb-3" />
                                            <p className="text-gray-500 dark:text-gray-400">No slots added yet</p>
                                            <p className="text-sm text-gray-400 dark:text-gray-500">Click "Add Slot" to propose interview times</p>
                                        </div>
                                    ) : (
                                        <div className="space-y-3">
                                            {interviewSlots.map((slot, index) => (
                                                <div key={index} className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700">
                                                    <div className="flex items-center gap-4">
                                                        <div className="flex-1 grid grid-cols-2 gap-4">
                                                            <div>
                                                                <label className="block text-xs text-gray-500 mb-1">Start Time</label>
                                                                <input
                                                                    type="datetime-local"
                                                                    value={slot.start_time}
                                                                    onChange={(e) => updateSlot(index, 'start_time', e.target.value)}
                                                                    className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                                />
                                                            </div>
                                                            <div>
                                                                <label className="block text-xs text-gray-500 mb-1">End Time</label>
                                                                <input
                                                                    type="datetime-local"
                                                                    value={slot.end_time}
                                                                    onChange={(e) => updateSlot(index, 'end_time', e.target.value)}
                                                                    className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                                />
                                                            </div>
                                                        </div>
                                                        <button
                                                            onClick={() => removeSlot(index)}
                                                            className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                                        >
                                                            <X className="w-4 h-4" />
                                                        </button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="p-6 border-t border-gray-200 dark:border-gray-800 flex justify-end space-x-3 bg-gray-50 dark:bg-gray-900/50">
                                <button
                                    onClick={() => setIsScheduleModalOpen(false)}
                                    className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors font-medium text-sm"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleSubmitSlots}
                                    disabled={interviewSlots.length === 0 || matchedInterviewers.length === 0 || submittingSlots}
                                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white rounded-lg transition-colors font-medium text-sm shadow-lg shadow-blue-500/30 flex items-center gap-2"
                                >
                                    {submittingSlots && <Loader2 className="w-4 h-4 animate-spin" />}
                                    Broadcast to Interviewers
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}

// Skills Editor Component
function SkillsEditor({ skills, stage, onSave }: { skills: string; stage: string; onSave: (skills: string, stage: string) => void }) {
    const [isEditing, setIsEditing] = useState(false);
    const [editSkills, setEditSkills] = useState(skills);
    const [editStage, setEditStage] = useState(stage);

    const handleSave = () => {
        onSave(editSkills, editStage);
        setIsEditing(false);
    };

    if (!isEditing) {
        return (
            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700">
                <div className="flex justify-between items-start mb-2">
                    <div>
                        <span className="text-xs text-gray-500">Interview Level: </span>
                        <span className="px-2 py-0.5 text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full">
                            {stage || 'Not set'}
                        </span>
                    </div>
                    <button
                        onClick={() => setIsEditing(true)}
                        className="text-xs text-blue-600 dark:text-blue-400 hover:underline"
                    >
                        Edit
                    </button>
                </div>
                {skills ? (
                    <div className="flex flex-wrap gap-2">
                        {skills.split(',').map((skill, i) => (
                            <span key={i} className="px-2 py-1 text-sm bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 rounded-lg border border-gray-200 dark:border-gray-700">
                                {skill.trim()}
                            </span>
                        ))}
                    </div>
                ) : (
                    <p className="text-sm text-gray-400 italic">No skills set - click Edit to add</p>
                )}
            </div>
        );
    }

    return (
        <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-blue-200 dark:border-blue-800 space-y-3">
            <div>
                <label className="block text-xs text-gray-500 mb-1">Interview Level</label>
                <select
                    value={editStage}
                    onChange={(e) => setEditStage(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
                >
                    <option value="L1">L1 - Junior</option>
                    <option value="L2">L2 - Mid</option>
                    <option value="Senior">Senior</option>
                    <option value="Lead">Lead</option>
                    <option value="Manager">Manager</option>
                </select>
            </div>
            <div>
                <label className="block text-xs text-gray-500 mb-1">Required Skills (comma-separated)</label>
                <input
                    type="text"
                    value={editSkills}
                    onChange={(e) => setEditSkills(e.target.value)}
                    placeholder="Python, React, SQL, etc."
                    className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
                />
            </div>
            <div className="flex justify-end gap-2">
                <button
                    onClick={() => setIsEditing(false)}
                    className="px-3 py-1.5 text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                >
                    Cancel
                </button>
                <button
                    onClick={handleSave}
                    className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                    Save
                </button>
            </div>
        </div>
    );
}
