import React from 'react';
import { Avatar } from './ui/Avatar';
import { Clock } from 'lucide-react';
import type { Employee } from '../types/dashboard';
import { motion } from 'framer-motion';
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
  return <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    layout
    whileHover={{ scale: 1.01 }}
    onClick={onClick}
    className={`bg-white dark:bg-gray-800 rounded-xl p-4 border transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md ${isSelected ? 'border-blue-500 ring-4 ring-blue-500/10 dark:ring-blue-500/20' : 'border-gray-100 dark:border-gray-700 hover:border-blue-200 dark:hover:border-blue-900'}`}>
    <div className="flex items-start space-x-3">
      <div className="relative">
        <Avatar src={employee.avatar} alt={employee.name} size="md" status={employee.status} />
      </div>

      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-gray-900 dark:text-gray-100 truncate">
          {employee.name}
        </h4>
        <p className="text-xs text-blue-600 dark:text-blue-400 font-medium mb-0.5">{employee.role}</p>
        <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400`}>
          {statusLabels[employee.status]}
        </span>
      </div>
    </div>

    <div className="mt-4 space-y-3">
      <div>
        <div className="flex items-center justify-between text-xs mb-1.5">
          <span className="text-gray-500 dark:text-gray-400 font-medium">Workload</span>
          <span className="font-bold text-gray-900 dark:text-gray-100">
            {employee.workloadPercentage}%
          </span>
        </div>
        <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-1.5 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${employee.workloadPercentage}%` }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className={`h-full rounded-full ${workloadColors[employee.workloadLevel]}`}
          />
        </div>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-gray-50 dark:border-gray-700/50">
        <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
          <Clock className="w-3.5 h-3.5 mr-1" />
          <span>{employee.loggedHours}h</span>
        </div>
        <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 px-2 py-1 rounded-md">
          {employee.activeTasks} Tasks
        </span>
      </div>
    </div>
  </motion.div>;
}