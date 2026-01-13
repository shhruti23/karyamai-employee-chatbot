'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import { tasks as initialTasks, employees as initialEmployees } from '@/lib/workstreamData';
import type { WorkstreamTask, WorkstreamProject } from '@/lib/workstreamData';

interface WorkstreamContextType {
    tasks: WorkstreamTask[];
    updateTaskStatus: (taskId: string, newStatus: WorkstreamTask['status']) => void;
    addTask: (task: WorkstreamTask) => void;
    getEmployeeStats: (employeeId: string) => {
        totalTasks: number;
        completedTasks: number;
        inProgressTasks: number;
        storyPoints: number;
        completedPoints: number;
        completionRate: number;
    };
    getTeamProductivity: () => number;
    getSprintProgress: (sprintId: string) => {
        total: number;
        completed: number;
        percentage: number;
    };
}

const WorkstreamContext = createContext<WorkstreamContextType | undefined>(undefined);

export function WorkstreamStateProvider({ children }: { children: React.ReactNode }) {
    const [tasks, setTasks] = useState<WorkstreamTask[]>(initialTasks);

    const updateTaskStatus = useCallback((taskId: string, newStatus: WorkstreamTask['status']) => {
        setTasks(prev => prev.map(task =>
            task.id === taskId
                ? { ...task, status: newStatus, updatedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) }
                : task
        ));
    }, []);

    const addTask = useCallback((task: WorkstreamTask) => {
        setTasks(prev => [...prev, task]);
    }, []);

    const getEmployeeStats = useCallback((employeeId: string) => {
        const employeeTasks = tasks.filter(t => t.assignee?.id === employeeId);
        const completedTasks = employeeTasks.filter(t => t.status === 'done').length;
        const inProgressTasks = employeeTasks.filter(t => t.status === 'in-progress').length;
        const storyPoints = employeeTasks.reduce((sum, t) => sum + (t.storyPoints || 0), 0);
        const completedPoints = employeeTasks.filter(t => t.status === 'done').reduce((sum, t) => sum + (t.storyPoints || 0), 0);

        return {
            totalTasks: employeeTasks.length,
            completedTasks,
            inProgressTasks,
            storyPoints,
            completedPoints,
            completionRate: employeeTasks.length > 0 ? Math.round((completedTasks / employeeTasks.length) * 100) : 0
        };
    }, [tasks]);

    const getTeamProductivity = useCallback(() => {
        const allTasks = tasks.filter(t => t.sprintId); // Only sprint tasks
        const completedTasks = allTasks.filter(t => t.status === 'done').length;
        const inProgressTasks = allTasks.filter(t => t.status === 'in-progress').length;

        // Productivity formula: completed tasks + half of in-progress tasks, relative to total
        if (allTasks.length === 0) return 75; // Default

        const effectiveCompleted = completedTasks + (inProgressTasks * 0.5);
        const productivity = Math.round((effectiveCompleted / allTasks.length) * 100);

        // Normalize to a reasonable range (60-95)
        return Math.min(95, Math.max(60, productivity));
    }, [tasks]);

    const getSprintProgress = useCallback((sprintId: string) => {
        const sprintTasks = tasks.filter(t => t.sprintId === sprintId);
        const completed = sprintTasks.filter(t => t.status === 'done').length;

        return {
            total: sprintTasks.length,
            completed,
            percentage: sprintTasks.length > 0 ? Math.round((completed / sprintTasks.length) * 100) : 0
        };
    }, [tasks]);

    return (
        <WorkstreamContext.Provider value={{
            tasks,
            updateTaskStatus,
            addTask,
            getEmployeeStats,
            getTeamProductivity,
            getSprintProgress
        }}>
            {children}
        </WorkstreamContext.Provider>
    );
}

export function useWorkstreamState() {
    const context = useContext(WorkstreamContext);
    if (context === undefined) {
        throw new Error('useWorkstreamState must be used within a WorkstreamStateProvider');
    }
    return context;
}
