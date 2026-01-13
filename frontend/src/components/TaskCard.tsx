import React from 'react';
import { Calendar, Clock } from 'lucide-react';
import { Avatar } from './ui/Avatar';
import { Badge } from './ui/Badge';
import type { Task } from '../types/dashboard';
import { motion } from 'framer-motion';
interface TaskCardProps {
  task: Task;
}
export function TaskCard({
  task
}: TaskCardProps) {
  const priorityVariants = {
    low: 'info' as const,
    medium: 'warning' as const,
    high: 'danger' as const
  };
  const riskVariants = {
    'on-track': 'success' as const,
    'at-risk': 'warning' as const,
    delayed: 'danger' as const
  };
  const riskLabels = {
    'on-track': 'On Track',
    'at-risk': 'At Risk',
    delayed: 'Delayed'
  };
  return <motion.div
    layoutId={task.id}
    whileHover={{ y: -2, scale: 1.01 }}
    className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-lg transition-all duration-300 cursor-move group">
    <h4 className="font-semibold text-gray-900 dark:text-gray-100 text-sm leading-tight mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
      {task.title}
    </h4>
    <p className="text-xs text-gray-500 dark:text-gray-400 mb-3 font-medium flex items-center">
      <span className="w-1.5 h-1.5 rounded-full bg-gray-300 mr-2"></span>
      {task.projectName}
    </p>

    <div className="flex items-center space-x-2 mb-3 bg-gray-50 dark:bg-gray-900/50 p-2 rounded-lg">
      <Avatar src={task.assignedEmployee.avatar} alt={task.assignedEmployee.name} size="sm" />
      <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
        {task.assignedEmployee.name}
      </span>
    </div>

    <div className="flex items-center justify-between mb-3">
      <Badge variant={priorityVariants[task.priority]} size="sm" className="rounded-full px-2.5">
        {task.priority.toUpperCase()}
      </Badge>
      <Badge variant={riskVariants[task.riskLevel]} size="sm" className="rounded-full px-2.5">
        {riskLabels[task.riskLevel]}
      </Badge>
    </div>

    <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 pt-3 border-t border-gray-100 dark:border-gray-700/50">
      <div className="flex items-center">
        <Calendar className="w-3.5 h-3.5 mr-1.5 text-gray-400" />
        <span>{task.dueDate}</span>
      </div>
      <div className="flex items-center font-medium">
        <Clock className="w-3.5 h-3.5 mr-1.5 text-gray-400" />
        <span>
          {task.loggedHours}/{task.estimatedHours}h
        </span>
      </div>
    </div>
  </motion.div>;
}