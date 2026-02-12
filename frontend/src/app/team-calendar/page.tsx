'use client';

import React, { useState, useEffect } from 'react';
import { MainLayout } from '@/components/MainLayout';
import { ChevronLeft, ChevronRight, Share2, Plus, Calendar as CalendarIcon, Clock, MapPin, X, Loader2 } from 'lucide-react';
import { calendarApi, CalendarEvent, leaveApi, LeaveRequest } from '@/lib/api';

export default function TeamCalendarPage() {
    const [events, setEvents] = useState<CalendarEvent[]>([]);
    const [approvedLeaves, setApprovedLeaves] = useState<LeaveRequest[]>([]);
    const [loading, setLoading] = useState(true);
    const [showNewEventModal, setShowNewEventModal] = useState(false);
    const [newEvent, setNewEvent] = useState({ title: '', date: '', start_time: '', end_time: '', type: 'meeting' as const, description: '' });
    const [saving, setSaving] = useState(false);

    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const monthDays = Array.from({ length: 31 }, (_, i) => i + 1);
    const startOffset = 4; // Jan 1 2026 is Thursday

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [eventsRes, leavesRes] = await Promise.all([
                calendarApi.listEvents(),
                leaveApi.getTeamLeaves().catch(() => ({ data: [] })),
            ]);

            if (eventsRes.data) setEvents(eventsRes.data);
            if (leavesRes.data) {
                const approved = leavesRes.data.filter(l => l.status === 'approved');
                setApprovedLeaves(approved);
            }
        } catch (error) {
            console.error('Error fetching calendar data:', error);
        } finally {
            setLoading(false);
            // alert('Calendar synced successfully!'); 
        }
    };

    const handleSync = async () => {
        await fetchData();
        alert('Calendar synced successfully with external providers!');
    };

    const handleCreateEvent = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newEvent.title || !newEvent.date) return;

        setSaving(true);
        try {
            const res = await calendarApi.createEvent({
                title: newEvent.title,
                date: newEvent.date,
                start_time: newEvent.start_time || undefined,
                end_time: newEvent.end_time || undefined,
                type: newEvent.type as CalendarEvent['type'],
                description: newEvent.description || undefined,
            });
            if (res.data) {
                setEvents(prev => [...prev, res.data!]);
                setShowNewEventModal(false);
                setNewEvent({ title: '', date: '', start_time: '', end_time: '', type: 'meeting', description: '' });
            }
        } catch (error) {
            console.error('Error creating event:', error);
        } finally {
            setSaving(false);
        }
    };

    const getEventForDay = (day: number) => {
        return events.filter(ev => {
            const d = new Date(ev.date);
            return d.getDate() === day;
        });
    };

    const getEventTypeColor = (type: string) => {
        switch (type) {
            case 'holiday': return 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300';
            case 'meeting': return 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300';
            case 'deadline': return 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300';
            case 'out-of-office': return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300';
            default: return 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300';
        }
    };

    const formatEventDate = (dateStr: string) => {
        const d = new Date(dateStr);
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        return { month: months[d.getMonth()], day: String(d.getDate()) };
    };

    // Determine who is out based on approved leaves
    const today = new Date();
    const whoIsOut = approvedLeaves
        .filter(leave => new Date(leave.end_date) >= today)
        .slice(0, 4)
        .map(leave => ({
            name: leave.employee_name,
            until: new Date(leave.end_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        }));

    return (
        <MainLayout>
            <div className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-900 transition-colors duration-300 p-8">
                <div className="max-w-7xl mx-auto h-full flex flex-col">

                    {/* Header */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Team Calendar</h1>
                            <p className="text-gray-500 mt-1">Schedule, Holidays, and Team Availability.</p>
                        </div>
                        <div className="flex gap-3">
                            <button
                                onClick={handleSync}
                                disabled={loading}
                                className="flex items-center gap-2 px-4 py-2 border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors disabled:opacity-50"
                            >
                                <Share2 className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                                <span>Sync</span>
                            </button>
                            <button
                                onClick={() => setShowNewEventModal(true)}
                                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
                            >
                                <Plus className="w-4 h-4" />
                                <span>New Event</span>
                            </button>
                        </div>
                    </div>

                    <div className="flex flex-col lg:flex-row gap-8 flex-1">
                        {/* Main Calendar Section */}
                        <div className="flex-1 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden flex flex-col">
                            <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                                <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                                    January 2026
                                    <span className="text-sm font-normal text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded ml-2">Today: Jan 07</span>
                                </h2>
                                <div className="flex gap-2">
                                    <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"><ChevronLeft className="w-5 h-5" /></button>
                                    <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"><ChevronRight className="w-5 h-5" /></button>
                                </div>
                            </div>

                            <div className="grid grid-cols-7 border-b border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50">
                                {days.map(day => (
                                    <div key={day} className="py-3 text-center text-xs font-semibold uppercase tracking-wider text-gray-500">
                                        {day}
                                    </div>
                                ))}
                            </div>

                            <div className="flex-1 grid grid-cols-7 auto-rows-fr bg-white dark:bg-gray-800 min-h-[500px]">
                                {/* Empty cells */}
                                {Array.from({ length: startOffset }).map((_, i) => (
                                    <div key={`empty-${i}`} className="border-b border-r border-gray-100 dark:border-gray-700/50 p-2 min-h-[100px] bg-gray-50/30 dark:bg-gray-900/30"></div>
                                ))}

                                {monthDays.map(day => {
                                    const dayEvents = getEventForDay(day);

                                    return (
                                        <div
                                            key={day}
                                            className={`
                                        border-b border-r border-gray-100 dark:border-gray-700/50 p-2 min-h-[100px] relative group transition-colors
                                        hover:bg-blue-50/20 dark:hover:bg-blue-900/10
                                    `}
                                        >
                                            <span className={`
                                        inline-flex items-center justify-center w-7 h-7 rounded-full text-sm font-medium
                                        ${day === 7 ? 'bg-blue-600 text-white' : 'text-gray-700 dark:text-gray-300'}
                                    `}>
                                                {day}
                                            </span>

                                            {/* Real Events on Calendar */}
                                            {dayEvents.slice(0, 2).map(ev => (
                                                <div key={ev.id} className={`mt-1 text-[10px] ${getEventTypeColor(ev.type)} px-1.5 py-0.5 rounded truncate font-medium`}>
                                                    {ev.title}
                                                </div>
                                            ))}
                                            {dayEvents.length > 2 && (
                                                <div className="mt-0.5 text-[10px] text-gray-400 font-medium">+{dayEvents.length - 2} more</div>
                                            )}
                                        </div>
                                    )
                                })}
                            </div>
                        </div>

                        {/* Sidebar Info */}
                        <div className="w-full lg:w-80 space-y-6">
                            {/* Events List */}
                            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5 shadow-sm">
                                <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                                    <CalendarIcon className="w-4 h-4 text-blue-500" />
                                    Upcoming Events
                                </h3>
                                {loading ? (
                                    <div className="flex justify-center py-4">
                                        <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />
                                    </div>
                                ) : events.length > 0 ? (
                                    <div className="space-y-4">
                                        {events.slice(0, 5).map(event => {
                                            const { month, day } = formatEventDate(event.date);
                                            return (
                                                <div key={event.id} className="group cursor-pointer">
                                                    <div className="flex items-start gap-3">
                                                        <div className="w-12 h-12 rounded-lg bg-blue-50 dark:bg-blue-900/20 flex flex-col items-center justify-center text-blue-600 dark:text-blue-400 font-bold">
                                                            <span className="text-xs uppercase">{month}</span>
                                                            <span className="text-lg leading-none">{day}</span>
                                                        </div>
                                                        <div className="flex-1">
                                                            <h4 className="text-sm font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors">{event.title}</h4>
                                                            {event.start_time && (
                                                                <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                                                                    <Clock className="w-3 h-3" />
                                                                    {event.start_time}
                                                                </div>
                                                            )}
                                                            {event.description && (
                                                                <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                                                                    <MapPin className="w-3 h-3" />
                                                                    {event.description}
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                ) : (
                                    <p className="text-sm text-gray-400 text-center py-4">No upcoming events</p>
                                )}
                            </div>

                            {/* Who's Out */}
                            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5 shadow-sm">
                                <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-orange-400"></div>
                                    Who&apos;s Out
                                </h3>
                                {whoIsOut.length > 0 ? whoIsOut.map((person, idx) => (
                                    <div key={idx} className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-700/50 last:border-0">
                                        <div className="flex items-center gap-2">
                                            <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(person.name)}&background=random&size=40`} className="w-8 h-8 rounded-full" alt={person.name} />
                                            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{person.name}</span>
                                        </div>
                                        <span className="text-xs text-orange-500 bg-orange-50 dark:bg-orange-900/10 px-2 py-1 rounded font-medium">
                                            Until {person.until}
                                        </span>
                                    </div>
                                )) : (
                                    <p className="text-sm text-gray-400 text-center py-2">Everyone is available!</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* New Event Modal */}
            {showNewEventModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <div className="bg-white dark:bg-gray-800 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden">
                        <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white">New Event</h2>
                            <button onClick={() => setShowNewEventModal(false)} className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full">
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <form onSubmit={handleCreateEvent} className="p-6 space-y-4">
                            <div>
                                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Title</label>
                                <input required type="text" value={newEvent.title} onChange={e => setNewEvent(p => ({ ...p, title: e.target.value }))}
                                    className="w-full mt-1 px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Date</label>
                                    <input required type="date" value={newEvent.date} onChange={e => setNewEvent(p => ({ ...p, date: e.target.value }))}
                                        className="w-full mt-1 px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg outline-none" />
                                </div>
                                <div>
                                    <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Type</label>
                                    <select value={newEvent.type} onChange={e => setNewEvent(p => ({ ...p, type: e.target.value as any }))}
                                        className="w-full mt-1 px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg outline-none">
                                        <option value="meeting">Meeting</option>
                                        <option value="holiday">Holiday</option>
                                        <option value="deadline">Deadline</option>
                                        <option value="out-of-office">Out of Office</option>
                                    </select>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Start Time</label>
                                    <input type="time" value={newEvent.start_time} onChange={e => setNewEvent(p => ({ ...p, start_time: e.target.value }))}
                                        className="w-full mt-1 px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg outline-none" />
                                </div>
                                <div>
                                    <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">End Time</label>
                                    <input type="time" value={newEvent.end_time} onChange={e => setNewEvent(p => ({ ...p, end_time: e.target.value }))}
                                        className="w-full mt-1 px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg outline-none" />
                                </div>
                            </div>
                            <div>
                                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Description</label>
                                <textarea rows={2} value={newEvent.description} onChange={e => setNewEvent(p => ({ ...p, description: e.target.value }))}
                                    className="w-full mt-1 px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg outline-none resize-none" />
                            </div>
                            <button type="submit" disabled={saving} className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold rounded-xl transition-all flex items-center justify-center space-x-2">
                                {saving ? <><Loader2 className="w-5 h-5 animate-spin" /><span>Creating...</span></> : <span>Create Event</span>}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </MainLayout>
    );
}
