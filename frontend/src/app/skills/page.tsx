'use client';

import React from 'react';
import { MainLayout } from '@/components/MainLayout';
import { SkillsRadarChart } from '@/components/SkillsRadarChart';
import { ThumbsUp, Award, TrendingUp, Plus, X } from 'lucide-react';

export default function SkillsPage() {
    const [isModalOpen, setIsModalOpen] = React.useState(false);
    const [newSkill, setNewSkill] = React.useState('');
    const [skills, setSkills] = React.useState([
        { name: 'React', count: 42, endorsers: ['https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'] },
        { name: 'System Architecture', count: 28, endorsers: ['https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop'] },
        { name: 'Team Leadership', count: 19, endorsers: [] },
        { name: 'TypeScript', count: 35, endorsers: [] },
    ]);

    const handleAddSkill = () => {
        if (newSkill.trim()) {
            setSkills(prev => [{ name: newSkill, count: 0, endorsers: [] }, ...prev]);
            setNewSkill('');
            setIsModalOpen(false);
        }
    };

    return (
        <MainLayout>
            <div className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-900 transition-colors duration-300 p-8">
                <div className="max-w-7xl mx-auto space-y-8">

                    {/* Header */}
                    <div className="flex justify-between items-center">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Skills & Growth</h1>
                            <p className="text-gray-500 mt-1">Track your professional development and expertise matrix.</p>
                        </div>
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
                        >
                            <Plus className="w-4 h-4" />
                            <span>Add New Skill</span>
                        </button>
                    </div>

                    {/* Main Content Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                        {/* Skill Matrix Chart */}
                        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                                <TrendingUp className="w-5 h-5 text-blue-500" />
                                Skills Matrix
                            </h2>
                            <SkillsRadarChart />
                            <div className="flex justify-center gap-6 mt-4">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full bg-blue-500/50"></div>
                                    <span className="text-sm text-gray-600 dark:text-gray-400">My Skills</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full bg-green-500/30"></div>
                                    <span className="text-sm text-gray-600 dark:text-gray-400">Role Capability</span>
                                </div>
                            </div>
                        </div>

                        {/* Top Skills & Endorsements */}
                        <div className="space-y-6">
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
                                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                                    <ThumbsUp className="w-5 h-5 text-blue-500" />
                                    Endorsements
                                </h2>
                                <div className="space-y-4">
                                    {skills.map((skill, idx) => (
                                        <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-900/50 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                                            <span className="font-semibold text-gray-800 dark:text-gray-200">{skill.name}</span>
                                            <div className="flex items-center gap-3">
                                                <div className="flex -space-x-2">
                                                    {skill.endorsers.map((src, i) => (
                                                        <img key={i} src={src} className="w-6 h-6 rounded-full border-2 border-white dark:border-gray-800" alt="Endorser" />
                                                    ))}
                                                </div>
                                                <div className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-2.5 py-1 rounded-full text-xs font-bold">
                                                    +{skill.count}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-6 text-white shadow-md relative overflow-hidden">
                                <div className="relative z-10">
                                    <h2 className="text-xl font-bold mb-2 flex items-center gap-2">
                                        <Award className="w-5 h-5" />
                                        Certifications
                                    </h2>
                                    <div className="mt-4 flex flex-wrap gap-2">
                                        <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm">AWS Certified Architect</span>
                                        <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm">Google Cloud Pro</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Add Skill Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
                        <div className="flex justify-between items-center p-6 border-b border-gray-100 dark:border-gray-700">
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Add New Skill</h2>
                            <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-500">
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <div className="p-6">
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Skill Name</label>
                            <input
                                type="text"
                                placeholder="e.g. Project Management"
                                value={newSkill}
                                onChange={(e) => setNewSkill(e.target.value)}
                                className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-gray-900 dark:text-white"
                                autoFocus
                                onKeyDown={(e) => e.key === 'Enter' && handleAddSkill()}
                            />
                        </div>
                        <div className="p-6 border-t border-gray-100 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50 flex justify-end space-x-3">
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="px-4 py-2 text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleAddSkill}
                                className="px-4 py-2 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-500/20 transition-colors"
                            >
                                Add Skill
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </MainLayout >
    );
}
