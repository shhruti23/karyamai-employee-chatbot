'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { MainLayout } from '@/components/MainLayout';
import { PlayCircle, CheckCircle, Clock, AlertCircle, ExternalLink, BookOpen, Award, X, Check, Loader2 } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { learningApi, CourseProgress } from '@/lib/api';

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
    link: string;
    description: string;
}

const GENERAL_COURSES: Course[] = [
    {
        id: 'g1',
        title: 'Cybersecurity Awareness',
        category: 'Security',
        provider: 'Udemy',
        duration: '2h',
        dueDate: 'Jan 30, 2026',
        progress: 0,
        status: 'pending',
        thumbnail: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=225&fit=crop',
        link: 'https://www.udemy.com/course/cybersecurity-awareness-training/',
        description: 'Learn foundational cybersecurity principles and how to protect yourself and the organization from digital threats.'
    },
    {
        id: 'g2',
        title: 'Prevention of Harassment in the Workplace',
        category: 'Compliance',
        provider: 'Coursera',
        duration: '1h 30m',
        dueDate: 'Feb 15, 2026',
        progress: 0,
        status: 'pending',
        thumbnail: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=225&fit=crop',
        link: 'https://www.coursera.org/courses?query=workplace%20harassment',
        description: 'Essential training on recognizing, preventing, and reporting harassment to foster a safe work environment.'
    },
    {
        id: 'g3',
        title: 'Diversity, Equity and Inclusion in the Workplace',
        category: 'Culture',
        provider: 'Coursera (ESSEC)',
        duration: '2h',
        dueDate: 'Feb 28, 2026',
        progress: 10,
        status: 'in-progress',
        thumbnail: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=225&fit=crop',
        link: 'https://www.coursera.org/learn/diversity-inclusion-workplace',
        description: 'Understand the paradoxes of diversity and learn how to manage diversity for greater organizational performance.'
    },
    {
        id: 'g4',
        title: 'GDPR & Data Privacy Fundamentals',
        category: 'Legal',
        provider: 'Udemy',
        duration: '3h',
        dueDate: 'Mar 10, 2026',
        progress: 0,
        status: 'pending',
        thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=225&fit=crop',
        link: 'https://www.udemy.com/course/the-eu-gdpr-an-introduction/',
        description: 'Comprehensive guide to General Data Protection Regulation (GDPR) and data protection principles.'
    }
];

const HR_COURSES: Course[] = [
    {
        id: 'hr1',
        title: 'Human Resource Management: HR for People Managers',
        category: 'HR Management',
        provider: 'Coursera (U of Minnesota)',
        duration: '4 weeks',
        dueDate: 'Mar 01, 2026',
        progress: 25,
        status: 'in-progress',
        thumbnail: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=225&fit=crop',
        link: 'https://www.coursera.org/specializations/human-resource-management',
        description: 'Learn alternative approaches to managing human resources and the diversity of employees.'
    },
    {
        id: 'hr2',
        title: 'People Analytics',
        category: 'Analytics',
        provider: 'Coursera (Wharton)',
        duration: '3 weeks',
        dueDate: 'Mar 15, 2026',
        progress: 0,
        status: 'pending',
        thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=225&fit=crop',
        link: 'https://www.coursera.org/learn/wharton-people-analytics',
        description: 'Data-driven decision-making for managing people, talent acquisition, and performance evaluation.'
    },
    {
        id: 'hr3',
        title: 'Talent Acquisition',
        category: 'Recruiting',
        provider: 'Coursera (HRCI)',
        duration: '4 weeks',
        dueDate: 'Mar 20, 2026',
        progress: 0,
        status: 'pending',
        thumbnail: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&h=225&fit=crop',
        link: 'https://www.coursera.org/learn/talent-acquisition',
        description: 'Strategize, source, and recruit top talent effectively in a competitive market.'
    }
];

