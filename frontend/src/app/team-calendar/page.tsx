'use client';

import React from 'react';
import { MainLayout } from '@/components/MainLayout';
import { ChevronLeft, ChevronRight, Share2, Plus, Calendar as CalendarIcon, Clock, MapPin } from 'lucide-react';

// Mock Data
const events = [
    { id: 1, title: 'Annual Kickoff Meeting', date: 'Jan 07, 2026', time: '10:00 AM', type: 'company', location: 'Main Hall' },
    { id: 2, title: 'Product Launch: Auth v2', date: 'Jan 15, 2026', time: '2:00 PM', type: 'deadline', location: 'Meeting Room A' },
    { id: 3, title: 'Team Building Workshop', date: 'Jan 22, 2026', time: '1:00 PM', type: 'social', location: 'Virtual' },
    { id: 4, title: 'Quarterly Review', date: 'Jan 30, 2026', time: '9:00 AM', type: 'company', location: 'Executive Suite' },
];

const whoIsOut = [
    { name: 'Sarah J.', until: 'Jan 10', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
    { name: 'David K.', until: 'Jan 08', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop' },
];

export default function TeamCalendarPage() {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const monthDays = Array.from({ length: 31 }, (_, i) => i + 1);
    const startOffset = 4; // Jan 1 2026 is Thursday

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
                            <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                                <Share2 className="w-4 h-4" />
                                <span>Sync</span>
                            </button>
                            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm">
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
                                    const isDisabled = day > 7; // Constraint from previous task

                                    return (
                                        <div
                                            key={day}
                                            className={`
                                        border-b border-r border-gray-100 dark:border-gray-700/50 p-2 min-h-[100px] relative group transition-colors
                                        ${isDisabled ? 'bg-gray-50 dark:bg-gray-900/50 opacity-60' : 'hover:bg-blue-50/20 dark:hover:bg-blue-900/10'}
                                    `}
                                        >
                                            <span className={`
                                        inline-flex items-center justify-center w-7 h-7 rounded-full text-sm font-medium
                                        ${day === 7 ? 'bg-blue-600 text-white' : 'text-gray-700 dark:text-gray-300'}
                                        ${day === 1 ? 'text-red-500 font-bold' : ''}
                                    `}>
                                                {day}
                                            </span>

                                            {/* Mock Events on Calendar */}
                                            {day === 1 && <div className="mt-1 text-[10px] bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 px-1.5 py-0.5 rounded truncate font-medium">New Year's Day</div>}
                                            {day === 7 && <div className="mt-1 text-[10px] bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 px-1.5 py-0.5 rounded truncate font-medium">Kickoff Meeting</div>}
                                            {!isDisabled && day !== 1 && day !== 7 && Math.random() > 0.7 && (
                                                <div className="mt-1 text-[10px] bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-1.5 py-0.5 rounded truncate font-medium">Team Sync</div>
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
                                <div className="space-y-4">
                                    {events.map(event => (
                                        <div key={event.id} className="group cursor-pointer">
                                            <div className="flex items-start gap-3">
                                                <div className="w-12 h-12 rounded-lg bg-blue-50 dark:bg-blue-900/20 flex flex-col items-center justify-center text-blue-600 dark:text-blue-400 font-bold">
                                                    <span className="text-xs uppercase">{event.date.split(' ')[0]}</span>
                                                    <span className="text-lg leading-none">{event.date.split(' ')[1].replace(',', '')}</span>
                                                </div>
                                                <div className="flex-1">
                                                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors">{event.title}</h4>
                                                    <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                                                        <Clock className="w-3 h-3" />
                                                        {event.time}
                                                    </div>
                                                    <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                                                        <MapPin className="w-3 h-3" />
                                                        {event.location}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Who's Out */}
                            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5 shadow-sm">
                                <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-orange-400"></div>
                                    Who's Out
                                </h3>
                                {whoIsOut.map((person, idx) => (
                                    <div key={idx} className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-700/50 last:border-0">
                                        <div className="flex items-center gap-2">
                                            <img src={person.avatar} className="w-8 h-8 rounded-full" alt={person.name} />
                                            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{person.name}</span>
                                        </div>
                                        <span className="text-xs text-orange-500 bg-orange-50 dark:bg-orange-900/10 px-2 py-1 rounded font-medium">
                                            Until {person.until}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
