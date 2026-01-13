'use client';

import React, { useState } from 'react';
import { KPIStrip } from './KPIStrip';
import { EmployeePanel } from './EmployeePanel';
import { TaskBoard } from './TaskBoard';
import { ProductivityChart } from './ProductivityChart';
import { AttendanceChart } from './AttendanceChart';
import { ProjectDistributionChart } from './ProjectDistributionChart';
import { AIChatbot } from './AIChatbot';
import { Download, Calendar } from 'lucide-react';
import { FullCalendar } from './FullCalendar';
import type { TaskStatus } from '../types/dashboard';

export function DashboardLayout() {
  const [selectedStatus, setSelectedStatus] = useState<TaskStatus | null>(null);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  const handleStatusClick = (status: TaskStatus) => {
    setSelectedStatus(selectedStatus === status ? null : status);
  };

  const handleClearFilter = () => {
    setSelectedStatus(null);
  };

  return (
    <div className="flex-1 flex flex-col h-[calc(100vh-64px)] overflow-hidden">
      {/* KPI Section */}
      <KPIStrip onCalendarClick={() => setIsCalendarOpen(true)} />

      {/* Main Workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* Employee Panel (Collapsible/Filterable) */}
        <EmployeePanel
          selectedStatus={selectedStatus}
          onClearFilter={handleClearFilter}
        />

        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Task Board */}
          <div className="flex-1 min-h-0 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
            <TaskBoard
              onStatusClick={handleStatusClick}
              selectedStatus={selectedStatus}
            />
          </div>

          {/* Bottom Charts Section */}
          <div className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 p-6 transition-colors duration-300 shrink-0">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Analytics & Insights
              </h2>
              <div className="flex items-center space-x-3">
                <button className="flex items-center px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors text-gray-700 dark:text-gray-200">
                  <Calendar className="w-4 h-4 mr-2" />
                  Last 7 Days
                </button>
                <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors shadow-sm">
                  <Download className="w-4 h-4 mr-2" />
                  Export Report
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Scrollable Container for Graphs */}
              <div className="lg:col-span-2 overflow-x-auto pb-4 custom-scrollbar">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 min-w-[800px] lg:min-w-0">
                  <ProductivityChart />
                  <AttendanceChart />
                </div>
              </div>

              {/* Pie Chart (Fixed) */}
              <div>
                <ProjectDistributionChart />
              </div>
            </div>
          </div>
        </div>
      </div>

      <AIChatbot />

      <FullCalendar isOpen={isCalendarOpen} onClose={() => setIsCalendarOpen(false)} />
    </div>
  );
}