const FINANCE_COURSES: Course[] = [
    {
        id: 'fin1',
        title: 'Introduction to Financial Accounting',
        category: 'Accounting',
        provider: 'Coursera (U of Penn)',
        duration: '4 weeks',
        dueDate: 'Mar 01, 2026',
        progress: 40,
        status: 'in-progress',
        thumbnail: 'https://images.unsplash.com/photo-1554224155-9726b30c8898?w=400&h=225&fit=crop',
        link: 'https://www.coursera.org/learn/wharton-accounting',
        description: 'Master the technical skills needed to analyze financial statements and disclosures.'
    },
    {
        id: 'fin2',
        title: 'Introduction to Corporate Finance',
        category: 'Finance',
        provider: 'Coursera (U of Penn)',
        duration: '4 weeks',
        dueDate: 'Mar 15, 2026',
        progress: 0,
        status: 'pending',
        thumbnail: 'https://images.unsplash.com/photo-1611974765270-ca1258634369?w=400&h=225&fit=crop',
        link: 'https://www.coursera.org/learn/wharton-corporate-finance',
        description: 'Understand key financial concepts like time value of money, risk-return tradeoff, and compound interest.'
    },
    {
        id: 'fin3',
        title: 'Financial Markets',
        category: 'Economics',
        provider: 'Coursera (Yale)',
        duration: '7 weeks',
        dueDate: 'Mar 30, 2026',
        progress: 0,
        status: 'pending',
        thumbnail: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=400&h=225&fit=crop',
        link: 'https://www.coursera.org/learn/financial-markets-global',
        description: 'Overview of the ideas, methods, and institutions that permit human society to manage risks and foster enterprise.'
    }
];

// Completion Declaration Modal Component
interface CompletionModalProps {
    course: Course | null;
    isOpen: boolean;
    onClose: () => void;
    onConfirm: (notes: string) => Promise<void>;
    isLoading: boolean;
}

