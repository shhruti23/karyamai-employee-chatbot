'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, MoreHorizontal, CheckCircle, XCircle, Calendar, Eye, FileText, Download, Mail } from 'lucide-react';

// Mock Data
interface Candidate {
    id: number;
    name: string;
    role: string;
    email: string;
    phone: string;
    status: 'Applied' | 'Screening' | 'Interview' | 'Offered' | 'Rejected';
    checked: boolean;
    resumeUrl: string; // Mock resume link
    resumeText: string;
    appliedDate: string;
    avatar: string;
}

const INITIAL_CANDIDATES: Candidate[] = [
    {
        id: 1,
        name: 'Michael Scott',
        role: 'Regional Manager',
        email: 'michael.scott@dunder.mifflin.com',
        phone: '+1 555-0101',
        status: 'Applied',
        checked: false,
        resumeUrl: '#',
        resumeText: 'Experienced manager with a passion for paper. "World\'s Best Boss" mug holder.',
        appliedDate: '2026-01-12',
        avatar: 'https://ui-avatars.com/api/?name=Michael+Scott&background=random'
    },
    {
        id: 2,
        name: 'Dwight Schrute',
        role: 'Assistant to the Regional Manager',
        email: 'dwight.schrute@farms.com',
        phone: '+1 555-0102',
        status: 'Interview',
        checked: true,
        resumeUrl: '#',
        resumeText: 'Black belt in Karate. Expert beet farmer. Salesman of the year.',
        appliedDate: '2026-01-10',
        avatar: 'https://ui-avatars.com/api/?name=Dwight+Schrute&background=random'
    },
    {
        id: 3,
        name: 'Jim Halpert',
        role: 'Sales Representative',
        email: 'jim@karyam.ai',
        phone: '+1 555-0103',
        status: 'Screening',
        checked: true,
        resumeUrl: '#',
        resumeText: 'Top salesman. Prank expert. Looking for growth opportunities.',
        appliedDate: '2026-01-11',
        avatar: 'https://ui-avatars.com/api/?name=Jim+Halpert&background=random'
    },
    {
        id: 4,
        name: 'Pam Beesly',
        role: 'Office Administrator',
        email: 'pam@karyam.ai',
        phone: '+1 555-0104',
        status: 'Offered',
        checked: true,
        resumeUrl: '#',
        resumeText: 'Experienced administrator. Artist. Organized and efficient.',
        appliedDate: '2026-01-08',
        avatar: 'https://ui-avatars.com/api/?name=Pam+Beesly&background=random'
    },
    {
        id: 5,
        name: 'Toby Flenderson',
        role: 'HR Rep',
        email: 'toby@karyam.ai',
        phone: '+1 555-0105',
        status: 'Rejected',
        checked: true,
        resumeUrl: '#',
        resumeText: 'HR experience. Quiet and reserved.',
        appliedDate: '2026-01-05',
        avatar: 'https://ui-avatars.com/api/?name=Toby+Flenderson&background=random'
    }
];

