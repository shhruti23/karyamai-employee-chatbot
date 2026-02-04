'use client';

import React from 'react';
import { MainLayout } from '@/components/MainLayout';
import { useAuth } from '@/contexts/AuthContext';
import { motion } from 'framer-motion';
import {
    Settings, Shield, Bell, Lock, Database, Server,
    Globe, Palette, Mail, ChevronLeft, Check, AlertCircle
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function AdminSettingsPage() {
    const { user } = useAuth();
    const router = useRouter();

    React.useEffect(() => {
        if (user && user.role !== 'admin') {
            router.push('/login');
        }
    }, [user, router]);

    const settingsCategories = [
        {
            title: 'General Settings',
            icon: Settings,
            color: 'blue',
            items: [
                { label: 'Company Name', value: 'Karyam.ai', type: 'text' },
                { label: 'Default Language', value: 'English (US)', type: 'select' },
                { label: 'Timezone', value: 'UTC-8 (Pacific Time)', type: 'select' },
                { label: 'Date Format', value: 'MM/DD/YYYY', type: 'select' },
            ]
        },
        {
            title: 'Security',
            icon: Lock,
            color: 'red',
            items: [
                { label: 'Two-Factor Authentication', value: 'Required for Admins', type: 'toggle', enabled: true },
                { label: 'Password Policy', value: 'Strong (8+ chars, mixed case, numbers)', type: 'select' },
                { label: 'Session Timeout', value: '30 minutes', type: 'select' },
                { label: 'IP Whitelist', value: 'Not configured', type: 'button', warning: true },
            ]
        },
        {
            title: 'Notifications',
            icon: Bell,
            color: 'amber',
            items: [
                { label: 'Email Notifications', value: 'Enabled', type: 'toggle', enabled: true },
                { label: 'Slack Integration', value: 'Not connected', type: 'button' },
                { label: 'Daily Digest', value: '8:00 AM', type: 'time' },
                { label: 'Critical Alerts', value: 'Immediate', type: 'select' },
            ]
        },
        {
            title: 'Integrations',
            icon: Globe,
            color: 'purple',
            items: [
                { label: 'Google OAuth', value: 'Configured', type: 'status', enabled: true },
                { label: 'Microsoft OAuth', value: 'Configured', type: 'status', enabled: true },
                { label: 'SMTP Server', value: 'smtp.karyam.ai', type: 'text' },
                { label: 'API Rate Limit', value: '1000 requests/hour', type: 'number' },
            ]
        },
        {
            title: 'Database',
            icon: Database,
            color: 'emerald',
            items: [
                { label: 'Database Type', value: 'SQLite', type: 'readonly' },
                { label: 'Auto Backup', value: 'Daily at 2:00 AM', type: 'select' },
                { label: 'Last Backup', value: 'Today, 2:00 AM', type: 'readonly' },
                { label: 'Storage Used', value: '45 MB / 1 GB', type: 'readonly' },
            ]
        },
        {
            title: 'Appearance',
            icon: Palette,
            color: 'pink',
            items: [
                { label: 'Default Theme', value: 'System', type: 'select' },
                { label: 'Primary Color', value: 'Blue (#3B82F6)', type: 'color' },
                { label: 'Logo', value: 'Custom Logo', type: 'file' },
                { label: 'Favicon', value: 'Custom Favicon', type: 'file' },
            ]
        }
    ];

    const getColorClasses = (color: string) => {
        const colors: Record<string, { bg: string; text: string }> = {
            blue: { bg: 'bg-blue-50 dark:bg-blue-900/20', text: 'text-blue-600 dark:text-blue-400' },
            red: { bg: 'bg-red-50 dark:bg-red-900/20', text: 'text-red-600 dark:text-red-400' },
            amber: { bg: 'bg-amber-50 dark:bg-amber-900/20', text: 'text-amber-600 dark:text-amber-400' },
            purple: { bg: 'bg-purple-50 dark:bg-purple-900/20', text: 'text-purple-600 dark:text-purple-400' },
            emerald: { bg: 'bg-emerald-50 dark:bg-emerald-900/20', text: 'text-emerald-600 dark:text-emerald-400' },
            pink: { bg: 'bg-pink-50 dark:bg-pink-900/20', text: 'text-pink-600 dark:text-pink-400' },
        };
        return colors[color] || colors.blue;
    };

    return (
        <MainLayout>
            <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-red-50/30 dark:from-gray-900 dark:via-gray-900 dark:to-red-900/10 p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center space-x-4">
                        <Link
                            href="/admin/dashboard"
                            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                        >
                            <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                        </Link>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">System Settings</h1>
                            <p className="text-gray-600 dark:text-gray-400">Configure your Karyam.ai instance</p>
                        </div>
                    </div>
                    <button className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl font-medium transition-colors">
                        Save Changes
                    </button>
                </div>

                {/* Settings Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {settingsCategories.map((category, catIndex) => {
                        const colors = getColorClasses(category.color);
                        return (
                            <motion.div
                                key={category.title}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: catIndex * 0.1 }}
                                className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-700 overflow-hidden"
                            >
                                <div className="p-6 border-b border-gray-100 dark:border-gray-700">
                                    <div className="flex items-center space-x-3">
                                        <div className={`p-2 rounded-lg ${colors.bg}`}>
                                            <category.icon className={`w-5 h-5 ${colors.text}`} />
                                        </div>
                                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                                            {category.title}
                                        </h2>
                                    </div>
                                </div>
                                <div className="divide-y divide-gray-100 dark:divide-gray-700">
                                    {category.items.map((item, itemIndex) => (
                                        <div
                                            key={item.label}
                                            className="p-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-900/30 transition-colors"
                                        >
                                            <div className="flex items-center space-x-2">
                                                <span className="text-sm text-gray-600 dark:text-gray-300">{item.label}</span>
                                                {item.warning && (
                                                    <AlertCircle className="w-4 h-4 text-amber-500" />
                                                )}
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                {item.type === 'toggle' ? (
                                                    <div className={`w-12 h-6 rounded-full p-1 cursor-pointer transition-colors ${item.enabled ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'}`}>
                                                        <div className={`w-4 h-4 rounded-full bg-white shadow-md transform transition-transform ${item.enabled ? 'translate-x-6' : 'translate-x-0'}`} />
                                                    </div>
                                                ) : item.type === 'status' ? (
                                                    <div className="flex items-center space-x-1">
                                                        <Check className={`w-4 h-4 ${item.enabled ? 'text-green-500' : 'text-gray-400'}`} />
                                                        <span className={`text-sm ${item.enabled ? 'text-green-600 dark:text-green-400' : 'text-gray-500'}`}>
                                                            {item.value}
                                                        </span>
                                                    </div>
                                                ) : (
                                                    <span className="text-sm text-gray-500 dark:text-gray-400">{item.value}</span>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* System Info */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="mt-8 bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-700"
                >
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">System Information</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="p-4 bg-gray-50 dark:bg-gray-900/50 rounded-xl">
                            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Version</p>
                            <p className="font-semibold text-gray-900 dark:text-white">1.0.0</p>
                        </div>
                        <div className="p-4 bg-gray-50 dark:bg-gray-900/50 rounded-xl">
                            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Environment</p>
                            <p className="font-semibold text-gray-900 dark:text-white">Development</p>
                        </div>
                        <div className="p-4 bg-gray-50 dark:bg-gray-900/50 rounded-xl">
                            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Backend</p>
                            <p className="font-semibold text-gray-900 dark:text-white">FastAPI (Python)</p>
                        </div>
                        <div className="p-4 bg-gray-50 dark:bg-gray-900/50 rounded-xl">
                            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Frontend</p>
                            <p className="font-semibold text-gray-900 dark:text-white">Next.js 14</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </MainLayout>
    );
}
