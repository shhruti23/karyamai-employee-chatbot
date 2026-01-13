import React from 'react';
import { KPICard } from './KPICard';
import { Activity, Users, CheckCircle, AlertCircle, BarChart3, Calendar } from 'lucide-react';
interface KPIStripProps {
  onCalendarClick?: () => void;
}

export function KPIStrip({ onCalendarClick }: KPIStripProps) {
  const kpis = [{
    label: 'Team Productivity',
    value: '87%',
    icon: <Activity className="w-6 h-6 text-blue-600" />,
    trend: 5,
    color: 'from-blue-50 to-blue-100'
  }, {
    label: 'Active Employees',
    value: '24',
    icon: <Users className="w-6 h-6 text-teal-600" />,
    color: 'from-teal-50 to-teal-100'
  }, {
    label: 'Tasks Completed Today',
    value: '18',
    icon: <CheckCircle className="w-6 h-6 text-green-600" />,
    trend: 12,
    color: 'from-green-50 to-green-100'
  }, {
    label: 'Tasks Delayed',
    value: '3',
    icon: <AlertCircle className="w-6 h-6 text-red-600" />,
    trend: -2,
    color: 'from-red-50 to-red-100'
  }, {
    label: 'Team Utilization',
    value: '82%',
    icon: <BarChart3 className="w-6 h-6 text-orange-600" />,
    trend: 3,
    color: 'from-orange-50 to-orange-100'
  }, {
    label: 'Team Attendance',
    value: '96%',
    icon: <Calendar className="w-6 h-6 text-purple-600" />,
    trend: 1,
    color: 'from-purple-50 to-purple-100'
  }];
  return <div className="bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800 px-8 py-6 transition-colors duration-300">
    <div className="grid grid-cols-6 gap-6">
      {kpis.map((kpi, index) => (
        <KPICard
          key={index}
          {...kpi}
          onClick={kpi.label === 'Team Attendance' ? onCalendarClick : undefined}
        />
      ))}
    </div>
  </div>;
}