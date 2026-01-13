'use client';

import React from 'react';
import { MainLayout } from '@/components/MainLayout';
import { PlayCircle, CheckCircle, Clock, AlertCircle } from 'lucide-react';

interface Course {
    id: string;
    title: string;
    category: string;
    provider: string;
    duration: string;
    dueDate: string;
    progress: number;
    status: 'completed' | 'in-progress' | 'pending';
    thumbnail: string;
}

const courses: Course[] = [
    {
        id: '1',
        title: 'Data Security Awareness 2025',
        category: 'Compliance',
        provider: 'SecurEd',
        duration: '45m',
        dueDate: 'Jan 15, 2026',
        progress: 100,
        status: 'completed',
        thumbnail: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=225&fit=crop'
    },
    {
        id: '2',
        title: 'Workplace Harassment Prevention',
        category: 'HR Compliance',
        provider: 'HR Global',
        duration: '1h 30m',
        dueDate: 'Jan 30, 2026',
        progress: 45,
        status: 'in-progress',
        thumbnail: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=225&fit=crop'
    },
    {
        id: '3',
        title: 'GDPR & Privacy Fundamentals',
        category: 'Legal',
        provider: 'DataPrivacy Inc.',
        duration: '2h',
        dueDate: 'Feb 10, 2026',
        progress: 0,
        status: 'pending',
        thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=225&fit=crop'
    },
    {
        id: '4',
        title: 'Phishing Awareness Simulation',
        category: 'Security',
        provider: 'Internal IT',
        duration: '20m',
        dueDate: 'Jan 20, 2026',
        progress: 0,
        status: 'pending',
        thumbnail: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=400&h=225&fit=crop'
    },
    {
        id: '5',
        title: 'Diversity, Equity, and Inclusion (DEI)',
        category: 'Culture',
        provider: 'People Ops',
        duration: '1h',
        dueDate: 'Feb 01, 2026',
        progress: 10,
        status: 'in-progress',
        thumbnail: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=225&fit=crop'
    }
];

export default function LearningPage() {
    const getStatusColor = (status: Course['status']) => {
        switch (status) {
            case 'completed': return 'text-green-600 bg-green-50 dark:bg-green-900/20 dark:text-green-400 border-green-100 dark:border-green-800';
            case 'in-progress': return 'text-blue-600 bg-blue-50 dark:bg-blue-900/20 dark:text-blue-400 border-blue-100 dark:border-blue-800';
            default: return 'text-gray-600 bg-gray-50 dark:bg-gray-800/50 dark:text-gray-400 border-gray-100 dark:border-gray-700';
        }
    };

    const getStatusIcon = (status: Course['status']) => {
        switch (status) {
            case 'completed': return <CheckCircle className="w-4 h-4 mr-1.5" />;
            case 'in-progress': return <Clock className="w-4 h-4 mr-1.5" />;
            default: return <AlertCircle className="w-4 h-4 mr-1.5" />;
        }
    };

    const getStatusLabel = (status: Course['status']) => {
        switch (status) {
            case 'completed': return 'Completed';
            case 'in-progress': return 'In Progress';
            default: return 'Pending';
        }
    };

    // Stats
    const completedCount = courses.filter(c => c.status === 'completed').length;
    const inProgressCount = courses.filter(c => c.status === 'in-progress').length;
    const pendingCount = courses.filter(c => c.status === 'pending').length;
    const totalCourses = courses.length;
    const overallProgress = Math.round((courses.reduce((acc, curr) => acc + curr.progress, 0) / (totalCourses * 100)) * 100);

    return (
        <MainLayout>
            <div className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-900 transition-colors duration-300 p-8">
                <div className="max-w-7xl mx-auto space-y-8">

                    {/* Header Section */}
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Learning & Development</h1>
                        <p className="text-gray-500 mt-2">Track your mandatory training and skill development progress.</p>
                    </div>

                    {/* Stats Overview */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-500 font-medium">Overall Progress</p>
                                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mt-1">{overallProgress}%</h2>
                            </div>
                            <div className="w-16 h-16 rounded-full border-4 border-blue-600 flex items-center justify-center text-blue-600 font-bold bg-blue-50 dark:bg-blue-900/20">
                                {overallProgress}%
                            </div>
                        </div>
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
                            <p className="text-sm text-gray-500 font-medium">Completed</p>
                            <h2 className="text-3xl font-bold text-green-600 dark:text-green-400 mt-1">{completedCount}</h2>
                            <p className="text-xs text-gray-400 mt-1">Courses finished</p>
                        </div>
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
                            <p className="text-sm text-gray-500 font-medium">In Progress</p>
                            <h2 className="text-3xl font-bold text-blue-600 dark:text-blue-400 mt-1">{inProgressCount}</h2>
                            <p className="text-xs text-gray-400 mt-1">Courses active</p>
                        </div>
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
                            <p className="text-sm text-gray-500 font-medium">Pending</p>
                            <h2 className="text-3xl font-bold text-orange-500 mt-1">{pendingCount}</h2>
                            <p className="text-xs text-gray-400 mt-1">Requires attention</p>
                        </div>
                    </div>

                    {/* Courses Grid */}
                    <div>
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Assigned Compulsory Training</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {courses.map(course => (
                                <div key={course.id} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col group">
                                    {/* Thumbnail */}
                                    <div className="relative h-40 bg-gray-200 dark:bg-gray-700">
                                        <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                                            <PlayCircle className="w-12 h-12 text-white drop-shadow-lg" />
                                        </div>
                                        <div className="absolute top-2 right-2 bg-black/60 text-white text-[10px] px-2 py-1 rounded font-medium backdrop-blur-sm">
                                            {course.duration}
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="p-5 flex-1 flex flex-col">
                                        <div className="flex justify-between items-start mb-2">
                                            <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wide">{course.category}</span>
                                        </div>
                                        <h3 className="font-bold text-gray-900 dark:text-white mb-2 line-clamp-2 min-h-[3rem]">{course.title}</h3>
                                        <p className="text-xs text-gray-500 mb-4">Provided by {course.provider}</p>

                                        <div className="mt-auto space-y-4">
                                            {/* Progress Bar */}
                                            <div>
                                                <div className="flex justify-between text-xs mb-1.5">
                                                    <span className="text-gray-500 font-medium">{course.progress}% Complete</span>
                                                </div>
                                                <div className="h-2 w-full bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                                                    <div
                                                        className={`h-full rounded-full transition-all duration-500 ${course.status === 'completed' ? 'bg-green-500' : 'bg-blue-600'}`}
                                                        style={{ width: `${course.progress}%` }}
                                                    ></div>
                                                </div>
                                            </div>

                                            <div className="pt-4 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between">
                                                <div className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusColor(course.status)}`}>
                                                    {getStatusIcon(course.status)}
                                                    {getStatusLabel(course.status)}
                                                </div>
                                                <span className="text-xs text-gray-400 font-medium">Due: {course.dueDate}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
