import React from 'react';
import { Filter, Search } from 'lucide-react';
import type { Task, TaskStatus } from '../types/dashboard';
import { useWorkstream } from '@/contexts/WorkstreamContext';
import { TaskCard } from './TaskCard';

const columns: {
  status: TaskStatus;
  label: string;
  color: string;
}[] = [{
  status: 'todo',
  label: 'To Do',
  color: 'bg-gray-100/50 dark:bg-gray-800/50'
}, {
  status: 'in-progress',
  label: 'In Progress',
  color: 'bg-blue-50/50 dark:bg-blue-900/20'
}, {
  status: 'blocked',
  label: 'Blocked',
  color: 'bg-red-50/50 dark:bg-red-900/20'
}, {
  status: 'done',
  label: 'Done',
  color: 'bg-green-50/50 dark:bg-green-900/20'
}];

interface TaskBoardProps {
  onStatusClick: (status: TaskStatus) => void;
  selectedStatus: TaskStatus | null;
}

export function TaskBoard({
  onStatusClick,
  selectedStatus
}: TaskBoardProps) {
  const { tasks } = useWorkstream(); // Use tasks from context

  return <div className="flex-1 bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-300">
    {/* Filters */}
    <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-4">
      <div className="flex items-center space-x-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input type="text" placeholder="Search tasks..." className="w-full pl-9 pr-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400" />
        </div>
        <select className="px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white">
          <option>All Projects</option>
          <option>Auth System v2</option>
          <option>Karyam Dashboard</option>
        </select>
        <select className="px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white">
          <option>All Employees</option>
          <option>Alex Chen</option>
          <option>Maria Garcia</option>
        </select>
        <button className="flex items-center px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors text-gray-700 dark:text-white">
          <Filter className="w-4 h-4 mr-2" />
          More Filters
        </button>
      </div>
    </div>

    {/* Kanban Board */}
    <div className="flex-1 overflow-x-auto p-4">
      <div className="flex space-x-4 h-full min-w-max">
        {columns.map(column => {
          const columnTasks = tasks.filter(task => task.status === column.status);
          const isSelected = selectedStatus === column.status;
          return <div key={column.status} className="flex-shrink-0 w-72 flex flex-col">
            <button onClick={() => onStatusClick(column.status)} className={`${column.color} dark:bg-opacity-20 rounded-lg px-4 py-3 mb-4 transition-all ${isSelected ? 'ring-2 ring-blue-500 ring-offset-2 dark:ring-offset-gray-900' : 'hover:opacity-80'}`}>
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                  {column.label}
                </h3>
                <span className="bg-white dark:bg-gray-800 px-2 py-1 rounded-full text-xs font-medium text-gray-700 dark:text-gray-300">
                  {columnTasks.length}
                </span>
              </div>
            </button>
            <div className="flex-1 space-y-3 overflow-y-auto">
              {columnTasks.map(task => <TaskCard key={task.id} task={task} />)}
            </div>
          </div>;
        })}
      </div>
    </div>
  </div>;
}