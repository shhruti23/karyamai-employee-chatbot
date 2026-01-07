import React from 'react';
import { TaskCard } from './TaskCard';
import { Filter, Search } from 'lucide-react';
import type { Task, TaskStatus } from '../types/dashboard';
const mockTasks: Task[] = [{
  id: '1',
  title: 'Implement user authentication flow',
  projectName: 'Auth System v2',
  assignedEmployee: {
    id: '1',
    name: 'Alex Chen',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
  },
  priority: 'high',
  dueDate: 'Dec 28',
  status: 'in-progress',
  riskLevel: 'on-track',
  estimatedHours: 16,
  loggedHours: 8,
  aiAssigned: true
}, {
  id: '2',
  title: 'Design dashboard mockups',
  projectName: 'Karyam Dashboard',
  assignedEmployee: {
    id: '2',
    name: 'Maria Garcia',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop'
  },
  priority: 'high',
  dueDate: 'Dec 26',
  status: 'in-progress',
  riskLevel: 'at-risk',
  estimatedHours: 12,
  loggedHours: 10,
  aiAssigned: false
}, {
  id: '3',
  title: 'Write API integration tests',
  projectName: 'Testing Suite',
  assignedEmployee: {
    id: '3',
    name: 'James Wilson',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop'
  },
  priority: 'medium',
  dueDate: 'Dec 30',
  status: 'todo',
  riskLevel: 'on-track',
  estimatedHours: 8,
  loggedHours: 0,
  aiAssigned: true
}, {
  id: '4',
  title: 'Database migration script',
  projectName: 'Infrastructure',
  assignedEmployee: {
    id: '4',
    name: 'Priya Patel',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop'
  },
  priority: 'high',
  dueDate: 'Dec 25',
  status: 'blocked',
  riskLevel: 'delayed',
  estimatedHours: 6,
  loggedHours: 4,
  aiAssigned: false
}, {
  id: '5',
  title: 'Update user documentation',
  projectName: 'Documentation',
  assignedEmployee: {
    id: '6',
    name: 'Emma Thompson',
    avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop'
  },
  priority: 'low',
  dueDate: 'Jan 2',
  status: 'todo',
  riskLevel: 'on-track',
  estimatedHours: 4,
  loggedHours: 0,
  aiAssigned: false
}, {
  id: '6',
  title: 'Fix login page responsiveness',
  projectName: 'Bug Fixes',
  assignedEmployee: {
    id: '1',
    name: 'Alex Chen',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
  },
  priority: 'medium',
  dueDate: 'Dec 27',
  status: 'done',
  riskLevel: 'on-track',
  estimatedHours: 3,
  loggedHours: 3,
  aiAssigned: true
}, {
  id: '7',
  title: 'Performance optimization',
  projectName: 'Core Platform',
  assignedEmployee: {
    id: '4',
    name: 'Priya Patel',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop'
  },
  priority: 'medium',
  dueDate: 'Dec 29',
  status: 'in-progress',
  riskLevel: 'on-track',
  estimatedHours: 10,
  loggedHours: 5,
  aiAssigned: false
}, {
  id: '8',
  title: 'Security audit review',
  projectName: 'Security',
  assignedEmployee: {
    id: '3',
    name: 'James Wilson',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop'
  },
  priority: 'high',
  dueDate: 'Dec 31',
  status: 'todo',
  riskLevel: 'on-track',
  estimatedHours: 12,
  loggedHours: 0,
  aiAssigned: true
}];
const columns: {
  status: TaskStatus;
  label: string;
  color: string;
}[] = [{
  status: 'todo',
  label: 'To Do',
  color: 'bg-gray-100'
}, {
  status: 'in-progress',
  label: 'In Progress',
  color: 'bg-blue-100'
}, {
  status: 'blocked',
  label: 'Blocked',
  color: 'bg-red-100'
}, {
  status: 'done',
  label: 'Done',
  color: 'bg-green-100'
}];
interface TaskBoardProps {
  onStatusClick: (status: TaskStatus) => void;
  selectedStatus: TaskStatus | null;
}
export function TaskBoard({
  onStatusClick,
  selectedStatus
}: TaskBoardProps) {
  return <div className="flex-1 bg-gray-50 flex flex-col">
      {/* Filters */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex items-center space-x-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input type="text" placeholder="Search tasks..." className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
          </div>
          <select className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>All Projects</option>
            <option>Auth System v2</option>
            <option>Karyam Dashboard</option>
          </select>
          <select className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>All Employees</option>
            <option>Alex Chen</option>
            <option>Maria Garcia</option>
          </select>
          <button className="flex items-center px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm hover:bg-gray-100 transition-colors">
            <Filter className="w-4 h-4 mr-2" />
            More Filters
          </button>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="flex-1 overflow-x-auto p-4">
        <div className="flex space-x-4 h-full min-w-max">
          {columns.map(column => {
          const columnTasks = mockTasks.filter(task => task.status === column.status);
          const isSelected = selectedStatus === column.status;
          return <div key={column.status} className="flex-shrink-0 w-72 flex flex-col">
                <button onClick={() => onStatusClick(column.status)} className={`${column.color} rounded-lg px-4 py-3 mb-4 transition-all ${isSelected ? 'ring-2 ring-blue-500 ring-offset-2' : 'hover:opacity-80'}`}>
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-gray-900">
                      {column.label}
                    </h3>
                    <span className="bg-white px-2 py-1 rounded-full text-xs font-medium text-gray-700">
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