export type EmployeeStatus = 'available' | 'busy' | 'on-leave';
export type TaskStatus = 'todo' | 'in-progress' | 'blocked' | 'done';
export type TaskPriority = 'low' | 'medium' | 'high';
export type RiskLevel = 'on-track' | 'at-risk' | 'delayed';
export type AlertSeverity = 'info' | 'warning' | 'critical';
export type WorkloadLevel = 'low' | 'medium' | 'high' | 'overload';
export interface Employee {
  id: string;
  name: string;
  role: string;
  avatar: string;
  status: EmployeeStatus;
  workloadLevel: WorkloadLevel;
  workloadPercentage: number;
  activeTasks: number;
  loggedHours: number;
  attendancePercentage: number;
}
export interface Task {
  id: string;
  title: string;
  projectName: string;
  assignedEmployee: {
    id: string;
    name: string;
    avatar: string;
  };
  priority: TaskPriority;
  dueDate: string;
  status: TaskStatus;
  riskLevel: RiskLevel;
  estimatedHours: number;
  loggedHours: number;
  aiAssigned: boolean;
}
export interface KPI {
  label: string;
  value: string | number;
  icon: string;
  trend?: number;
  color: string;
}
export interface Alert {
  id: string;
  type: 'delay' | 'overload' | 'attendance' | 'risk';
  severity: AlertSeverity;
  message: string;
  timestamp: string;
  employeeId?: string;
}
export interface ProductivityDataPoint {
  date: string;
  productivity: number;
}
export interface ChatMessage {
  id: string;
  type: 'user' | 'ai';
  message: string;
  timestamp: string;
}
export interface TaskStatusFilter {
  status: TaskStatus | null;
  label: string;
}