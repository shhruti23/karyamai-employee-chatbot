'use client';

import React from 'react';
import { MainLayout } from '@/components/MainLayout';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle, ExternalLink, Download, Phone, Shield, Heart, DollarSign, Users } from 'lucide-react';
import { motion } from 'framer-motion';

// Mock Data for Benefits Details
const BENEFITS_DATA: any = {
    'health-plan': {
        title: 'Premium PPO Health Plan',
        provider: 'Blue Cross Blue Shield',
        status: 'Active',
        icon: Heart,
        color: 'text-red-600',
        bgColor: 'bg-red-50',
        description: 'Comprehensive health coverage including medical, dental, and vision. You have access to a wide network of doctors and specialists with no referral required.',
        details: [
            { label: 'Deductible (Individual)', value: '$1,200', sub: '$2,000 paid YTD' },
            { label: 'Co-pay (PCP)', value: '$25' },
            { label: 'Co-pay (Specialist)', value: '$45' },
            { label: 'Out-of-pocket Max', value: '$4,000' },
        ],
        resources: [
            { name: 'Plan Document (PDF)', type: 'download' },
            { name: 'Find a Doctor', type: 'link' },
            { name: 'Claims Center', type: 'link' },
        ]
    },
    '401k': {
        title: '401(k) Retirement Plan',
        provider: 'Fidelity',
        status: 'Active',
        icon: DollarSign,
        color: 'text-green-600',
        bgColor: 'bg-green-50',
        description: 'Grow your savings with our tax-advantaged 401(k) plan. The company matches 50% of your contributions up to 6% of your salary.',
        details: [
            { label: 'Current Balance', value: '$42,590.00', sub: '+12% YTD' },
            { label: 'Contribution Rate', value: '5%' },
            { label: 'YTD Contribution', value: '$8,500' },
            { label: 'Employer Match', value: '$4,250' },
        ],
        resources: [
            { name: 'Change Contribution', type: 'link' },
            { name: 'View Performance', type: 'link' },
            { name: 'Beneficiaries', type: 'link' },
        ]
    },
    'wellness': {
        title: 'Wellness & Gym Reimbursement',
        provider: 'Various',
        status: 'Qualified',
        icon: Users, // Using generic icon
        color: 'text-amber-600',
        bgColor: 'bg-amber-50',
        description: 'Get reimbursed for gym memberships, fitness apps, and wellness classes. We support your journey to a healthier lifestyle.',
        details: [
            { label: 'Monthly Allowance', value: '$50.00' },
            { label: 'Remaining Credit', value: '$25.00' },
            { label: 'Claims Submitted', value: '8' },
            { label: 'Next Reset', value: 'Jan 1, 2027' },
        ],
        resources: [
            { name: 'Submit Receipt', type: 'link' },
            { name: 'Covered Services', type: 'download' },
        ]
    },
    'insurance': {
        title: 'Life & Disability Insurance',
        provider: 'MetLife',
        status: 'Enrolled',
        icon: Shield,
        color: 'text-purple-600',
        bgColor: 'bg-purple-50',
        description: 'Protect your loved ones with company-paid life insurance (2x salary) and optional supplemental coverage.',
        details: [
            { label: 'Basic Life', value: '$150,000' },
            { label: 'AD&D', value: '$150,000' },
            { label: 'Short-term Disability', value: '60% of Salary' },
            { label: 'Beneficiaries', value: '2 Listed' },
        ],
        resources: [
            { name: 'Update Beneficiaries', type: 'link' },
            { name: 'Policy Certificate', type: 'download' },
        ]
    },
    'family-support': {
        title: 'Family & Fertility Support',
        provider: 'Carrot',
        status: 'Available',
        icon: Users,
        color: 'text-indigo-600',
        bgColor: 'bg-indigo-50',
        description: 'Comprehensive support for family planning, including fertility treatments, adoption assistance, and parental coaching.',
        details: [
            { label: 'Fertility Stipend', value: '$10,000 Lifetime' },
            { label: 'Adoption Aid', value: 'Up to $5,000' },
            { label: 'Parental Leave', value: '16 Weeks Paid' },
        ],
        resources: [
            { name: 'Connect with Coach', type: 'link' },
            { name: 'Program Guide', type: 'download' },
        ]
    }
};

