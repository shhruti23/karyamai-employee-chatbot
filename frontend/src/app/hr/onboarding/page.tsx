'use client';

import React from 'react';
import { UserPlus, CheckSquare, Clock } from 'lucide-react';

const onboardings = [
    { id: 1, name: 'Dwight Schrute', role: 'Assistant Regional Manager', startDate: '2026-02-01', progress: 0, status: 'Not Started' },
    { id: 2, name: 'Jim Halpert', role: 'Sales Rep', startDate: '2026-02-01', progress: 20, status: 'Processing' },
];

export default function OnboardingPage() {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Onboarding</h1>
                <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
                    <UserPlus className="w-4 h-4" />
                    <span>Onboard New Hire</span>
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {onboardings.map((hire) => (
                    <div key={hire.id} className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white">{hire.name}</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400">{hire.role}</p>
                            </div>
                            <span className="px-2 py-1 bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400 text-xs rounded-lg font-medium">
                                Starts {hire.startDate}
                            </span>
                        </div>

                        <div className="space-y-2 mb-4">
                            <div className="flex justify-between text-xs text-gray-500">
                                <span>Progress</span>
                                <span>{hire.progress}%</span>
                            </div>
                            <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2">
                                <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${hire.progress}%` }}></div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                                <CheckSquare className="w-4 h-4 mr-2 text-gray-400" />
                                <span>IT Setup</span>
                            </div>
                            <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                                <CheckSquare className="w-4 h-4 mr-2 text-gray-400" />
                                <span>HR Documents</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
