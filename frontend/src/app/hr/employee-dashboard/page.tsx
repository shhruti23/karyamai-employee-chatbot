'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ClipboardList, BookOpen, Clock, Calendar, CheckSquare, Bell, Users, CheckCircle, XCircle, Loader2, Video, ExternalLink } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { interviewApi, InterviewRequest, InterviewSlot } from '@/lib/api';
import ExpenseWidget from '@/components/ExpenseWidget';


export default function HREmployeeDashboard() {
    const { user, isAuthenticated, isLoading: authLoading } = useAuth();
    const router = useRouter();
    const [interviewRequests, setInterviewRequests] = useState<InterviewRequest[]>([]);
    const [upcomingInterviews, setUpcomingInterviews] = useState<InterviewSlot[]>([]);
    const [loading, setLoading] = useState(true);
    const [processingRequest, setProcessingRequest] = useState<string | null>(null);

    useEffect(() => {
        if (authLoading) return;

        if (!isAuthenticated) {
            router.push('/login');
            return;
        }
        fetchInterviewData();

        // Auto-refresh every 15 seconds so interview requests disappear
        // when another employee accepts them
        const intervalId = setInterval(() => {
            refreshInterviewData();
        }, 15000);

        return () => clearInterval(intervalId);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [authLoading, isAuthenticated, router]);

    const fetchInterviewData = async () => {
        setLoading(true);
        try {
            const [requestsRes, upcomingRes] = await Promise.all([
                interviewApi.listRequests(),
                interviewApi.getUpcoming()
            ]);

            if (requestsRes.data) {
                setInterviewRequests(requestsRes.data);
            }
            if (upcomingRes.data) {
                setUpcomingInterviews(upcomingRes.data);
            }
        } catch (err) {
            console.error('Failed to fetch interview data:', err);
        } finally {
            setLoading(false);
        }
    };

    // Silent refresh (no loading spinner) for polling updates
    const refreshInterviewData = async () => {
        try {
            const [requestsRes, upcomingRes] = await Promise.all([
                interviewApi.listRequests(),
                interviewApi.getUpcoming()
            ]);

            if (requestsRes.data) {
                setInterviewRequests(requestsRes.data);
            }
            if (upcomingRes.data) {
                setUpcomingInterviews(upcomingRes.data);
            }
        } catch (err) {
            // Silently fail on refresh - don't disrupt user
            console.debug('Silent refresh failed:', err);
        }
    };

    const handleAcceptRequest = async (requestId: string) => {
        setProcessingRequest(requestId);
        try {
            const response = await interviewApi.acceptRequest(requestId);
            if (response.data) {
                // Remove from requests, add to upcoming
                setInterviewRequests(prev => prev.filter(r => r.id !== requestId));
                setUpcomingInterviews(prev => [...prev, response.data!.slot]);
            } else if (response.error) {
                // Handle 409 conflict - slot already taken by another interviewer
                if (response.error.includes('already been taken') || response.error.includes('already')) {
                    alert('This interview slot has already been accepted by another interviewer. Refreshing your requests...');
                    await refreshInterviewData();
                } else {
                    alert(response.error);
                }
            }
        } catch (err) {
            console.error('Failed to accept request:', err);
            // Refetch to sync state
            await refreshInterviewData();
        } finally {
            setProcessingRequest(null);
        }
    };

    const handleDeclineRequest = async (requestId: string) => {
        setProcessingRequest(requestId);
        try {
            await interviewApi.declineRequest(requestId);
            setInterviewRequests(prev => prev.filter(r => r.id !== requestId));
        } catch (err) {
            console.error('Failed to decline request:', err);
        } finally {
            setProcessingRequest(null);
        }
    };



    const announcements = [
        { id: 1, title: 'New Health Benefits Portal', date: 'Jan 10', content: 'We have migrated to a new provider. Please update your details.' },
        { id: 2, title: 'Quarterly Review Cycle', date: 'Jan 05', content: 'Performance reviews will begin next week.' },
    ];

    const formatDateTime = (isoString: string) => {
        const date = new Date(isoString);
        return date.toLocaleString('en-US', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    if (authLoading || !user) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
            </div>
        );
    }

    const displayUser = user;

    return (
        <div className="space-y-6">
            {/* Wellbeing / Welcome Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 text-white relative overflow-hidden shadow-lg mb-8">
                <div className="relative z-10 flex items-center space-x-6">
                    <img
                        src={displayUser.avatar}
                        alt="Profile"
                        className="w-20 h-20 rounded-full border-4 border-white/20 shadow-xl"
                    />
                    <div>
                        <h1 className="text-3xl font-bold mb-2">Hello, {displayUser.name?.split(' ')[0]}!</h1>
                        <p className="text-blue-100 text-lg">
                            {interviewRequests.length > 0 ? (
                                <>You have <span className="font-bold text-white">{interviewRequests.length} interview request{interviewRequests.length > 1 ? 's' : ''}</span> pending!</>
                            ) : (
                                <>You have <span className="font-bold text-white">2 pending tasks</span> for today. Keep up the good work!</>
                            )}
                        </p>
                    </div>
                </div>
                {/* Decorative circles */}
                <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-48 h-48 bg-black/10 rounded-full blur-3xl"></div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center gap-4">
                    <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                        <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Pending Requests</p>
                        <h4 className="text-2xl font-bold text-gray-900 dark:text-white">{interviewRequests.length}</h4>
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm border border-orange-100 dark:border-orange-900/30 flex items-center gap-4">
                    <div className="p-3 bg-orange-50 dark:bg-orange-900/20 rounded-xl">
                        <Clock className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Hours Logged</p>
                        <h4 className="text-2xl font-bold text-gray-900 dark:text-white">32h</h4>
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm border border-purple-100 dark:border-purple-900/30 flex items-center gap-4">
                    <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
                        <Calendar className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Leave Balance</p>
                        <h4 className="text-2xl font-bold text-gray-900 dark:text-white">12 Days</h4>
                    </div>
                </div>
            </div>

            {/* Main Content Grid - Equal Columns */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {/* Left Column - Interviews */}
                <div className="space-y-6">

                    {/* Interview Requests Card - Always Visible */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden"
                    >
                        <div className="p-4 border-b border-gray-100 dark:border-gray-700 bg-gradient-to-r from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-orange-100 dark:bg-orange-900/40 rounded-lg">
                                        <Users className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900 dark:text-white">Interview Requests</h3>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">Candidates waiting for your availability</p>
                                    </div>
                                </div>
                                {interviewRequests.length > 0 && (
                                    <span className="px-3 py-1 bg-orange-100 dark:bg-orange-900/40 text-orange-700 dark:text-orange-400 text-sm font-semibold rounded-full">
                                        {interviewRequests.length} pending
                                    </span>
                                )}
                            </div>
                        </div>

                        <div className="divide-y divide-gray-100 dark:divide-gray-700">
                            {loading ? (
                                <div className="p-8 flex items-center justify-center">
                                    <Loader2 className="w-6 h-6 animate-spin text-blue-500" />
                                </div>
                            ) : interviewRequests.length === 0 ? (
                                <div className="p-8 text-center text-gray-500 dark:text-gray-400 flex flex-col items-center">
                                    <CheckCircle className="w-12 h-12 mb-3 text-gray-300 dark:text-gray-600" />
                                    <p>No pending interview requests</p>
                                    <p className="text-xs mt-1">Great job! You're all caught up.</p>
                                </div>
                            ) : (
                                interviewRequests.map((request) => (
                                    <motion.div
                                        key={request.id}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                                    >
                                        <div className="flex items-start justify-between gap-4">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <h4 className="font-semibold text-gray-900 dark:text-white">
                                                        {request.candidate_name || 'Unknown Candidate'}
                                                    </h4>
                                                    <span className="px-2 py-0.5 text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full">
                                                        {request.candidate_position || 'Position'}
                                                    </span>
                                                </div>
                                                {request.candidate_skills && (
                                                    <div className="flex flex-wrap gap-1 mb-2">
                                                        {request.candidate_skills.split(',').slice(0, 4).map((skill, i) => (
                                                            <span key={i} className="px-2 py-0.5 text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full">
                                                                {skill.trim()}
                                                            </span>
                                                        ))}
                                                    </div>
                                                )}
                                                {request.slot && (
                                                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                                        <Calendar className="w-4 h-4" />
                                                        <span>{formatDateTime(request.slot.start_time)}</span>
                                                        <span>-</span>
                                                        <span>{new Date(request.slot.end_time).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
                                                    </div>
                                                )}
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <button
                                                    onClick={() => handleDeclineRequest(request.id)}
                                                    disabled={processingRequest === request.id}
                                                    className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors disabled:opacity-50"
                                                    title="Decline"
                                                >
                                                    {processingRequest === request.id ? (
                                                        <Loader2 className="w-5 h-5 animate-spin" />
                                                    ) : (
                                                        <XCircle className="w-5 h-5" />
                                                    )}
                                                </button>
                                                <button
                                                    onClick={() => handleAcceptRequest(request.id)}
                                                    disabled={processingRequest === request.id}
                                                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors font-medium text-sm shadow-lg shadow-emerald-500/30 flex items-center gap-2 disabled:opacity-50"
                                                >
                                                    {processingRequest === request.id ? (
                                                        <Loader2 className="w-4 h-4 animate-spin" />
                                                    ) : (
                                                        <>
                                                            <CheckCircle className="w-4 h-4" />
                                                            Accept
                                                        </>
                                                    )}
                                                </button>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))
                            )}
                        </div>
                    </motion.div>


                    {/* Upcoming Interviews */}
                    {upcomingInterviews.length > 0 && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden"
                        >
                            <div className="p-4 border-b border-gray-100 dark:border-gray-700 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-green-100 dark:bg-green-900/40 rounded-lg">
                                        <Video className="w-5 h-5 text-green-600 dark:text-green-400" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900 dark:text-white">Upcoming Interviews</h3>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">Your scheduled interview sessions</p>
                                    </div>
                                </div>
                            </div>

                            <div className="divide-y divide-gray-100 dark:divide-gray-700">
                                {upcomingInterviews.map((interview) => (
                                    <div key={interview.id} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <h4 className="font-semibold text-gray-900 dark:text-white">
                                                    {interview.candidate_name || 'Candidate Interview'}
                                                </h4>
                                                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mt-1">
                                                    <Calendar className="w-4 h-4" />
                                                    <span>{formatDateTime(interview.start_time)}</span>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                {interview.meet_link && (
                                                    <a
                                                        href={interview.meet_link}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-medium text-sm flex items-center gap-2"
                                                    >
                                                        <Video className="w-4 h-4" />
                                                        Join
                                                    </a>
                                                )}
                                                <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 capitalize">
                                                    {interview.status}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}




                </div>

                {/* Right Column - Announcements & Quick Links */}
                <div className="space-y-6">
                    {/* Expense Widget */}


                    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="font-bold text-gray-900 dark:text-white">Announcements</h3>
                            <Bell className="w-5 h-5 text-gray-400" />
                        </div>
                        <div className="space-y-4">
                            {announcements.map((item) => (
                                <div key={item.id} className="pb-4 border-b border-gray-100 dark:border-gray-700 last:border-0 last:pb-0">
                                    <p className="text-xs text-blue-600 dark:text-blue-400 font-semibold mb-1">{item.date}</p>
                                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">{item.title}</h4>
                                    <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2">{item.content}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
                        <h3 className="font-bold text-gray-900 dark:text-white mb-4">Quick Links</h3>
                        <div className="space-y-2">
                            <button className="w-full text-left px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-700/50 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-sm font-medium text-gray-700 dark:text-gray-200 transition-colors flex items-center">
                                <Users className="w-4 h-4 mr-3 text-gray-500" />
                                Team Directory
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