function CompletionModal({ course, isOpen, onClose, onConfirm, isLoading }: CompletionModalProps) {
    const [notes, setNotes] = useState('');
    const [isChecked, setIsChecked] = useState(false);

    if (!isOpen || !course) return null;

    const handleConfirm = async () => {
        if (isChecked) {
            await onConfirm(notes);
            setNotes('');
            setIsChecked(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-lg w-full mx-4 overflow-hidden animate-in fade-in zoom-in duration-200">
                {/* Header with gradient */}
                <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-6 text-white">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-white/20 rounded-full">
                                <Award className="w-6 h-6" />
                            </div>
                            <h2 className="text-xl font-bold">Course Completion Declaration</h2>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-white/20 rounded-full transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-5">
                    {/* Course Info */}
                    <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Course</p>
                        <h3 className="font-semibold text-gray-900 dark:text-white">{course.title}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                            {course.provider} • {course.duration}
                        </p>
                    </div>

                    {/* Declaration Checkbox */}
                    <label className="flex items-start gap-3 p-4 border-2 border-gray-200 dark:border-gray-600 rounded-xl cursor-pointer hover:border-green-300 dark:hover:border-green-700 transition-colors">
                        <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={(e) => setIsChecked(e.target.checked)}
                            className="w-5 h-5 mt-0.5 rounded border-gray-300 text-green-600 focus:ring-green-500"
                        />
                        <span className="text-sm text-gray-700 dark:text-gray-300">
                            I hereby declare that I have <strong>fully completed</strong> this course and understood all the material covered. I confirm this declaration is accurate and truthful.
                        </span>
                    </label>

                    {/* Optional Notes */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Additional Notes (Optional)
                        </label>
                        <textarea
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="Add any comments about your learning experience..."
                            rows={3}
                            className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                        />
                    </div>
                </div>

                {/* Footer */}
                <div className="px-6 py-4 bg-gray-50 dark:bg-gray-700/50 flex items-center justify-end gap-3">
                    <button
                        onClick={onClose}
                        className="px-5 py-2.5 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg font-medium transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleConfirm}
                        disabled={!isChecked || isLoading}
                        className={`px-5 py-2.5 rounded-lg font-medium flex items-center gap-2 transition-all ${isChecked && !isLoading
                                ? 'bg-green-600 hover:bg-green-700 text-white shadow-lg shadow-green-500/25'
                                : 'bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed'
                            }`}
                    >
                        {isLoading ? (
                            <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                Submitting...
                            </>
                        ) : (
                            <>
                                <Check className="w-4 h-4" />
                                Confirm Completion
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}

// Success Toast Component
interface SuccessToastProps {
    message: string;
    isVisible: boolean;
    onClose: () => void;
}

function SuccessToast({ message, isVisible, onClose }: SuccessToastProps) {
    useEffect(() => {
        if (isVisible) {
            const timer = setTimeout(onClose, 4000);
            return () => clearTimeout(timer);
        }
    }, [isVisible, onClose]);

    if (!isVisible) return null;

    return (
        <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom fade-in duration-300">
            <div className="bg-green-600 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3">
                <div className="p-1 bg-white/20 rounded-full">
                    <CheckCircle className="w-5 h-5" />
                </div>
                <span className="font-medium">{message}</span>
                <button onClick={onClose} className="ml-2 hover:bg-white/20 p-1 rounded-full transition-colors">
                    <X className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
}

export default function LearningPage() {
    const { user } = useAuth();
    const [courses, setCourses] = useState<Course[]>([]);
    const [progressMap, setProgressMap] = useState<Record<string, CourseProgress>>({});
    const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');

    // Load courses based on user department
    useEffect(() => {
        let relevantCourses = [...GENERAL_COURSES];

        if (user?.department === 'HR') {
            relevantCourses = [...relevantCourses, ...HR_COURSES];
        } else if (user?.department === 'Accounts') {
            relevantCourses = [...relevantCourses, ...FINANCE_COURSES];
        }

        setCourses(relevantCourses);
    }, [user]);

    // Fetch progress data from API
    const fetchProgress = useCallback(async () => {
        if (!user?.id) return;

        const response = await learningApi.getProgress(user.id);
        if (response.data) {
            const map: Record<string, CourseProgress> = {};
            response.data.forEach(p => {
                map[p.course_id] = p;
            });
            setProgressMap(map);
        }
    }, [user?.id]);

    useEffect(() => {
        fetchProgress();
    }, [fetchProgress]);

    // Merge API progress with static course data
    const getEffectiveCourseData = (course: Course): Course => {
        const apiProgress = progressMap[course.id];
        if (apiProgress) {
            return {
                ...course,
                progress: apiProgress.progress,
                status: apiProgress.status
            };
        }
        return course;
    };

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
            default: return 'Not Started';
        }
    };

    // Handle course click - opens external link and marks as started
    const handleCourseClick = async (course: Course) => {
        // Open the external course link
        window.open(course.link, '_blank', 'noopener,noreferrer');

        // Mark course as started if not already completed
        if (user && !progressMap[course.id]?.status?.includes('completed')) {
            try {
                await learningApi.startCourse(user.id, user.name, {
                    course_id: course.id,
                    course_title: course.title,
                    course_category: course.category,
                    course_provider: course.provider
                });
                // Refresh progress data
                await fetchProgress();
            } catch (error) {
                console.error('Failed to mark course as started:', error);
            }
        }
    };

    // Handle marking course as complete
    const handleMarkComplete = (e: React.MouseEvent, course: Course) => {
        e.stopPropagation(); // Prevent card click
        const effectiveCourse = getEffectiveCourseData(course);
        if (effectiveCourse.status === 'completed') return;

        setSelectedCourse(course);
        setIsModalOpen(true);
    };

    // Handle completion confirmation
    const handleConfirmCompletion = async (notes: string) => {
        if (!user || !selectedCourse) return;

        setIsSubmitting(true);
        try {
            // First ensure the course is started
            if (!progressMap[selectedCourse.id]) {
                await learningApi.startCourse(user.id, user.name, {
                    course_id: selectedCourse.id,
                    course_title: selectedCourse.title,
                    course_category: selectedCourse.category,
                    course_provider: selectedCourse.provider
                });
            }

            // Then mark as complete
            await learningApi.completeCourse(user.id, user.name, {
                course_id: selectedCourse.id,
                declaration_confirmed: true,
                notes: notes || undefined
            });

            // Refresh progress
            await fetchProgress();

            // Close modal and show success
            setIsModalOpen(false);
            setSelectedCourse(null);
            setSuccessMessage(`🎉 Congratulations! You've completed "${selectedCourse.title}"`);
            setShowSuccess(true);
        } catch (error) {
            console.error('Failed to mark course as complete:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    // Calculate stats using effective data
    const effectiveCourses = courses.map(getEffectiveCourseData);
    const completedCount = effectiveCourses.filter(c => c.status === 'completed').length;
    const inProgressCount = effectiveCourses.filter(c => c.status === 'in-progress').length;
    const pendingCount = effectiveCourses.filter(c => c.status === 'pending').length;
    const totalCourses = effectiveCourses.length;
    const overallProgress = totalCourses > 0
        ? Math.round((effectiveCourses.reduce((acc, curr) => acc + curr.progress, 0) / (totalCourses * 100)) * 100)
        : 0;

    return (
        <MainLayout>
            <div className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-900 transition-colors duration-300 p-8">
                <div className="max-w-7xl mx-auto space-y-8">

                    {/* Header Section */}
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Learning & Development</h1>
                        <p className="text-gray-500 mt-2">
                            {user ? `Curated learning path for ${user.department} Department` : 'Track your mandatory training and skill development progress.'}
                        </p>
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
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                                {user?.department === 'HR' ? 'HR Leadership & Compliance' :
                                    user?.department === 'Accounts' ? 'Financial Mastery & Compliance' :
                                        'Assigned Compulsory Training'}
                            </h2>
                            <span className="text-sm text-gray-500 italic">
                                * Click on a course to view details on the provider platform
                            </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {courses.map(course => {
                                const effectiveCourse = getEffectiveCourseData(course);
                                const isCompleted = effectiveCourse.status === 'completed';
                                const isInProgress = effectiveCourse.status === 'in-progress';

                                return (
                                    <div
                                        key={course.id}
                                        onClick={() => handleCourseClick(course)}
                                        className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden shadow-sm hover:shadow-lg hover:border-blue-300 dark:hover:border-blue-700 transition-all cursor-pointer flex flex-col group h-full"
                                    >
                                        {/* Thumbnail */}
                                        <div className="relative h-40 bg-gray-200 dark:bg-gray-700 overflow-hidden">
                                            <img
                                                src={course.thumbnail}
                                                alt={course.title}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                            />
                                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100 backdrop-blur-[2px]">
                                                <div className="bg-white/20 backdrop-blur-md p-3 rounded-full border border-white/50">
                                                    <ExternalLink className="w-8 h-8 text-white" />
                                                </div>
                                            </div>
                                            <div className="absolute top-2 right-2 bg-black/60 text-white text-[10px] px-2 py-1 rounded font-medium backdrop-blur-sm flex items-center">
                                                <BookOpen className="w-3 h-3 mr-1" />
                                                {course.duration}
                                            </div>
                                            {isCompleted && (
                                                <div className="absolute top-2 left-2 bg-green-600 text-white text-[10px] px-2 py-1 rounded font-medium flex items-center gap-1">
                                                    <CheckCircle className="w-3 h-3" />
                                                    Completed
                                                </div>
                                            )}
                                        </div>

                                        {/* Content */}
                                        <div className="p-5 flex-1 flex flex-col">
                                            <div className="flex justify-between items-start mb-2">
                                                <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wide bg-blue-50 dark:bg-blue-900/30 px-2 py-0.5 rounded-md">
                                                    {course.category}
                                                </span>
                                                {isCompleted && (
                                                    <Award className="w-5 h-5 text-yellow-500" />
                                                )}
                                            </div>

                                            <h3 className="font-bold text-gray-900 dark:text-white mb-2 line-clamp-2 text-lg group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                                {course.title}
                                            </h3>

                                            <p className="text-xs text-gray-500 mb-3 line-clamp-2">
                                                {course.description}
                                            </p>

                                            <p className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-4 bg-gray-100 dark:bg-gray-700/50 inline-block px-2 py-1 rounded self-start">
                                                Provided by {course.provider}
                                            </p>

                                            <div className="mt-auto space-y-4">
                                                {/* Progress Bar */}
                                                <div>
                                                    <div className="flex justify-between text-xs mb-1.5">
                                                        <span className="text-gray-500 font-medium">{effectiveCourse.progress}% Complete</span>
                                                    </div>
                                                    <div className="h-2 w-full bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                                                        <div
                                                            className={`h-full rounded-full transition-all duration-500 ${isCompleted ? 'bg-green-500' : 'bg-blue-600'}`}
                                                            style={{ width: `${effectiveCourse.progress}%` }}
                                                        ></div>
                                                    </div>
                                                </div>

                                                <div className="pt-4 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between">
                                                    <div className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusColor(effectiveCourse.status)}`}>
                                                        {getStatusIcon(effectiveCourse.status)}
                                                        {getStatusLabel(effectiveCourse.status)}
                                                    </div>

                                                    {/* Mark Complete Button */}
                                                    {!isCompleted && (isInProgress || effectiveCourse.progress > 0) ? (
                                                        <button
                                                            onClick={(e) => handleMarkComplete(e, course)}
                                                            className="text-xs font-medium text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300 flex items-center gap-1 px-3 py-1.5 bg-green-50 dark:bg-green-900/30 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/50 transition-colors"
                                                        >
                                                            <CheckCircle className="w-3.5 h-3.5" />
                                                            Mark Complete
                                                        </button>
                                                    ) : !isCompleted ? (
                                                        <span className="text-xs text-gray-400 font-medium">Due: {course.dueDate}</span>
                                                    ) : (
                                                        <span className="text-xs text-green-600 dark:text-green-400 font-medium flex items-center gap-1">
                                                            <Award className="w-3.5 h-3.5" />
                                                            Certified
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>

            {/* Completion Modal */}
            <CompletionModal
                course={selectedCourse}
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setSelectedCourse(null);
                }}
                onConfirm={handleConfirmCompletion}
                isLoading={isSubmitting}
            />

            {/* Success Toast */}
            <SuccessToast
                message={successMessage}
                isVisible={showSuccess}
                onClose={() => setShowSuccess(false)}
            />
        </MainLayout>
    );
}
