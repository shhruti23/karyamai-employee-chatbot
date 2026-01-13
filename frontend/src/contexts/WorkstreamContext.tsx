'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Task, TaskStatus, Employee, ProductivityDataPoint } from '../types/dashboard';

interface WorkstreamContextType {
    tasks: Task[];
    employees: Employee[];
    productivityHistory: ProductivityDataPoint[];
    addTask: (task: Task) => void;
    updateTask: (taskId: string, updates: Partial<Task>) => void;
    moveTask: (taskId: string, newStatus: TaskStatus) => void;
    deleteTask: (taskId: string) => void;
    refreshProductivity: () => void;
}

const WorkstreamContext = createContext<WorkstreamContextType | undefined>(undefined);

// --- Mock Data ---

const initialEmployees: Employee[] = [
    {
        id: '1', name: 'Alex Chen', role: 'Frontend Engineer', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
        status: 'available', workloadLevel: 'medium', workloadPercentage: 65, activeTasks: 3, loggedHours: 32, attendancePercentage: 98
    },
    {
        id: '2', name: 'Maria Garcia', role: 'Product Designer', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
        status: 'busy', workloadLevel: 'high', workloadPercentage: 85, activeTasks: 4, loggedHours: 38, attendancePercentage: 95
    },
    {
        id: '3', name: 'James Wilson', role: 'Backend Engineer', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
        status: 'on-leave', workloadLevel: 'low', workloadPercentage: 0, activeTasks: 0, loggedHours: 0, attendancePercentage: 90
    },
    {
        id: '4', name: 'Priya Patel', role: 'DevOps Engineer', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
        status: 'available', workloadLevel: 'high', workloadPercentage: 78, activeTasks: 3, loggedHours: 35, attendancePercentage: 97
    },
];

const initialTasks: Task[] = [
    {
        id: '1', title: 'Implement user authentication flow', projectName: 'Auth System v2',
        assignedEmployee: initialEmployees[0], priority: 'high', dueDate: 'Dec 28', status: 'in-progress',
        riskLevel: 'on-track', estimatedHours: 16, loggedHours: 8, aiAssigned: true
    },
    {
        id: '2', title: 'Design dashboard mockups', projectName: 'Karyam Dashboard',
        assignedEmployee: initialEmployees[1], priority: 'high', dueDate: 'Dec 26', status: 'in-progress',
        riskLevel: 'at-risk', estimatedHours: 12, loggedHours: 10, aiAssigned: false
    },
    {
        id: '3', title: 'Write API integration tests', projectName: 'Testing Suite',
        assignedEmployee: initialEmployees[2], priority: 'medium', dueDate: 'Dec 30', status: 'todo',
        riskLevel: 'on-track', estimatedHours: 8, loggedHours: 0, aiAssigned: true
    },
    {
        id: '4', title: 'Database migration script', projectName: 'Infrastructure',
        assignedEmployee: initialEmployees[3], priority: 'high', dueDate: 'Dec 25', status: 'blocked',
        riskLevel: 'delayed', estimatedHours: 6, loggedHours: 4, aiAssigned: false
    },
    {
        id: '5', title: 'Update user documentation', projectName: 'Documentation',
        assignedEmployee: { id: '6', name: 'Emma Thompson', avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop' } as any, // Quick fix for mock
        priority: 'low', dueDate: 'Jan 2', status: 'todo',
        riskLevel: 'on-track', estimatedHours: 4, loggedHours: 0, aiAssigned: false
    },
    {
        id: '6', title: 'Fix login page responsiveness', projectName: 'Bug Fixes',
        assignedEmployee: initialEmployees[0], priority: 'medium', dueDate: 'Dec 27', status: 'done',
        riskLevel: 'on-track', estimatedHours: 3, loggedHours: 3, aiAssigned: true
    },
    {
        id: '7', title: 'Performance optimization', projectName: 'Core Platform',
        assignedEmployee: initialEmployees[3], priority: 'medium', dueDate: 'Dec 29', status: 'in-progress',
        riskLevel: 'on-track', estimatedHours: 10, loggedHours: 5, aiAssigned: false
    },
    {
        id: '8', title: 'Security audit review', projectName: 'Security',
        assignedEmployee: initialEmployees[2], priority: 'high', dueDate: 'Dec 31', status: 'todo',
        riskLevel: 'on-track', estimatedHours: 12, loggedHours: 0, aiAssigned: true
    }
];

const initialProductivity: ProductivityDataPoint[] = [
    { date: 'Dec 18', productivity: 78 },
    { date: 'Dec 19', productivity: 82 },
    { date: 'Dec 20', productivity: 85 },
    { date: 'Dec 21', productivity: 81 },
    { date: 'Dec 22', productivity: 88 },
    { date: 'Dec 23', productivity: 84 },
    { date: 'Dec 24', productivity: 87 },
];

export function WorkstreamProvider({ children }: { children: React.ReactNode }) {
    const [tasks, setTasks] = useState<Task[]>(initialTasks);
    const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
    const [productivityHistory, setProductivityHistory] = useState<ProductivityDataPoint[]>(initialProductivity);

    // Effect to recalculate productivity when tasks change
    useEffect(() => {
        refreshProductivity();
    }, [tasks]);

    const addTask = (task: Task) => {
        setTasks([...tasks, task]);
    };

    const updateTask = (taskId: string, updates: Partial<Task>) => {
        setTasks(tasks.map(t => t.id === taskId ? { ...t, ...updates } : t));
    };

    const moveTask = (taskId: string, newStatus: TaskStatus) => {
        setTasks(tasks.map(t => {
            if (t.id === taskId) {
                // Logic to simulate logged hours update if moved to done
                const updates: Partial<Task> = { status: newStatus };
                if (newStatus === 'done' && t.status !== 'done') {
                    updates.loggedHours = t.estimatedHours; // Auto-fill hours for demo
                }
                return { ...t, ...updates };
            }
            return t;
        }));
    };

    const deleteTask = (taskId: string) => {
        setTasks(tasks.filter(t => t.id !== taskId));
    };

    const refreshProductivity = () => {
        // Simple heuristic: Productivity = (Completed Tasks / Total Started Tasks) * 100 + Randomness
        // This is just a mock update to the *current day* to show interactivity
        const completed = tasks.filter(t => t.status === 'done').length;
        const total = tasks.length;
        const ratio = total > 0 ? (completed / total) : 0;

        // Base score 70, plus up to 30 based on completion
        const currentScore = 70 + (ratio * 30);

        // Update the last data point
        setProductivityHistory(prev => {
            const newHistory = [...prev];
            const last = newHistory[newHistory.length - 1];
            // We just update the last point to reflect "Live" changes
            newHistory[newHistory.length - 1] = { ...last, productivity: Math.round(currentScore) };
            return newHistory;
        });
    };

    return (
        <WorkstreamContext.Provider value={{
            tasks,
            employees,
            productivityHistory,
            addTask,
            updateTask,
            moveTask,
            deleteTask,
            refreshProductivity
        }}>
            {children}
        </WorkstreamContext.Provider>
    );
}

export function useWorkstream() {
    const context = useContext(WorkstreamContext);
    if (context === undefined) {
        throw new Error('useWorkstream must be used within a WorkstreamProvider');
    }
    return context;
}
