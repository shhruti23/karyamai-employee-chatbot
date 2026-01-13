import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface FullCalendarProps {
    isOpen: boolean;
    onClose: () => void;
}

interface DayData {
    date: Date;
    isCurrentMonth: boolean;
    isToday: boolean;
    attendance?: {
        present: string[]; // List of names
        absent: string[];  // List of names
    };
    holiday?: string;
    isDisabled?: boolean;
}

export function FullCalendar({ isOpen, onClose }: FullCalendarProps) {
    // Default to Jan 2026 as per user context
    const [currentDate, setCurrentDate] = useState(new Date(2026, 0, 1)); // Jan 2026

    const getDaysInMonth = (date: Date): DayData[] => {
        const year = date.getFullYear();
        const month = date.getMonth();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);

        const days: DayData[] = [];

        // Previous month filler
        const startPadding = firstDay.getDay();
        for (let i = startPadding - 1; i >= 0; i--) {
            days.push({
                date: new Date(year, month, -i),
                isCurrentMonth: false,
                isToday: false
            });
        }

        // Current month
        for (let i = 1; i <= lastDay.getDate(); i++) {
            const d = new Date(year, month, i);
            const isRefDate = d.getDate() === 7 && d.getMonth() === 0 && d.getFullYear() === 2026;

            // Mock Data Integration
            let holiday = undefined;
            if (d.getDate() === 1 && d.getMonth() === 0) holiday = "New Year's Day";
            if (d.getDate() === 26 && d.getMonth() === 0) holiday = "Republic Day"; // Example

            let attendance = undefined;
            // Add some mock attendance for weekdays
            if (d.getDay() !== 0 && d.getDay() !== 6 && !holiday) {
                attendance = {
                    present: ['Alex', 'Maria', 'James', 'Priya', 'David', 'Emma'],
                    absent: Math.random() > 0.8 ? ['Chris'] : [] // Occasional absent
                };
            }

            days.push({
                date: d,
                isCurrentMonth: true,
                isToday: d.toDateString() === new Date().toDateString(),
                holiday,
                attendance
            });
        }

        return days;
    };

    const days = getDaysInMonth(currentDate);
    const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    const nextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    const prevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
                        onClick={onClose}
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
                    >
                        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-5xl h-[85vh] flex flex-col pointer-events-auto overflow-hidden border border-gray-200 dark:border-gray-700">
                            {/* Header */}
                            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-800">
                                <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-4">
                                    <div className="flex bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
                                        <button onClick={prevMonth} className="p-2 hover:bg-white dark:hover:bg-gray-700 rounded-md transition-shadow shadow-sm">
                                            <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                                        </button>
                                        <button onClick={nextMonth} className="p-2 hover:bg-white dark:hover:bg-gray-700 rounded-md transition-shadow shadow-sm">
                                            <ChevronRight className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                                        </button>
                                    </div>
                                    {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
                                </h2>
                                <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
                                    <X className="w-6 h-6 text-gray-500" />
                                </button>
                            </div>

                            {/* Calendar Grid */}
                            <div className="flex-1 flex flex-col p-6 overflow-hidden">
                                <div className="grid grid-cols-7 mb-4">
                                    {weekDays.map(day => (
                                        <div key={day} className="text-center text-sm font-semibold text-gray-500 uppercase tracking-wider">
                                            {day}
                                        </div>
                                    ))}
                                </div>
                                <div className="grid grid-cols-7 grid-rows-5 gap-4 flex-1 h-full min-h-0">
                                    {days.map((day, idx) => (
                                        <div
                                            key={idx}
                                            className={`
                                                relative p-3 rounded-xl border transition-all duration-200 flex flex-col
                                                ${day.isCurrentMonth ? 'bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700' : 'bg-gray-50/50 dark:bg-gray-900/50 border-transparent opacity-50'}
                                                ${day.holiday ? 'bg-red-50 dark:bg-red-900/10 border-red-100 dark:border-red-900/30' : ''}
                                                ${!day.isDisabled && day.isCurrentMonth ? 'hover:border-blue-200 dark:hover:border-blue-900 shadow-sm hover:shadow-md' : ''}
                                                ${day.isDisabled ? 'opacity-40 grayscale pointer-events-none' : ''}
                                            `}
                                        >
                                            <div className="flex justify-between items-start mb-2">
                                                <span className={`
                                                    text-sm font-bold w-7 h-7 flex items-center justify-center rounded-full
                                                    ${day.isToday ? 'bg-blue-600 text-white' : 'text-gray-700 dark:text-gray-300'}
                                                `}>
                                                    {day.date.getDate()}
                                                </span>
                                                {day.holiday && (
                                                    <span className="text-[10px] uppercase font-bold text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/30 px-1.5 py-0.5 rounded">
                                                        Holiday
                                                    </span>
                                                )}
                                            </div>

                                            {day.isCurrentMonth && (
                                                <div className="flex-1 overflow-y-auto space-y-1 custom-scrollbar">
                                                    {day.holiday ? (
                                                        <div className="text-sm font-medium text-red-600 dark:text-red-400 mt-2">
                                                            {day.holiday}
                                                        </div>
                                                    ) : (
                                                        day.attendance && (
                                                            <>
                                                                <div className="flex items-center gap-1">
                                                                    <div className="flex -space-x-2 overflow-hidden">
                                                                        {day.attendance.present.slice(0, 4).map((p, i) => (
                                                                            <div key={i} className="w-5 h-5 rounded-full bg-green-100 border border-white dark:border-gray-800 flex items-center justify-center text-[10px] text-green-700" title={p}>
                                                                                {p[0]}
                                                                            </div>
                                                                        ))}
                                                                        {day.attendance.present.length > 4 && (
                                                                            <div className="w-5 h-5 rounded-full bg-gray-100 border border-white flex items-center justify-center text-[8px] text-gray-600">
                                                                                +{day.attendance.present.length - 4}
                                                                            </div>
                                                                        )}
                                                                    </div>
                                                                    <span className="text-[10px] text-gray-400">Present</span>
                                                                </div>

                                                                {day.attendance.absent.length > 0 && (
                                                                    <div className="mt-1">
                                                                        {day.attendance.absent.map((abs, i) => (
                                                                            <div key={i} className="flex items-center gap-1.5 text-xs text-red-500 bg-red-50 dark:bg-red-900/20 px-1.5 py-0.5 rounded-md w-fit">
                                                                                <div className="w-1.5 h-1.5 rounded-full bg-red-500"></div>
                                                                                {abs}
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                )}
                                                            </>
                                                        )
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}

// Add simplistic custom scrollbar styles if not present globally
const styles = `
.custom-scrollbar::-webkit-scrollbar {
    width: 4px;
}
.custom-scrollbar::-webkit-scrollbar-track {
    background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
    background-color: rgba(156, 163, 175, 0.5);
    border-radius: 20px;
}
`;
if (typeof document !== 'undefined') {
    const styleSheet = document.createElement("style");
    styleSheet.innerText = styles;
    document.head.appendChild(styleSheet);
}