export default function RecruitmentPage() {
    const [candidates, setCandidates] = useState<Candidate[]>(INITIAL_CANDIDATES);
    const [selectedTab, setSelectedTab] = useState('All');
    const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);
    const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

    const tabs = ['All', 'Applied', 'Screening', 'Interview', 'Offered', 'Rejected'];

    const filteredCandidates = selectedTab === 'All'
        ? candidates
        : candidates.filter(c => c.status === selectedTab);

    const handleStatusChange = (id: number, newStatus: Candidate['status']) => {
        setCandidates(candidates.map(c => c.id === id ? { ...c, status: newStatus, checked: true } : c));
    };

    const handleViewResume = (candidate: Candidate) => {
        setSelectedCandidate(candidate);
        // Mark as checked when viewed
        if (!candidate.checked) {
            setCandidates(candidates.map(c => c.id === candidate.id ? { ...c, checked: true } : c));
        }
        setIsResumeModalOpen(true);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Recruitment</h1>
                    <p className="text-gray-500 dark:text-gray-400">Manage applicants and hiring pipeline</p>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex space-x-1 border-b border-gray-200 dark:border-gray-700 overflow-x-auto pb-1">
                {tabs.map(tab => (
                    <button
                        key={tab}
                        onClick={() => setSelectedTab(tab)}
                        className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors whitespace-nowrap
                            ${selectedTab === tab
                                ? 'bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400 shadow-sm'
                                : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800'}`}
                    >
                        {tab}
                        <span className="ml-2 text-xs bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded-full text-gray-600 dark:text-gray-300">
                            {tab === 'All' ? candidates.length : candidates.filter(c => c.status === tab).length}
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
                            <th className="px-6 py-4">Role</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4">Applied Date</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                        {filteredCandidates.map((candidate) => (
                            <tr key={candidate.id} className={`hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors ${!candidate.checked ? 'bg-blue-50/30 dark:bg-blue-900/10' : ''}`}>
                                <td className="px-6 py-4">
                                    <div className="flex items-center space-x-3">
                                        <div className="relative">
                                            <img src={candidate.avatar} alt={candidate.name} className="w-10 h-10 rounded-full" />
                                            {!candidate.checked && <span className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full border-2 border-white dark:border-gray-800"></span>}
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold text-gray-900 dark:text-white">{candidate.name}</p>
                                            <p className="text-xs text-gray-500 dark:text-gray-400">{candidate.email}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-300">{candidate.role}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 text-xs font-medium rounded-full 
                                        ${candidate.status === 'Applied' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                                            candidate.status === 'Screening' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' :
                                                candidate.status === 'Interview' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                                                    candidate.status === 'Offered' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' :
                                                        'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'}`}>
                                        {candidate.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">{candidate.appliedDate}</td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center justify-end space-x-2">
                                        <button
                                            onClick={() => handleViewResume(candidate)}
                                            className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                                            title="View Resume"
                                        >
                                            <Eye className="w-4 h-4" />
                                        </button>
                                        <button
                                            onClick={() => handleStatusChange(candidate.id, 'Interview')}
                                            className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                                            title="Schedule Interview"
                                        >
                                            <Calendar className="w-4 h-4" />
                                        </button>
                                        <button
                                            onClick={() => handleStatusChange(candidate.id, 'Rejected')}
                                            className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                            title="Reject"
                                        >
                                            <XCircle className="w-4 h-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Resume Modal */}
            <AnimatePresence>
                {isResumeModalOpen && selectedCandidate && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl w-full max-w-2xl max-h-[80vh] overflow-hidden flex flex-col"
                        >
                            <div className="p-6 border-b border-gray-200 dark:border-gray-800 flex justify-between items-start">
                                <div className="flex items-center space-x-4">
                                    <img src={selectedCandidate.avatar} alt={selectedCandidate.name} className="w-16 h-16 rounded-full" />
                                    <div>
                                        <h2 className="text-xl font-bold text-gray-900 dark:text-white">{selectedCandidate.name}</h2>
                                        <p className="text-gray-500 dark:text-gray-400">{selectedCandidate.role}</p>
                                    </div>
                                </div>
                                <button onClick={() => setIsResumeModalOpen(false)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>

                            <div className="p-6 overflow-y-auto flex-1">
                                <div className="grid grid-cols-2 gap-4 mb-6">
                                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                                        <p className="text-xs text-gray-500 uppercase">Email</p>
                                        <p className="text-sm font-medium dark:text-gray-200">{selectedCandidate.email}</p>
                                    </div>
                                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                                        <p className="text-xs text-gray-500 uppercase">Phone</p>
                                        <p className="text-sm font-medium dark:text-gray-200">{selectedCandidate.phone}</p>
                                    </div>
                                </div>

                                <h3 className="text-sm font-bold uppercase text-gray-500 mb-2">Resume Highlight</h3>
                                <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 text-gray-700 dark:text-gray-300 leading-relaxed font-serif">
                                    {selectedCandidate.resumeText}
                                </div>
                            </div>

                            <div className="p-6 border-t border-gray-200 dark:border-gray-800 flex justify-end space-x-3 bg-gray-50 dark:bg-gray-900/50">
                                <button
                                    onClick={() => handleStatusChange(selectedCandidate.id, 'Rejected')}
                                    className="px-4 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors font-medium text-sm"
                                >
                                    Reject
                                </button>
                                <button
                                    onClick={() => handleStatusChange(selectedCandidate.id, 'Interview')}
                                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-medium text-sm shadow-lg shadow-blue-500/30"
                                >
                                    Schedule Interview
                                </button>
                                <button
                                    onClick={() => handleStatusChange(selectedCandidate.id, 'Offered')}
                                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors font-medium text-sm shadow-lg shadow-emerald-500/30"
                                >
                                    Extend Offer
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