export default function BenefitDetailPage() {
    const params = useParams();
    const router = useRouter();
    const type = params.type as string; // 'health-plan', '401k', etc.

    // Fallback if generic or unknown
    const data = BENEFITS_DATA[type] || {
        title: 'Benefit Details',
        provider: 'Karyam Benefits',
        status: 'Active',
        icon: Shield,
        color: 'text-gray-600',
        bgColor: 'bg-gray-50',
        description: 'Details for this benefit are currently being updated. Please contact HR for more information.',
        details: [],
        resources: []
    };

    const Icon = data.icon;

    return (
        <MainLayout>
            <div className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-900 min-h-screen p-8">
                <div className="max-w-4xl mx-auto">
                    <button
                        onClick={() => router.back()}
                        className="flex items-center text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200 mb-6 transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Benefits
                    </button>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white dark:bg-gray-800 rounded-3xl p-8 border border-gray-100 dark:border-gray-700 shadow-xl"
                    >
                        <div className="flex items-start justify-between mb-8">
                            <div className="flex gap-4">
                                <div className={`p-4 rounded-2xl ${data.bgColor} ${data.color}`}>
                                    <Icon className="w-8 h-8" />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{data.title}</h1>
                                        <span className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                                            <CheckCircle className="w-3 h-3" /> {data.status}
                                        </span>
                                    </div>
                                    <p className="text-gray-500 dark:text-gray-400 font-medium">Provider: {data.provider}</p>
                                </div>
                            </div>
                            <button className="px-5 py-2.5 bg-gray-900 dark:bg-gray-700 text-white rounded-xl font-medium hover:bg-gray-800 dark:hover:bg-gray-600 transition-colors shadow-lg shadow-gray-200 dark:shadow-none">
                                Contact Support
                            </button>
                        </div>

                        <p className="text-gray-600 dark:text-gray-300 mb-8 text-lg leading-relaxed border-b border-gray-100 dark:border-gray-700 pb-8">
                            {data.description}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                            <div className="space-y-6">
                                <h3 className="font-bold text-gray-900 dark:text-white text-lg">Key Details</h3>
                                <div className="space-y-4">
                                    {data.details.map((item: any, idx: number) => (
                                        <div key={idx} className="flex justify-between items-center p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                            <span className="text-gray-500 dark:text-gray-400 font-medium">{item.label}</span>
                                            <div className="text-right">
                                                <span className="block font-bold text-gray-900 dark:text-white">{item.value}</span>
                                                {item.sub && <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">{item.sub}</span>}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-6">
                                <h3 className="font-bold text-gray-900 dark:text-white text-lg">Resources</h3>
                                <div className="space-y-3">
                                    {data.resources.map((item: any, idx: number) => (
                                        <button key={idx} className="w-full flex items-center justify-between p-4 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-500 hover:shadow-md transition-all group bg-white dark:bg-gray-800">
                                            <div className="flex items-center gap-3">
                                                {item.type === 'download' ? (
                                                    <div className="p-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                                        <Download className="w-5 h-5" />
                                                    </div>
                                                ) : (
                                                    <div className="p-2 bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-lg group-hover:bg-gray-600 group-hover:text-white transition-colors">
                                                        <ExternalLink className="w-5 h-5" />
                                                    </div>
                                                )}
                                                <span className="font-semibold text-gray-700 dark:text-gray-200 group-hover:text-gray-900 dark:group-hover:text-white">{item.name}</span>
                                            </div>
                                            <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-blue-500 transition-colors" />
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                    </motion.div>
                </div>
            </div>
        </MainLayout>
    );
}
