import React from 'react';
import { EmployeeCard } from './EmployeeCard';
import { Search, X } from 'lucide-react';
import type { Employee, TaskStatus } from '../types/dashboard';
const mockEmployees: Employee[] = [{
  id: '1',
  name: 'Alex Chen',
  role: 'Senior Developer',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
  status: 'available',
  workloadLevel: 'medium',
  workloadPercentage: 65,
  activeTasks: 4,
  loggedHours: 6.5,
  attendancePercentage: 98
}, {
  id: '2',
  name: 'Maria Garcia',
  role: 'UI/UX Designer',
  avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
  status: 'busy',
  workloadLevel: 'high',
  workloadPercentage: 85,
  activeTasks: 6,
  loggedHours: 7.2,
  attendancePercentage: 95
}, {
  id: '3',
  name: 'Aakif Khan',
  role: 'Senior Accountant',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
  status: 'available',
  workloadLevel: 'medium',
  workloadPercentage: 45,
  activeTasks: 3,
  loggedHours: 5.0,
  attendancePercentage: 92
}, {
  id: '4',
  name: 'Priya Patel',
  role: 'Backend Developer',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
  status: 'available',
  workloadLevel: 'medium',
  workloadPercentage: 70,
  activeTasks: 5,
  loggedHours: 6.8,
  attendancePercentage: 100
}, {
  id: '5',
  name: 'Rahul Verma',
  role: 'Sales Director',
  avatar: 'https://ui-avatars.com/api/?name=Rahul+Verma&background=2563eb&color=fff',
  status: 'on-leave',
  workloadLevel: 'low',
  workloadPercentage: 0,
  activeTasks: 0,
  loggedHours: 0,
  attendancePercentage: 88
}, {
  id: '6',
  name: 'Anjali Singh',
  role: 'Recruitment Specialist',
  avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop',
  status: 'busy',
  workloadLevel: 'overload',
  workloadPercentage: 95,
  activeTasks: 8,
  loggedHours: 8.5,
  attendancePercentage: 97
}];
// Mock task assignments for filtering
const taskAssignments: Record<string, TaskStatus[]> = {
  '1': ['in-progress', 'done'],
  '2': ['in-progress'],
  '3': ['todo'],
  '4': ['blocked', 'in-progress'],
  '5': [],
  '6': ['in-progress', 'todo']
};
interface EmployeePanelProps {
  selectedStatus: TaskStatus | null;
  onClearFilter: () => void;
}
export function EmployeePanel({
  selectedStatus,
  onClearFilter
}: EmployeePanelProps) {
  const filteredEmployees = selectedStatus ? mockEmployees.filter(emp => taskAssignments[emp.id]?.includes(selectedStatus)) : [];
  const statusLabels: Record<TaskStatus, string> = {
    todo: 'To Do',
    'in-progress': 'In Progress',
    blocked: 'Blocked',
    done: 'Done'
  };
  if (!selectedStatus) {
    return null;
  }
  return <div className="bg-gray-50/50 dark:bg-gray-900/50 border-r border-gray-200 dark:border-gray-800 w-80 flex flex-col transition-colors duration-300 backdrop-blur-sm">
    <div className="p-4 bg-white/80 dark:bg-gray-800/80 border-b border-gray-200 dark:border-gray-800 backdrop-blur-md">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900 dark:text-white flex items-center">
          {statusLabels[selectedStatus]}
          <span className="ml-2 px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-700 text-xs font-medium text-gray-600 dark:text-gray-300">
            {filteredEmployees.length}
          </span>
        </h3>
        <button onClick={onClearFilter} className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
          <X className="w-5 h-5" />
        </button>
      </div>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
        <input type="text" placeholder="Search employees..." className="w-full pl-9 pr-3 py-2 bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-all shadow-sm" />
      </div>
    </div>

    <div className="flex-1 overflow-y-auto p-3 space-y-3">
      {filteredEmployees.length > 0 ? filteredEmployees.map(employee => <EmployeeCard key={employee.id} employee={employee} />) : <div className="text-center py-8 text-gray-500">
        <p className="text-sm">
          No employees assigned to{' '}
          {statusLabels[selectedStatus].toLowerCase()} tasks
        </p>
      </div>}
    </div>
  </div>;
}