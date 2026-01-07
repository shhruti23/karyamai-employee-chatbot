import React from 'react';
import { Avatar } from './ui/Avatar';
import { Clock } from 'lucide-react';
import type { Employee } from '../types/dashboard';
interface EmployeeCardProps {
  employee: Employee;
  isSelected?: boolean;
  onClick?: () => void;
}
export function EmployeeCard({
  employee,
  isSelected,
  onClick
}: EmployeeCardProps) {
  const workloadColors = {
    low: 'bg-green-500',
    medium: 'bg-yellow-500',
    high: 'bg-orange-500',
    overload: 'bg-red-500'
  };
  const statusLabels = {
    available: 'Available',
    busy: 'Busy',
    'on-leave': 'On Leave'
  };
  return <div onClick={onClick} className={`bg-white rounded-lg p-4 border-2 transition-all duration-200 cursor-pointer hover:shadow-md ${isSelected ? 'border-blue-500 shadow-lg shadow-blue-100' : 'border-gray-100 hover:border-gray-200'}`}>
      <div className="flex items-start space-x-3">
        <Avatar src={employee.avatar} alt={employee.name} size="md" status={employee.status} />

        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-gray-900 truncate">
            {employee.name}
          </h4>
          <p className="text-sm text-gray-500">{employee.role}</p>
          <p className="text-xs text-gray-400 mt-0.5">
            {statusLabels[employee.status]}
          </p>
        </div>
      </div>

      <div className="mt-4 space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Workload</span>
          <span className="font-medium text-gray-900">
            {employee.workloadPercentage}%
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div className={`h-2 rounded-full transition-all duration-300 ${workloadColors[employee.workloadLevel]}`} style={{
          width: `${employee.workloadPercentage}%`
        }} />
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-gray-100">
          <div className="flex items-center text-sm text-gray-600">
            <Clock className="w-4 h-4 mr-1" />
            <span>{employee.loggedHours}h today</span>
          </div>
          <span className="text-sm font-medium text-blue-600">
            {employee.activeTasks} tasks
          </span>
        </div>
      </div>
    </div>;
}