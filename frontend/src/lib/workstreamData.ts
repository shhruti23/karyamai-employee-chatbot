// Workstream Data - Jira-like mock data

export interface WorkstreamProject {
    id: string;
    name: string;
    key: string;
    color: string;
    lead: string;
    type: 'software' | 'business';
}

export interface Epic {
    id: string;
    name: string;
    color: string;
    projectId: string;
}

export interface Sprint {
    id: string;
    name: string;
    projectId: string;
    startDate: string;
    endDate: string;
    status: 'active' | 'future' | 'completed';
    goal?: string;
}

export interface WorkstreamTask {
    id: string;
    key: string;
    title: string;
    description?: string;
    type: 'story' | 'bug' | 'task' | 'subtask';
    status: 'todo' | 'in-progress' | 'review' | 'done';
    priority: 'highest' | 'high' | 'medium' | 'low' | 'lowest';
    assignee?: {
        id: string;
        name: string;
        avatar: string;
    };
    reporter: {
        id: string;
        name: string;
        avatar: string;
    };
    projectId: string;
    epicId?: string;
    sprintId?: string;
    storyPoints?: number;
    dueDate?: string;
    createdAt: string;
    updatedAt: string;
    labels?: string[];
    comments?: number;
    attachments?: number;
}

// --- Mock Data ---

export const projects: WorkstreamProject[] = [
    { id: 'proj-1', name: 'Karyam Platform', key: 'KAR', color: '#3B82F6', lead: 'John Doe', type: 'software' },
    { id: 'proj-2', name: 'Mobile App v2', key: 'MOB', color: '#10B981', lead: 'Maria Garcia', type: 'software' },
    { id: 'proj-3', name: 'Customer Success', key: 'CS', color: '#F59E0B', lead: 'Alex Chen', type: 'business' },
];

export const epics: Epic[] = [
    { id: 'epic-1', name: 'User Authentication', color: '#8B5CF6', projectId: 'proj-1' },
    { id: 'epic-2', name: 'Dashboard Redesign', color: '#EC4899', projectId: 'proj-1' },
    { id: 'epic-3', name: 'Performance Optimization', color: '#06B6D4', projectId: 'proj-1' },
    { id: 'epic-4', name: 'Onboarding Flow', color: '#F97316', projectId: 'proj-2' },
];

export const sprints: Sprint[] = [
    { id: 'sprint-1', name: 'Sprint 12 - Q4 Final', projectId: 'proj-1', startDate: 'Jan 1', endDate: 'Jan 14', status: 'active', goal: 'Complete auth flow and launch dashboard beta' },
    { id: 'sprint-2', name: 'Sprint 13', projectId: 'proj-1', startDate: 'Jan 15', endDate: 'Jan 28', status: 'future' },
    { id: 'sprint-3', name: 'Sprint 11', projectId: 'proj-1', startDate: 'Dec 18', endDate: 'Dec 31', status: 'completed' },
];

