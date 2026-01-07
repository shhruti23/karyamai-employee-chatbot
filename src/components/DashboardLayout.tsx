import React, { useState } from 'react';
import { Header } from './Header';
import { KPIStrip } from './KPIStrip';
import { EmployeePanel } from './EmployeePanel';
import { TaskBoard } from './TaskBoard';
import { ProductivityChart } from './ProductivityChart';
import { AttendanceChart } from './AttendanceChart';
import { AIChatbot } from './AIChatbot';
import { Download, Calendar } from 'lucide-react';
import type { TaskStatus } from '../types/dashboard';
export function DashboardLayout() {
  const [selectedStatus, setSelectedStatus] = useState<TaskStatus | null>(null);
  const handleStatusClick = (status: TaskStatus) => {
    setSelectedStatus(selectedStatus === status ? null : status);
  };
  const handleClearFilter = () => {
    setSelectedStatus(null);
  };
  return <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      <KPIStrip />

      <div className="flex-1 flex overflow-hidden">
        <EmployeePanel selectedStatus={selectedStatus} onClearFilter={handleClearFilter} />

        <div className="flex-1 flex flex-col overflow-hidden">
          <TaskBoard onStatusClick={handleStatusClick} selectedStatus={selectedStatus} />

          {/* Bottom Charts Section */}
          <div className="bg-white border-t border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900">
                Analytics & Insights
              </h2>
              <div className="flex items-center space-x-3">
                <button className="flex items-center px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm hover:bg-gray-100 transition-colors">
                  <Calendar className="w-4 h-4 mr-2" />
                  Last 7 Days
                </button>
                <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">
                  <Download className="w-4 h-4 mr-2" />
                  Export Report
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <ProductivityChart />
              <AttendanceChart />
            </div>
          </div>
        </div>
      </div>

      <AIChatbot />
    </div>;
}