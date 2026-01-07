import React from 'react';
import { Calendar, Clock } from 'lucide-react';
import { Avatar } from './ui/Avatar';
import { Badge } from './ui/Badge';
import type { Task } from '../types/dashboard';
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
  return <div className="bg-white rounded-lg p-3 border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200 cursor-move">
      <h4 className="font-semibold text-gray-900 text-sm leading-tight mb-2">
        {task.title}
      </h4>
      <p className="text-xs text-gray-500 mb-2">{task.projectName}</p>

      <div className="flex items-center space-x-2 mb-2">
        <Avatar src={task.assignedEmployee.avatar} alt={task.assignedEmployee.name} size="sm" />
        <span className="text-xs text-gray-700">
          {task.assignedEmployee.name}
        </span>
      </div>

      <div className="flex items-center justify-between mb-2">
        <Badge variant={priorityVariants[task.priority]} size="sm">
          {task.priority.toUpperCase()}
        </Badge>
        <Badge variant={riskVariants[task.riskLevel]} size="sm">
          {riskLabels[task.riskLevel]}
        </Badge>
      </div>

      <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t border-gray-100">
        <div className="flex items-center">
          <Calendar className="w-3 h-3 mr-1" />
          <span>{task.dueDate}</span>
        </div>
        <div className="flex items-center">
          <Clock className="w-3 h-3 mr-1" />
          <span>
            {task.loggedHours}/{task.estimatedHours}h
          </span>
        </div>
      </div>
    </div>;
}