export const employees = [
    { id: '1', name: 'Alex Chen', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', role: 'Frontend Engineer' },
    { id: '2', name: 'Maria Garcia', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', role: 'Product Designer' },
    { id: '3', name: 'James Wilson', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop', role: 'Backend Engineer' },
    { id: '4', name: 'Priya Patel', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop', role: 'DevOps Engineer' },
    { id: '5', name: 'John Doe', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop', role: 'Engineering Manager' },
];

export const tasks: WorkstreamTask[] = [
    // Active Sprint Tasks
    {
        id: 't-1', key: 'KAR-101', title: 'Implement OAuth 2.0 login flow', description: 'Set up OAuth integration with Google and GitHub providers',
        type: 'story', status: 'in-progress', priority: 'highest',
        assignee: employees[0], reporter: employees[4],
        projectId: 'proj-1', epicId: 'epic-1', sprintId: 'sprint-1',
        storyPoints: 8, dueDate: 'Jan 10', createdAt: 'Dec 15', updatedAt: 'Jan 5',
        labels: ['authentication', 'security'], comments: 5, attachments: 2
    },
    {
        id: 't-2', key: 'KAR-102', title: 'Design new dashboard header component',
        type: 'task', status: 'review', priority: 'high',
        assignee: employees[1], reporter: employees[4],
        projectId: 'proj-1', epicId: 'epic-2', sprintId: 'sprint-1',
        storyPoints: 5, dueDate: 'Jan 8', createdAt: 'Dec 20', updatedAt: 'Jan 6',
        labels: ['ui', 'design'], comments: 12
    },
    {
        id: 't-3', key: 'KAR-103', title: 'Fix memory leak in chart component',
        type: 'bug', status: 'todo', priority: 'high',
        assignee: employees[2], reporter: employees[0],
        projectId: 'proj-1', epicId: 'epic-3', sprintId: 'sprint-1',
        storyPoints: 3, dueDate: 'Jan 12', createdAt: 'Jan 2', updatedAt: 'Jan 2',
        labels: ['bug', 'performance']
    },
    {
        id: 't-4', key: 'KAR-104', title: 'Set up CI/CD pipeline for staging',
        type: 'task', status: 'done', priority: 'medium',
        assignee: employees[3], reporter: employees[4],
        projectId: 'proj-1', sprintId: 'sprint-1',
        storyPoints: 5, createdAt: 'Dec 18', updatedAt: 'Jan 3',
        labels: ['devops', 'infrastructure'], comments: 3
    },
    {
        id: 't-5', key: 'KAR-105', title: 'Write unit tests for auth module',
        type: 'subtask', status: 'in-progress', priority: 'medium',
        assignee: employees[0], reporter: employees[0],
        projectId: 'proj-1', epicId: 'epic-1', sprintId: 'sprint-1',
        storyPoints: 3, createdAt: 'Jan 4', updatedAt: 'Jan 5',
        labels: ['testing']
    },
    {
        id: 't-6', key: 'KAR-106', title: 'Update API documentation',
        type: 'task', status: 'todo', priority: 'low',
        assignee: employees[2], reporter: employees[4],
        projectId: 'proj-1', sprintId: 'sprint-1',
        storyPoints: 2, createdAt: 'Jan 5', updatedAt: 'Jan 5',
        labels: ['documentation']
    },

    // Backlog (no sprint)
    {
        id: 't-7', key: 'KAR-107', title: 'Implement real-time notifications',
        type: 'story', status: 'todo', priority: 'high',
        reporter: employees[4],
        projectId: 'proj-1', epicId: 'epic-2',
        storyPoints: 13, createdAt: 'Dec 10', updatedAt: 'Dec 10',
        labels: ['feature', 'notifications']
    },
    {
        id: 't-8', key: 'KAR-108', title: 'Add dark mode toggle to settings',
        type: 'task', status: 'todo', priority: 'medium',
        reporter: employees[1],
        projectId: 'proj-1', epicId: 'epic-2',
        storyPoints: 3, createdAt: 'Dec 12', updatedAt: 'Dec 12',
        labels: ['ui', 'settings']
    },
    {
        id: 't-9', key: 'KAR-109', title: 'Database query optimization for reports',
        type: 'task', status: 'todo', priority: 'medium',
        reporter: employees[3],
        projectId: 'proj-1', epicId: 'epic-3',
        storyPoints: 8, createdAt: 'Dec 14', updatedAt: 'Dec 14',
        labels: ['performance', 'database']
    },

    // Manager assigned tasks
    {
        id: 't-10', key: 'KAR-110', title: 'Q4 Team performance review',
        type: 'task', status: 'in-progress', priority: 'highest',
        assignee: employees[4], reporter: employees[4],
        projectId: 'proj-1',
        dueDate: 'Jan 15', createdAt: 'Dec 1', updatedAt: 'Jan 6',
        labels: ['management', 'hr'], comments: 8
    },
    {
        id: 't-11', key: 'KAR-111', title: 'Sprint planning meeting for Sprint 13',
        type: 'task', status: 'todo', priority: 'high',
        assignee: employees[4], reporter: employees[4],
        projectId: 'proj-1',
        dueDate: 'Jan 14', createdAt: 'Jan 5', updatedAt: 'Jan 5',
        labels: ['meeting', 'planning']
    },
];

// Utility functions
export function getTasksByStatus(status: WorkstreamTask['status'], sprintId?: string) {
    return tasks.filter(t => t.status === status && (sprintId ? t.sprintId === sprintId : true));
}

export function getTasksByAssignee(assigneeId: string) {
    return tasks.filter(t => t.assignee?.id === assigneeId);
}

export function getBacklogTasks() {
    return tasks.filter(t => !t.sprintId);
}

export function getSprintTasks(sprintId: string) {
    return tasks.filter(t => t.sprintId === sprintId);
}

export function getManagerTasks() {
    // Tasks assigned to manager (id: 5) or management-related
    return tasks.filter(t => t.assignee?.id === '5' || t.labels?.includes('management'));
}
