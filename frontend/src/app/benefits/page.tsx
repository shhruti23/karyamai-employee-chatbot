'use client';

import React from 'react';
import { MainLayout } from '@/components/MainLayout';
import { Heart, Umbrella, DollarSign, Clock, Users, ArrowRight, ShieldCheck, Sun } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function BenefitsPage() {
    const router = useRouter();

    const handleCardClick = (feature: string) => {
        router.push(`/benefits/${feature}`);
    };

    return (
        <MainLayout>
            <div className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-900 transition-colors duration-300 p-8">
                <div className="max-w-7xl mx-auto space-y-8">

                    {/* Header */}
                    <div className="bg-gradient-to-r from-indigo-600 to-blue-600 rounded-2xl p-8 text-white shadow-lg relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
                        <div className="relative z-10">
                            <h1 className="text-3xl font-bold mb-2">Your Benefits Package</h1>
                            <p className="text-blue-100 max-w-xl">
                                We are committed to supporting your health, well-being, and future. Explore your enrolled plans and available perks.
                            </p>
                        </div>
                    </div>

                    {/* Quick Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div
                            onClick={() => handleCardClick('health-plan')}
                            className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all cursor-pointer"
                        >
                            <div className="flex items-center gap-4 mb-4">
                                <div className="p-3 bg-red-50 dark:bg-red-900/20 text-red-600 rounded-lg">
                                    <Heart className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Health Plan</p>
                                    <h3 className="font-bold text-gray-900 dark:text-white">Premium PPO</h3>
                                </div>
                            </div>
                            <div className="w-full bg-gray-100 dark:bg-gray-700 h-1.5 rounded-full overflow-hidden mb-2">
                                <div className="bg-red-500 w-3/4 h-full rounded-full"></div>
                            </div>
                            <p className="text-xs text-gray-500">Deductible: $1,200 / $2,000 paid</p>
                        </div>

                        <div
                            onClick={() => handleCardClick('401k')}
                            className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all cursor-pointer"
                        >
                            <div className="flex items-center gap-4 mb-4">
                                <div className="p-3 bg-green-50 dark:bg-green-900/20 text-green-600 rounded-lg">
                                    <DollarSign className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">401(k) Balance</p>
                                    <h3 className="font-bold text-gray-900 dark:text-white">$42,590.00</h3>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 text-xs text-green-600 font-medium">
                                <span>+12% YTD</span>
                                <span className="text-gray-400 font-normal">| 5% Match Active</span>
                            </div>
                        </div>

                        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="p-3 bg-blue-50 dark:bg-blue-900/20 text-blue-600 rounded-lg">
                                    <Clock className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">PTO Balance</p>
                                    <h3 className="font-bold text-gray-900 dark:text-white">124 Hours</h3>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <button
                                    onClick={(e) => { e.stopPropagation(); router.push('/time-absence'); }}
                                    className="flex-1 py-1.5 text-xs font-medium bg-blue-50 dark:bg-blue-900/20 text-blue-600 rounded hover:bg-blue-100 transition-colors"
                                >
                                    Request Off
                                </button>
                                <button
                                    onClick={(e) => { e.stopPropagation(); router.push('/time-absence'); }}
                                    className="flex-1 py-1.5 text-xs font-medium border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 rounded hover:bg-gray-50 transition-colors"
                                >
                                    History
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Detailed Categories */}
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-8 mb-4">Coverage & Perks</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        {/* Item 1 */}
                        <div onClick={() => handleCardClick('insurance')} className="group bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 flex gap-4 hover:border-blue-400 transition-all cursor-pointer">
                            <div className="text-gray-400 group-hover:text-blue-500">
                                <Umbrella className="w-8 h-8" />
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start">
                                    <h3 className="font-bold text-gray-900 dark:text-white">Insurance Coverage</h3>
                                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:translate-x-1 transition-transform" />
                                </div>
                                <p className="text-sm text-gray-500 mt-1 mb-3">Medical, Dental, Vision, and Life Insurance details.</p>
                                <div className="flex gap-2">
                                    <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded">Family Plan</span>
                                    <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded">Active</span>
                                </div>
                            </div>
                        </div>

                        {/* Item 2 */}
                        <div onClick={() => handleCardClick('wellness')} className="group bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 flex gap-4 hover:border-blue-400 transition-all cursor-pointer">
                            <div className="text-gray-400 group-hover:text-amber-500">
                                <Sun className="w-8 h-8" />
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start">
                                    <h3 className="font-bold text-gray-900 dark:text-white">Wellness Program</h3>
                                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:translate-x-1 transition-transform" />
                                </div>
                                <p className="text-sm text-gray-500 mt-1 mb-3">Gym reimbursement, counseling, and wellness apps.</p>
                                <div className="flex gap-2">
                                    <span className="text-xs bg-green-50 dark:bg-green-900/20 text-green-600 px-2 py-1 rounded">$50/mo Credit</span>
                                </div>
                            </div>
                        </div>

                        {/* Item 3 */}
                        <div onClick={() => handleCardClick('legal')} className="group bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 flex gap-4 hover:border-blue-400 transition-all cursor-pointer">
                            <div className="text-gray-400 group-hover:text-purple-500">
                                <ShieldCheck className="w-8 h-8" />
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start">
                                    <h3 className="font-bold text-gray-900 dark:text-white">Legal & Identity</h3>
                                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:translate-x-1 transition-transform" />
                                </div>
                                <p className="text-sm text-gray-500 mt-1 mb-3">Legal assistance plan and identity theft protection.</p>
                                <div className="flex gap-2">
                                    <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded">Enrolled</span>
                                </div>
                            </div>
                        </div>

                        {/* Item 4 */}
                        <div onClick={() => handleCardClick('family-support')} className="group bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 flex gap-4 hover:border-blue-400 transition-all cursor-pointer">
                            <div className="text-gray-400 group-hover:text-indigo-500">
                                <Users className="w-8 h-8" />
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start">
                                    <h3 className="font-bold text-gray-900 dark:text-white">Family Support</h3>
                                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:translate-x-1 transition-transform" />
                                </div>
                                <p className="text-sm text-gray-500 mt-1 mb-3">Parental leave, childcare stipends, and fertility benefits.</p>
                                <div className="flex gap-2">
                                    <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded">Available</span>
                                </div>
                            </div>
                        </div>

                    </div>

                    <div className="mt-8 bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30 rounded-xl p-4 flex items-center justify-center text-center">
                        <p className="text-sm text-blue-700 dark:text-blue-300">
                            Open Enrollment period begins <strong>Nov 1st, 2026</strong>. Changes to your current plan are limited to Qualifying Life Events.
                        </p>
                    </div>

                </div>
            </div>
        </MainLayout>
    );
}
