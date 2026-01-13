module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/src/components/ThemeProvider.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ThemeProvider",
    ()=>ThemeProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$themes$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next-themes/dist/index.mjs [app-ssr] (ecmascript)");
'use client';
;
;
function ThemeProvider({ children, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$themes$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ThemeProvider"], {
        ...props,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/ThemeProvider.tsx",
        lineNumber: 7,
        columnNumber: 12
    }, this);
}
}),
"[project]/src/contexts/WorkstreamContext.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "WorkstreamProvider",
    ()=>WorkstreamProvider,
    "useWorkstream",
    ()=>useWorkstream
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
'use client';
;
;
const WorkstreamContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(undefined);
// --- Mock Data ---
const initialEmployees = [
    {
        id: '1',
        name: 'Alex Chen',
        role: 'Frontend Engineer',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
        status: 'available',
        workloadLevel: 'medium',
        workloadPercentage: 65,
        activeTasks: 3,
        loggedHours: 32,
        attendancePercentage: 98
    },
    {
        id: '2',
        name: 'Maria Garcia',
        role: 'Product Designer',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
        status: 'busy',
        workloadLevel: 'high',
        workloadPercentage: 85,
        activeTasks: 4,
        loggedHours: 38,
        attendancePercentage: 95
    },
    {
        id: '3',
        name: 'James Wilson',
        role: 'Backend Engineer',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
        status: 'on-leave',
        workloadLevel: 'low',
        workloadPercentage: 0,
        activeTasks: 0,
        loggedHours: 0,
        attendancePercentage: 90
    },
    {
        id: '4',
        name: 'Priya Patel',
        role: 'DevOps Engineer',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
        status: 'available',
        workloadLevel: 'high',
        workloadPercentage: 78,
        activeTasks: 3,
        loggedHours: 35,
        attendancePercentage: 97
    }
];
const initialTasks = [
    {
        id: '1',
        title: 'Implement user authentication flow',
        projectName: 'Auth System v2',
        assignedEmployee: initialEmployees[0],
        priority: 'high',
        dueDate: 'Dec 28',
        status: 'in-progress',
        riskLevel: 'on-track',
        estimatedHours: 16,
        loggedHours: 8,
        aiAssigned: true
    },
    {
        id: '2',
        title: 'Design dashboard mockups',
        projectName: 'Karyam Dashboard',
        assignedEmployee: initialEmployees[1],
        priority: 'high',
        dueDate: 'Dec 26',
        status: 'in-progress',
        riskLevel: 'at-risk',
        estimatedHours: 12,
        loggedHours: 10,
        aiAssigned: false
    },
    {
        id: '3',
        title: 'Write API integration tests',
        projectName: 'Testing Suite',
        assignedEmployee: initialEmployees[2],
        priority: 'medium',
        dueDate: 'Dec 30',
        status: 'todo',
        riskLevel: 'on-track',
        estimatedHours: 8,
        loggedHours: 0,
        aiAssigned: true
    },
    {
        id: '4',
        title: 'Database migration script',
        projectName: 'Infrastructure',
        assignedEmployee: initialEmployees[3],
        priority: 'high',
        dueDate: 'Dec 25',
        status: 'blocked',
        riskLevel: 'delayed',
        estimatedHours: 6,
        loggedHours: 4,
        aiAssigned: false
    },
    {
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
    },
    {
        id: '6',
        title: 'Fix login page responsiveness',
        projectName: 'Bug Fixes',
        assignedEmployee: initialEmployees[0],
        priority: 'medium',
        dueDate: 'Dec 27',
        status: 'done',
        riskLevel: 'on-track',
        estimatedHours: 3,
        loggedHours: 3,
        aiAssigned: true
    },
    {
        id: '7',
        title: 'Performance optimization',
        projectName: 'Core Platform',
        assignedEmployee: initialEmployees[3],
        priority: 'medium',
        dueDate: 'Dec 29',
        status: 'in-progress',
        riskLevel: 'on-track',
        estimatedHours: 10,
        loggedHours: 5,
        aiAssigned: false
    },
    {
        id: '8',
        title: 'Security audit review',
        projectName: 'Security',
        assignedEmployee: initialEmployees[2],
        priority: 'high',
        dueDate: 'Dec 31',
        status: 'todo',
        riskLevel: 'on-track',
        estimatedHours: 12,
        loggedHours: 0,
        aiAssigned: true
    }
];
const initialProductivity = [
    {
        date: 'Dec 18',
        productivity: 78
    },
    {
        date: 'Dec 19',
        productivity: 82
    },
    {
        date: 'Dec 20',
        productivity: 85
    },
    {
        date: 'Dec 21',
        productivity: 81
    },
    {
        date: 'Dec 22',
        productivity: 88
    },
    {
        date: 'Dec 23',
        productivity: 84
    },
    {
        date: 'Dec 24',
        productivity: 87
    }
];
function WorkstreamProvider({ children }) {
    const [tasks, setTasks] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(initialTasks);
    const [employees, setEmployees] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(initialEmployees);
    const [productivityHistory, setProductivityHistory] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(initialProductivity);
    // Effect to recalculate productivity when tasks change
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        refreshProductivity();
    }, [
        tasks
    ]);
    const addTask = (task)=>{
        setTasks([
            ...tasks,
            task
        ]);
    };
    const updateTask = (taskId, updates)=>{
        setTasks(tasks.map((t)=>t.id === taskId ? {
                ...t,
                ...updates
            } : t));
    };
    const moveTask = (taskId, newStatus)=>{
        setTasks(tasks.map((t)=>{
            if (t.id === taskId) {
                // Logic to simulate logged hours update if moved to done
                const updates = {
                    status: newStatus
                };
                if (newStatus === 'done' && t.status !== 'done') {
                    updates.loggedHours = t.estimatedHours; // Auto-fill hours for demo
                }
                return {
                    ...t,
                    ...updates
                };
            }
            return t;
        }));
    };
    const deleteTask = (taskId)=>{
        setTasks(tasks.filter((t)=>t.id !== taskId));
    };
    const refreshProductivity = ()=>{
        // Simple heuristic: Productivity = (Completed Tasks / Total Started Tasks) * 100 + Randomness
        // This is just a mock update to the *current day* to show interactivity
        const completed = tasks.filter((t)=>t.status === 'done').length;
        const total = tasks.length;
        const ratio = total > 0 ? completed / total : 0;
        // Base score 70, plus up to 30 based on completion
        const currentScore = 70 + ratio * 30;
        // Update the last data point
        setProductivityHistory((prev)=>{
            const newHistory = [
                ...prev
            ];
            const last = newHistory[newHistory.length - 1];
            // We just update the last point to reflect "Live" changes
            newHistory[newHistory.length - 1] = {
                ...last,
                productivity: Math.round(currentScore)
            };
            return newHistory;
        });
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(WorkstreamContext.Provider, {
        value: {
            tasks,
            employees,
            productivityHistory,
            addTask,
            updateTask,
            moveTask,
            deleteTask,
            refreshProductivity
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/contexts/WorkstreamContext.tsx",
        lineNumber: 151,
        columnNumber: 9
    }, this);
}
function useWorkstream() {
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(WorkstreamContext);
    if (context === undefined) {
        throw new Error('useWorkstream must be used within a WorkstreamProvider');
    }
    return context;
}
}),
"[project]/src/lib/workstreamData.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Workstream Data - Jira-like mock data
__turbopack_context__.s([
    "employees",
    ()=>employees,
    "epics",
    ()=>epics,
    "getBacklogTasks",
    ()=>getBacklogTasks,
    "getManagerTasks",
    ()=>getManagerTasks,
    "getSprintTasks",
    ()=>getSprintTasks,
    "getTasksByAssignee",
    ()=>getTasksByAssignee,
    "getTasksByStatus",
    ()=>getTasksByStatus,
    "projects",
    ()=>projects,
    "sprints",
    ()=>sprints,
    "tasks",
    ()=>tasks
]);
const projects = [
    {
        id: 'proj-1',
        name: 'Karyam Platform',
        key: 'KAR',
        color: '#3B82F6',
        lead: 'John Doe',
        type: 'software'
    },
    {
        id: 'proj-2',
        name: 'Mobile App v2',
        key: 'MOB',
        color: '#10B981',
        lead: 'Maria Garcia',
        type: 'software'
    },
    {
        id: 'proj-3',
        name: 'Customer Success',
        key: 'CS',
        color: '#F59E0B',
        lead: 'Alex Chen',
        type: 'business'
    }
];
const epics = [
    {
        id: 'epic-1',
        name: 'User Authentication',
        color: '#8B5CF6',
        projectId: 'proj-1'
    },
    {
        id: 'epic-2',
        name: 'Dashboard Redesign',
        color: '#EC4899',
        projectId: 'proj-1'
    },
    {
        id: 'epic-3',
        name: 'Performance Optimization',
        color: '#06B6D4',
        projectId: 'proj-1'
    },
    {
        id: 'epic-4',
        name: 'Onboarding Flow',
        color: '#F97316',
        projectId: 'proj-2'
    }
];
const sprints = [
    {
        id: 'sprint-1',
        name: 'Sprint 12 - Q4 Final',
        projectId: 'proj-1',
        startDate: 'Jan 1',
        endDate: 'Jan 14',
        status: 'active',
        goal: 'Complete auth flow and launch dashboard beta'
    },
    {
        id: 'sprint-2',
        name: 'Sprint 13',
        projectId: 'proj-1',
        startDate: 'Jan 15',
        endDate: 'Jan 28',
        status: 'future'
    },
    {
        id: 'sprint-3',
        name: 'Sprint 11',
        projectId: 'proj-1',
        startDate: 'Dec 18',
        endDate: 'Dec 31',
        status: 'completed'
    }
];
const employees = [
    {
        id: '1',
        name: 'Alex Chen',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
        role: 'Frontend Engineer'
    },
    {
        id: '2',
        name: 'Maria Garcia',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
        role: 'Product Designer'
    },
    {
        id: '3',
        name: 'James Wilson',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
        role: 'Backend Engineer'
    },
    {
        id: '4',
        name: 'Priya Patel',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
        role: 'DevOps Engineer'
    },
    {
        id: '5',
        name: 'John Doe',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop',
        role: 'Engineering Manager'
    }
];
const tasks = [
    // Active Sprint Tasks
    {
        id: 't-1',
        key: 'KAR-101',
        title: 'Implement OAuth 2.0 login flow',
        description: 'Set up OAuth integration with Google and GitHub providers',
        type: 'story',
        status: 'in-progress',
        priority: 'highest',
        assignee: employees[0],
        reporter: employees[4],
        projectId: 'proj-1',
        epicId: 'epic-1',
        sprintId: 'sprint-1',
        storyPoints: 8,
        dueDate: 'Jan 10',
        createdAt: 'Dec 15',
        updatedAt: 'Jan 5',
        labels: [
            'authentication',
            'security'
        ],
        comments: 5,
        attachments: 2
    },
    {
        id: 't-2',
        key: 'KAR-102',
        title: 'Design new dashboard header component',
        type: 'task',
        status: 'review',
        priority: 'high',
        assignee: employees[1],
        reporter: employees[4],
        projectId: 'proj-1',
        epicId: 'epic-2',
        sprintId: 'sprint-1',
        storyPoints: 5,
        dueDate: 'Jan 8',
        createdAt: 'Dec 20',
        updatedAt: 'Jan 6',
        labels: [
            'ui',
            'design'
        ],
        comments: 12
    },
    {
        id: 't-3',
        key: 'KAR-103',
        title: 'Fix memory leak in chart component',
        type: 'bug',
        status: 'todo',
        priority: 'high',
        assignee: employees[2],
        reporter: employees[0],
        projectId: 'proj-1',
        epicId: 'epic-3',
        sprintId: 'sprint-1',
        storyPoints: 3,
        dueDate: 'Jan 12',
        createdAt: 'Jan 2',
        updatedAt: 'Jan 2',
        labels: [
            'bug',
            'performance'
        ]
    },
    {
        id: 't-4',
        key: 'KAR-104',
        title: 'Set up CI/CD pipeline for staging',
        type: 'task',
        status: 'done',
        priority: 'medium',
        assignee: employees[3],
        reporter: employees[4],
        projectId: 'proj-1',
        sprintId: 'sprint-1',
        storyPoints: 5,
        createdAt: 'Dec 18',
        updatedAt: 'Jan 3',
        labels: [
            'devops',
            'infrastructure'
        ],
        comments: 3
    },
    {
        id: 't-5',
        key: 'KAR-105',
        title: 'Write unit tests for auth module',
        type: 'subtask',
        status: 'in-progress',
        priority: 'medium',
        assignee: employees[0],
        reporter: employees[0],
        projectId: 'proj-1',
        epicId: 'epic-1',
        sprintId: 'sprint-1',
        storyPoints: 3,
        createdAt: 'Jan 4',
        updatedAt: 'Jan 5',
        labels: [
            'testing'
        ]
    },
    {
        id: 't-6',
        key: 'KAR-106',
        title: 'Update API documentation',
        type: 'task',
        status: 'todo',
        priority: 'low',
        assignee: employees[2],
        reporter: employees[4],
        projectId: 'proj-1',
        sprintId: 'sprint-1',
        storyPoints: 2,
        createdAt: 'Jan 5',
        updatedAt: 'Jan 5',
        labels: [
            'documentation'
        ]
    },
    // Backlog (no sprint)
    {
        id: 't-7',
        key: 'KAR-107',
        title: 'Implement real-time notifications',
        type: 'story',
        status: 'todo',
        priority: 'high',
        reporter: employees[4],
        projectId: 'proj-1',
        epicId: 'epic-2',
        storyPoints: 13,
        createdAt: 'Dec 10',
        updatedAt: 'Dec 10',
        labels: [
            'feature',
            'notifications'
        ]
    },
    {
        id: 't-8',
        key: 'KAR-108',
        title: 'Add dark mode toggle to settings',
        type: 'task',
        status: 'todo',
        priority: 'medium',
        reporter: employees[1],
        projectId: 'proj-1',
        epicId: 'epic-2',
        storyPoints: 3,
        createdAt: 'Dec 12',
        updatedAt: 'Dec 12',
        labels: [
            'ui',
            'settings'
        ]
    },
    {
        id: 't-9',
        key: 'KAR-109',
        title: 'Database query optimization for reports',
        type: 'task',
        status: 'todo',
        priority: 'medium',
        reporter: employees[3],
        projectId: 'proj-1',
        epicId: 'epic-3',
        storyPoints: 8,
        createdAt: 'Dec 14',
        updatedAt: 'Dec 14',
        labels: [
            'performance',
            'database'
        ]
    },
    // Manager assigned tasks
    {
        id: 't-10',
        key: 'KAR-110',
        title: 'Q4 Team performance review',
        type: 'task',
        status: 'in-progress',
        priority: 'highest',
        assignee: employees[4],
        reporter: employees[4],
        projectId: 'proj-1',
        dueDate: 'Jan 15',
        createdAt: 'Dec 1',
        updatedAt: 'Jan 6',
        labels: [
            'management',
            'hr'
        ],
        comments: 8
    },
    {
        id: 't-11',
        key: 'KAR-111',
        title: 'Sprint planning meeting for Sprint 13',
        type: 'task',
        status: 'todo',
        priority: 'high',
        assignee: employees[4],
        reporter: employees[4],
        projectId: 'proj-1',
        dueDate: 'Jan 14',
        createdAt: 'Jan 5',
        updatedAt: 'Jan 5',
        labels: [
            'meeting',
            'planning'
        ]
    }
];
function getTasksByStatus(status, sprintId) {
    return tasks.filter((t)=>t.status === status && (sprintId ? t.sprintId === sprintId : true));
}
function getTasksByAssignee(assigneeId) {
    return tasks.filter((t)=>t.assignee?.id === assigneeId);
}
function getBacklogTasks() {
    return tasks.filter((t)=>!t.sprintId);
}
function getSprintTasks(sprintId) {
    return tasks.filter((t)=>t.sprintId === sprintId);
}
function getManagerTasks() {
    // Tasks assigned to manager (id: 5) or management-related
    return tasks.filter((t)=>t.assignee?.id === '5' || t.labels?.includes('management'));
}
}),
"[project]/src/contexts/WorkstreamStateContext.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "WorkstreamStateProvider",
    ()=>WorkstreamStateProvider,
    "useWorkstreamState",
    ()=>useWorkstreamState
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$workstreamData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/workstreamData.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
const WorkstreamContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function WorkstreamStateProvider({ children }) {
    const [tasks, setTasks] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$workstreamData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["tasks"]);
    const updateTaskStatus = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((taskId, newStatus)=>{
        setTasks((prev)=>prev.map((task)=>task.id === taskId ? {
                    ...task,
                    status: newStatus,
                    updatedAt: new Date().toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric'
                    })
                } : task));
    }, []);
    const addTask = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((task)=>{
        setTasks((prev)=>[
                ...prev,
                task
            ]);
    }, []);
    const getEmployeeStats = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((employeeId)=>{
        const employeeTasks = tasks.filter((t)=>t.assignee?.id === employeeId);
        const completedTasks = employeeTasks.filter((t)=>t.status === 'done').length;
        const inProgressTasks = employeeTasks.filter((t)=>t.status === 'in-progress').length;
        const storyPoints = employeeTasks.reduce((sum, t)=>sum + (t.storyPoints || 0), 0);
        const completedPoints = employeeTasks.filter((t)=>t.status === 'done').reduce((sum, t)=>sum + (t.storyPoints || 0), 0);
        return {
            totalTasks: employeeTasks.length,
            completedTasks,
            inProgressTasks,
            storyPoints,
            completedPoints,
            completionRate: employeeTasks.length > 0 ? Math.round(completedTasks / employeeTasks.length * 100) : 0
        };
    }, [
        tasks
    ]);
    const getTeamProductivity = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        const allTasks = tasks.filter((t)=>t.sprintId); // Only sprint tasks
        const completedTasks = allTasks.filter((t)=>t.status === 'done').length;
        const inProgressTasks = allTasks.filter((t)=>t.status === 'in-progress').length;
        // Productivity formula: completed tasks + half of in-progress tasks, relative to total
        if (allTasks.length === 0) return 75; // Default
        const effectiveCompleted = completedTasks + inProgressTasks * 0.5;
        const productivity = Math.round(effectiveCompleted / allTasks.length * 100);
        // Normalize to a reasonable range (60-95)
        return Math.min(95, Math.max(60, productivity));
    }, [
        tasks
    ]);
    const getSprintProgress = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((sprintId)=>{
        const sprintTasks = tasks.filter((t)=>t.sprintId === sprintId);
        const completed = sprintTasks.filter((t)=>t.status === 'done').length;
        return {
            total: sprintTasks.length,
            completed,
            percentage: sprintTasks.length > 0 ? Math.round(completed / sprintTasks.length * 100) : 0
        };
    }, [
        tasks
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(WorkstreamContext.Provider, {
        value: {
            tasks,
            updateTaskStatus,
            addTask,
            getEmployeeStats,
            getTeamProductivity,
            getSprintProgress
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/contexts/WorkstreamStateContext.tsx",
        lineNumber: 88,
        columnNumber: 9
    }, this);
}
function useWorkstreamState() {
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(WorkstreamContext);
    if (context === undefined) {
        throw new Error('useWorkstreamState must be used within a WorkstreamStateProvider');
    }
    return context;
}
}),
"[project]/src/contexts/AuthContext.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ACCOUNTS_USERS",
    ()=>ACCOUNTS_USERS,
    "AuthProvider",
    ()=>AuthProvider,
    "getAccountsTeam",
    ()=>getAccountsTeam,
    "useAuth",
    ()=>useAuth
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
'use client';
;
;
const AuthContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(undefined);
const ACCOUNTS_USERS = [
    {
        id: 'am1',
        name: 'Sarah Connor',
        email: 'sarah.connor@karyam.ai',
        role: 'manager',
        department: 'Accounts',
        position: 'Accounts Manager',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
        password: 'AM1'
    },
    {
        id: 'ae1',
        name: 'Alex Chen',
        email: 'alex.chen@karyam.ai',
        role: 'employee',
        department: 'Accounts',
        position: 'Senior Accountant',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
        password: 'AE1'
    },
    {
        id: 'ae2',
        name: 'Maria Garcia',
        email: 'maria.garcia@karyam.ai',
        role: 'employee',
        department: 'Accounts',
        position: 'Financial Analyst',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
        password: 'AE2'
    },
    {
        id: 'ae3',
        name: 'James Wilson',
        email: 'james.wilson@karyam.ai',
        role: 'employee',
        department: 'Accounts',
        position: 'Accounts Clerk',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
        password: 'AE3'
    },
    // HR Team
    {
        id: 'hrm1',
        name: 'Emily Blunt',
        email: 'emily.blunt@karyam.ai',
        role: 'manager',
        department: 'HR',
        position: 'HR Director',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop',
        password: 'HRM1'
    },
    {
        id: 'hre1',
        name: 'John Krasinski',
        email: 'john.krasinski@karyam.ai',
        role: 'employee',
        department: 'HR',
        position: 'Recruitment Specialist',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
        password: 'HRE1'
    },
    {
        id: 'hre2',
        name: 'Jenna Fischer',
        email: 'jenna.fischer@karyam.ai',
        role: 'employee',
        department: 'HR',
        position: 'HR Generalist',
        avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop',
        password: 'HRE2'
    }
];
// Legacy mock users for demo (kept for backward compatibility)
const MOCK_USERS = {
    manager: ACCOUNTS_USERS[0],
    employee: ACCOUNTS_USERS[1],
    admin: {
        id: 'a1',
        name: 'Admin User',
        email: 'admin@karyam.ai',
        role: 'admin',
        department: 'IT',
        avatar: 'https://ui-avatars.com/api/?name=Admin+User&background=000&color=fff'
    }
};
function AuthProvider({ children }) {
    const [user, setUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        // Check for stored user on mount
        const storedUserId = localStorage.getItem('karyam_accounts_user');
        if (storedUserId) {
            const foundUser = ACCOUNTS_USERS.find((u)=>u.id === storedUserId);
            if (foundUser) {
                const { password, ...userWithoutPassword } = foundUser;
                setUser(userWithoutPassword);
            }
        }
        setIsLoading(false);
    }, []);
    const login = (role)=>{
        setIsLoading(true);
        setTimeout(()=>{
            const newUser = MOCK_USERS[role];
            setUser(newUser);
            localStorage.setItem('karyam_accounts_user', newUser.id);
            setIsLoading(false);
        }, 500);
    };
    const loginWithPassword = (password)=>{
        const upperPassword = password.toUpperCase().trim();
        const foundUser = ACCOUNTS_USERS.find((u)=>u.password === upperPassword);
        if (foundUser) {
            const { password: _, ...userWithoutPassword } = foundUser;
            setUser(userWithoutPassword);
            localStorage.setItem('karyam_accounts_user', foundUser.id);
            return {
                success: true
            };
        }
        return {
            success: false,
            error: 'Invalid password. Please try again.'
        };
    };
    const logout = ()=>{
        setUser(null);
        localStorage.removeItem('karyam_accounts_user');
        localStorage.removeItem('karyam_demo_role');
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(AuthContext.Provider, {
        value: {
            user,
            isAuthenticated: !!user,
            isLoading,
            login,
            loginWithPassword,
            logout
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/contexts/AuthContext.tsx",
        lineNumber: 170,
        columnNumber: 9
    }, this);
}
function useAuth() {
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
const getAccountsTeam = ()=>ACCOUNTS_USERS.map(({ password, ...user })=>user);
}),
"[project]/src/contexts/FinanceContext.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FinanceProvider",
    ()=>FinanceProvider,
    "useFinance",
    ()=>useFinance
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
'use client';
;
;
// ============== MOCK DATA ==============
const INITIAL_GL_ACCOUNTS = [
    {
        id: 'gl1',
        code: '1000',
        name: 'Cash',
        type: 'Asset',
        balance: 250000,
        currency: 'USD',
        status: 'Active'
    },
    {
        id: 'gl2',
        code: '1100',
        name: 'Accounts Receivable',
        type: 'Asset',
        balance: 85000,
        currency: 'USD',
        status: 'Active'
    },
    {
        id: 'gl3',
        code: '1200',
        name: 'Inventory',
        type: 'Asset',
        balance: 120000,
        currency: 'USD',
        status: 'Active'
    },
    {
        id: 'gl4',
        code: '1500',
        name: 'Fixed Assets',
        type: 'Asset',
        balance: 500000,
        currency: 'USD',
        status: 'Active'
    },
    {
        id: 'gl5',
        code: '2000',
        name: 'Accounts Payable',
        type: 'Liability',
        balance: 45000,
        currency: 'USD',
        status: 'Active'
    },
    {
        id: 'gl6',
        code: '2100',
        name: 'Accrued Expenses',
        type: 'Liability',
        balance: 12000,
        currency: 'USD',
        status: 'Active'
    },
    {
        id: 'gl7',
        code: '2500',
        name: 'Long-term Debt',
        type: 'Liability',
        balance: 200000,
        currency: 'USD',
        status: 'Active'
    },
    {
        id: 'gl8',
        code: '3000',
        name: 'Common Stock',
        type: 'Equity',
        balance: 100000,
        currency: 'USD',
        status: 'Active'
    },
    {
        id: 'gl9',
        code: '3100',
        name: 'Retained Earnings',
        type: 'Equity',
        balance: 450000,
        currency: 'USD',
        status: 'Active'
    },
    {
        id: 'gl10',
        code: '4000',
        name: 'Sales Revenue',
        type: 'Revenue',
        balance: 890000,
        currency: 'USD',
        status: 'Active'
    },
    {
        id: 'gl11',
        code: '4100',
        name: 'Service Revenue',
        type: 'Revenue',
        balance: 210000,
        currency: 'USD',
        status: 'Active'
    },
    {
        id: 'gl12',
        code: '5000',
        name: 'Cost of Goods Sold',
        type: 'Expense',
        balance: 320000,
        currency: 'USD',
        status: 'Active'
    },
    {
        id: 'gl13',
        code: '5100',
        name: 'Salaries & Wages',
        type: 'Expense',
        balance: 180000,
        currency: 'USD',
        status: 'Active'
    },
    {
        id: 'gl14',
        code: '5200',
        name: 'Rent Expense',
        type: 'Expense',
        balance: 48000,
        currency: 'USD',
        status: 'Active'
    },
    {
        id: 'gl15',
        code: '5300',
        name: 'Utilities',
        type: 'Expense',
        balance: 12000,
        currency: 'USD',
        status: 'Active'
    }
];
const INITIAL_JOURNAL_ENTRIES = [
    {
        id: 'je1',
        date: '2026-01-10',
        description: 'Monthly rent payment',
        debitAccount: '5200',
        creditAccount: '1000',
        amount: 4000,
        reference: 'JE-2026-001',
        status: 'Posted',
        createdBy: 'Sarah Connor'
    },
    {
        id: 'je2',
        date: '2026-01-09',
        description: 'Customer payment received',
        debitAccount: '1000',
        creditAccount: '1100',
        amount: 15000,
        reference: 'JE-2026-002',
        status: 'Posted',
        createdBy: 'Sarah Connor'
    },
    {
        id: 'je3',
        date: '2026-01-08',
        description: 'Inventory purchase',
        debitAccount: '1200',
        creditAccount: '2000',
        amount: 25000,
        reference: 'JE-2026-003',
        status: 'Posted',
        createdBy: 'John Doe'
    },
    {
        id: 'je4',
        date: '2026-01-07',
        description: 'Payroll accrual',
        debitAccount: '5100',
        creditAccount: '2100',
        amount: 45000,
        reference: 'JE-2026-004',
        status: 'Draft',
        createdBy: 'Sarah Connor'
    }
];
const INITIAL_VENDORS = [
    {
        id: 'v1',
        code: 'VND-001',
        name: 'TechSupply Corp',
        email: 'billing@techsupply.com',
        phone: '+1-555-0101',
        address: '123 Tech Blvd, San Francisco, CA',
        paymentTerms: 'Net 30',
        balance: 12500,
        status: 'Active'
    },
    {
        id: 'v2',
        code: 'VND-002',
        name: 'Office Essentials Inc',
        email: 'accounts@officeessentials.com',
        phone: '+1-555-0102',
        address: '456 Commerce St, New York, NY',
        paymentTerms: 'Net 45',
        balance: 8750,
        status: 'Active'
    },
    {
        id: 'v3',
        code: 'VND-003',
        name: 'Cloud Services LLC',
        email: 'finance@cloudservices.io',
        phone: '+1-555-0103',
        address: '789 Data Center Rd, Seattle, WA',
        paymentTerms: 'Net 15',
        balance: 5200,
        status: 'Active'
    },
    {
        id: 'v4',
        code: 'VND-004',
        name: 'Marketing Pro Agency',
        email: 'invoices@marketingpro.com',
        phone: '+1-555-0104',
        address: '321 Ad Ave, Los Angeles, CA',
        paymentTerms: 'Net 30',
        balance: 18500,
        status: 'Active'
    },
    {
        id: 'v5',
        code: 'VND-005',
        name: 'Industrial Equipment Co',
        email: 'ar@industrialequip.com',
        phone: '+1-555-0105',
        address: '567 Factory Ln, Detroit, MI',
        paymentTerms: 'Net 60',
        balance: 0,
        status: 'Inactive'
    }
];
const INITIAL_CUSTOMERS = [
    {
        id: 'c1',
        code: 'CUS-001',
        name: 'Acme Corporation',
        email: 'ap@acme.com',
        phone: '+1-555-1001',
        address: '100 Innovation Dr, Austin, TX',
        creditLimit: 100000,
        balance: 35000,
        status: 'Active'
    },
    {
        id: 'c2',
        code: 'CUS-002',
        name: 'Global Enterprises',
        email: 'payments@globalent.com',
        phone: '+1-555-1002',
        address: '200 World Trade Center, New York, NY',
        creditLimit: 250000,
        balance: 28000,
        status: 'Active'
    },
    {
        id: 'c3',
        code: 'CUS-003',
        name: 'StartUp Dynamics',
        email: 'finance@startupdyn.io',
        phone: '+1-555-1003',
        address: '50 Venture Way, San Jose, CA',
        creditLimit: 50000,
        balance: 12000,
        status: 'Active'
    },
    {
        id: 'c4',
        code: 'CUS-004',
        name: 'Retail Giants Inc',
        email: 'accounts@retailgiants.com',
        phone: '+1-555-1004',
        address: '800 Shopping Plaza, Chicago, IL',
        creditLimit: 500000,
        balance: 10000,
        status: 'Active'
    }
];
const INITIAL_INVOICES = [
    {
        id: 'inv1',
        invoiceNumber: 'INV-2026-001',
        type: 'Payable',
        vendorOrCustomerId: 'v1',
        vendorOrCustomerName: 'TechSupply Corp',
        date: '2026-01-05',
        dueDate: '2026-02-04',
        amount: 12500,
        paidAmount: 0,
        status: 'Pending',
        items: [
            {
                description: 'Server Hardware',
                quantity: 5,
                unitPrice: 2500,
                total: 12500
            }
        ]
    },
    {
        id: 'inv2',
        invoiceNumber: 'INV-2026-002',
        type: 'Payable',
        vendorOrCustomerId: 'v2',
        vendorOrCustomerName: 'Office Essentials Inc',
        date: '2025-12-15',
        dueDate: '2026-01-29',
        amount: 3750,
        paidAmount: 3750,
        status: 'Paid',
        items: [
            {
                description: 'Office Supplies',
                quantity: 1,
                unitPrice: 3750,
                total: 3750
            }
        ]
    },
    {
        id: 'inv3',
        invoiceNumber: 'AR-2026-001',
        type: 'Receivable',
        vendorOrCustomerId: 'c1',
        vendorOrCustomerName: 'Acme Corporation',
        date: '2026-01-02',
        dueDate: '2026-02-01',
        amount: 35000,
        paidAmount: 0,
        status: 'Pending',
        items: [
            {
                description: 'Software License',
                quantity: 10,
                unitPrice: 3500,
                total: 35000
            }
        ]
    },
    {
        id: 'inv4',
        invoiceNumber: 'AR-2026-002',
        type: 'Receivable',
        vendorOrCustomerId: 'c2',
        vendorOrCustomerName: 'Global Enterprises',
        date: '2025-12-01',
        dueDate: '2025-12-31',
        amount: 28000,
        paidAmount: 0,
        status: 'Overdue',
        items: [
            {
                description: 'Consulting Services',
                quantity: 40,
                unitPrice: 700,
                total: 28000
            }
        ]
    }
];
const INITIAL_PAYMENTS = [
    {
        id: 'pay1',
        date: '2026-01-08',
        vendorId: 'v2',
        vendorName: 'Office Essentials Inc',
        invoiceId: 'inv2',
        invoiceNumber: 'INV-2026-002',
        amount: 3750,
        method: 'ACH',
        reference: 'PAY-2026-001',
        status: 'Completed'
    },
    {
        id: 'pay2',
        date: '2026-01-10',
        vendorId: 'v3',
        vendorName: 'Cloud Services LLC',
        invoiceId: '',
        invoiceNumber: '',
        amount: 5200,
        method: 'Wire',
        reference: 'PAY-2026-002',
        status: 'Pending'
    }
];
const INITIAL_BUDGETS = [
    {
        id: 'bud1',
        name: 'Q1 2026 Operations',
        fiscalYear: '2026',
        department: 'Operations',
        totalBudget: 500000,
        allocated: 450000,
        spent: 125000,
        status: 'Active',
        lineItems: [
            {
                id: 'bl1',
                category: 'Salaries',
                budgeted: 200000,
                actual: 50000
            },
            {
                id: 'bl2',
                category: 'Equipment',
                budgeted: 100000,
                actual: 35000
            },
            {
                id: 'bl3',
                category: 'Software',
                budgeted: 75000,
                actual: 25000
            },
            {
                id: 'bl4',
                category: 'Travel',
                budgeted: 50000,
                actual: 10000
            },
            {
                id: 'bl5',
                category: 'Training',
                budgeted: 25000,
                actual: 5000
            }
        ]
    },
    {
        id: 'bud2',
        name: 'Marketing FY2026',
        fiscalYear: '2026',
        department: 'Marketing',
        totalBudget: 350000,
        allocated: 350000,
        spent: 85000,
        status: 'Active',
        lineItems: [
            {
                id: 'bl6',
                category: 'Digital Ads',
                budgeted: 150000,
                actual: 40000
            },
            {
                id: 'bl7',
                category: 'Events',
                budgeted: 100000,
                actual: 25000
            },
            {
                id: 'bl8',
                category: 'Content',
                budgeted: 50000,
                actual: 15000
            },
            {
                id: 'bl9',
                category: 'Tools',
                budgeted: 50000,
                actual: 5000
            }
        ]
    }
];
const INITIAL_EXPENSES = [
    {
        id: 'exp1',
        employeeId: 'ae1',
        employeeName: 'Alex Chen',
        date: '2026-01-09',
        category: 'Travel',
        description: 'Client meeting - flight tickets',
        amount: 450,
        status: 'Submitted'
    },
    {
        id: 'exp2',
        employeeId: 'ae1',
        employeeName: 'Alex Chen',
        date: '2026-01-08',
        category: 'Meals',
        description: 'Team lunch',
        amount: 85,
        status: 'Approved',
        approvedBy: 'Sarah Connor',
        approvalDate: '2026-01-09'
    },
    {
        id: 'exp3',
        employeeId: 'ae2',
        employeeName: 'Maria Garcia',
        date: '2026-01-07',
        category: 'Software',
        description: 'Annual subscription - Design tool',
        amount: 299,
        status: 'Submitted'
    },
    {
        id: 'exp4',
        employeeId: 'ae1',
        employeeName: 'Alex Chen',
        date: '2026-01-05',
        category: 'Office Supplies',
        description: 'Keyboard and mouse',
        amount: 120,
        status: 'Reimbursed',
        approvedBy: 'Sarah Connor',
        approvalDate: '2026-01-06'
    },
    {
        id: 'exp5',
        employeeId: 'ae3',
        employeeName: 'James Wilson',
        date: '2026-01-04',
        category: 'Travel',
        description: 'Conference registration',
        amount: 500,
        status: 'Rejected',
        approvedBy: 'Sarah Connor',
        notes: 'Exceeds conference budget'
    }
];
const INITIAL_PAYROLL = [
    {
        id: 'pr1',
        employeeId: 'ae1',
        employeeName: 'Alex Chen',
        period: 'December 2025',
        basicSalary: 8000,
        allowances: 500,
        deductions: 200,
        taxWithheld: 1500,
        netPay: 6800,
        status: 'Paid',
        paymentDate: '2025-12-28'
    },
    {
        id: 'pr2',
        employeeId: 'ae2',
        employeeName: 'Maria Garcia',
        period: 'December 2025',
        basicSalary: 7500,
        allowances: 400,
        deductions: 150,
        taxWithheld: 1400,
        netPay: 6350,
        status: 'Paid',
        paymentDate: '2025-12-28'
    },
    {
        id: 'pr3',
        employeeId: 'ae3',
        employeeName: 'James Wilson',
        period: 'December 2025',
        basicSalary: 6000,
        allowances: 300,
        deductions: 100,
        taxWithheld: 1100,
        netPay: 5100,
        status: 'Paid',
        paymentDate: '2025-12-28'
    },
    {
        id: 'pr4',
        employeeId: 'ae1',
        employeeName: 'Alex Chen',
        period: 'January 2026',
        basicSalary: 8000,
        allowances: 500,
        deductions: 200,
        taxWithheld: 1500,
        netPay: 6800,
        status: 'Pending'
    }
];
const INITIAL_TAXES = [
    {
        id: 'tax1',
        type: 'VAT',
        period: 'Q4 2025',
        amount: 45000,
        dueDate: '2026-01-20',
        status: 'Upcoming'
    },
    {
        id: 'tax2',
        type: 'Corporate',
        period: 'FY 2025',
        amount: 125000,
        dueDate: '2026-03-31',
        status: 'Upcoming'
    },
    {
        id: 'tax3',
        type: 'Payroll',
        period: 'December 2025',
        amount: 12000,
        dueDate: '2026-01-15',
        status: 'Paid',
        paymentReference: 'TAX-PAY-2025-12'
    }
];
const FinanceContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function FinanceProvider({ children }) {
    const [glAccounts, setGLAccounts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(INITIAL_GL_ACCOUNTS);
    const [journalEntries, setJournalEntries] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(INITIAL_JOURNAL_ENTRIES);
    const [vendors, setVendors] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(INITIAL_VENDORS);
    const [customers, setCustomers] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(INITIAL_CUSTOMERS);
    const [invoices, setInvoices] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(INITIAL_INVOICES);
    const [payments, setPayments] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(INITIAL_PAYMENTS);
    const [budgets, setBudgets] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(INITIAL_BUDGETS);
    const [expenses, setExpenses] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(INITIAL_EXPENSES);
    const [payrollRecords, setPayrollRecords] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(INITIAL_PAYROLL);
    const [taxRecords, setTaxRecords] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(INITIAL_TAXES);
    const generateId = ()=>Math.random().toString(36).substr(2, 9);
    // GL Accounts
    const addGLAccount = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((account)=>{
        setGLAccounts((prev)=>[
                ...prev,
                {
                    ...account,
                    id: generateId()
                }
            ]);
    }, []);
    const updateGLAccount = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((id, account)=>{
        setGLAccounts((prev)=>prev.map((a)=>a.id === id ? {
                    ...a,
                    ...account
                } : a));
    }, []);
    const deleteGLAccount = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((id)=>{
        setGLAccounts((prev)=>prev.filter((a)=>a.id !== id));
    }, []);
    // Journal Entries
    const addJournalEntry = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((entry)=>{
        setJournalEntries((prev)=>[
                ...prev,
                {
                    ...entry,
                    id: generateId()
                }
            ]);
    }, []);
    const updateJournalEntry = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((id, entry)=>{
        setJournalEntries((prev)=>prev.map((e)=>e.id === id ? {
                    ...e,
                    ...entry
                } : e));
    }, []);
    const deleteJournalEntry = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((id)=>{
        setJournalEntries((prev)=>prev.filter((e)=>e.id !== id));
    }, []);
    // Vendors
    const addVendor = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((vendor)=>{
        setVendors((prev)=>[
                ...prev,
                {
                    ...vendor,
                    id: generateId()
                }
            ]);
    }, []);
    const updateVendor = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((id, vendor)=>{
        setVendors((prev)=>prev.map((v)=>v.id === id ? {
                    ...v,
                    ...vendor
                } : v));
    }, []);
    const deleteVendor = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((id)=>{
        setVendors((prev)=>prev.filter((v)=>v.id !== id));
    }, []);
    // Customers
    const addCustomer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((customer)=>{
        setCustomers((prev)=>[
                ...prev,
                {
                    ...customer,
                    id: generateId()
                }
            ]);
    }, []);
    const updateCustomer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((id, customer)=>{
        setCustomers((prev)=>prev.map((c)=>c.id === id ? {
                    ...c,
                    ...customer
                } : c));
    }, []);
    const deleteCustomer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((id)=>{
        setCustomers((prev)=>prev.filter((c)=>c.id !== id));
    }, []);
    // Invoices
    const addInvoice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((invoice)=>{
        setInvoices((prev)=>[
                ...prev,
                {
                    ...invoice,
                    id: generateId()
                }
            ]);
    }, []);
    const updateInvoice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((id, invoice)=>{
        setInvoices((prev)=>prev.map((i)=>i.id === id ? {
                    ...i,
                    ...invoice
                } : i));
    }, []);
    const deleteInvoice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((id)=>{
        setInvoices((prev)=>prev.filter((i)=>i.id !== id));
    }, []);
    // Payments
    const addPayment = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((payment)=>{
        setPayments((prev)=>[
                ...prev,
                {
                    ...payment,
                    id: generateId()
                }
            ]);
    }, []);
    const updatePayment = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((id, payment)=>{
        setPayments((prev)=>prev.map((p)=>p.id === id ? {
                    ...p,
                    ...payment
                } : p));
    }, []);
    // Budgets
    const addBudget = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((budget)=>{
        setBudgets((prev)=>[
                ...prev,
                {
                    ...budget,
                    id: generateId()
                }
            ]);
    }, []);
    const updateBudget = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((id, budget)=>{
        setBudgets((prev)=>prev.map((b)=>b.id === id ? {
                    ...b,
                    ...budget
                } : b));
    }, []);
    const deleteBudget = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((id)=>{
        setBudgets((prev)=>prev.filter((b)=>b.id !== id));
    }, []);
    // Expenses
    const addExpense = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((expense)=>{
        setExpenses((prev)=>[
                ...prev,
                {
                    ...expense,
                    id: generateId()
                }
            ]);
    }, []);
    const updateExpense = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((id, expense)=>{
        setExpenses((prev)=>prev.map((e)=>e.id === id ? {
                    ...e,
                    ...expense
                } : e));
    }, []);
    const deleteExpense = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((id)=>{
        setExpenses((prev)=>prev.filter((e)=>e.id !== id));
    }, []);
    // Payroll
    const addPayrollRecord = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((record)=>{
        setPayrollRecords((prev)=>[
                ...prev,
                {
                    ...record,
                    id: generateId()
                }
            ]);
    }, []);
    const updatePayrollRecord = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((id, record)=>{
        setPayrollRecords((prev)=>prev.map((r)=>r.id === id ? {
                    ...r,
                    ...record
                } : r));
    }, []);
    const deletePayrollRecord = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((id)=>{
        setPayrollRecords((prev)=>prev.filter((r)=>r.id !== id));
    }, []);
    // Taxes
    const addTaxRecord = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((record)=>{
        setTaxRecords((prev)=>[
                ...prev,
                {
                    ...record,
                    id: generateId()
                }
            ]);
    }, []);
    const updateTaxRecord = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((id, record)=>{
        setTaxRecords((prev)=>prev.map((t)=>t.id === id ? {
                    ...t,
                    ...record
                } : t));
    }, []);
    const deleteTaxRecord = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((id)=>{
        setTaxRecords((prev)=>prev.filter((t)=>t.id !== id));
    }, []);
    // Dashboard Stats
    const getDashboardStats = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        const revenueAccounts = glAccounts.filter((a)=>a.type === 'Revenue');
        const expenseAccounts = glAccounts.filter((a)=>a.type === 'Expense');
        const totalRevenue = revenueAccounts.reduce((sum, a)=>sum + a.balance, 0);
        const totalExpenses = expenseAccounts.reduce((sum, a)=>sum + a.balance, 0);
        const arAccount = glAccounts.find((a)=>a.code === '1100');
        const apAccount = glAccounts.find((a)=>a.code === '2000');
        const cashAccount = glAccounts.find((a)=>a.code === '1000');
        return {
            totalRevenue,
            totalExpenses,
            netIncome: totalRevenue - totalExpenses,
            accountsReceivable: arAccount?.balance || 0,
            accountsPayable: apAccount?.balance || 0,
            cashBalance: cashAccount?.balance || 0
        };
    }, [
        glAccounts
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(FinanceContext.Provider, {
        value: {
            glAccounts,
            addGLAccount,
            updateGLAccount,
            deleteGLAccount,
            journalEntries,
            addJournalEntry,
            updateJournalEntry,
            deleteJournalEntry,
            vendors,
            addVendor,
            updateVendor,
            deleteVendor,
            customers,
            addCustomer,
            updateCustomer,
            deleteCustomer,
            invoices,
            addInvoice,
            updateInvoice,
            deleteInvoice,
            payments,
            addPayment,
            updatePayment,
            budgets,
            addBudget,
            updateBudget,
            deleteBudget,
            expenses,
            addExpense,
            updateExpense,
            deleteExpense,
            payrollRecords,
            addPayrollRecord,
            updatePayrollRecord,
            deletePayrollRecord,
            taxRecords,
            addTaxRecord,
            updateTaxRecord,
            deleteTaxRecord,
            getDashboardStats
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/contexts/FinanceContext.tsx",
        lineNumber: 460,
        columnNumber: 9
    }, this);
}
function useFinance() {
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(FinanceContext);
    if (context === undefined) {
        throw new Error('useFinance must be used within a FinanceProvider');
    }
    return context;
}
}),
"[project]/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    else {
        if ("TURBOPACK compile-time truthy", 1) {
            if ("TURBOPACK compile-time truthy", 1) {
                module.exports = __turbopack_context__.r("[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)");
            } else //TURBOPACK unreachable
            ;
        } else //TURBOPACK unreachable
        ;
    }
} //# sourceMappingURL=module.compiled.js.map
}),
"[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)").vendored['react-ssr'].ReactJsxDevRuntime; //# sourceMappingURL=react-jsx-dev-runtime.js.map
}),
"[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)").vendored['react-ssr'].React; //# sourceMappingURL=react.js.map
}),
"[project]/node_modules/next-themes/dist/index.mjs [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ThemeProvider",
    ()=>J,
    "useTheme",
    ()=>z
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
var M = (e, i, s, u, m, a, l, h)=>{
    let d = document.documentElement, w = [
        "light",
        "dark"
    ];
    function p(n) {
        (Array.isArray(e) ? e : [
            e
        ]).forEach((y)=>{
            let k = y === "class", S = k && a ? m.map((f)=>a[f] || f) : m;
            k ? (d.classList.remove(...S), d.classList.add(a && a[n] ? a[n] : n)) : d.setAttribute(y, n);
        }), R(n);
    }
    function R(n) {
        h && w.includes(n) && (d.style.colorScheme = n);
    }
    function c() {
        return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    if (u) p(u);
    else try {
        let n = localStorage.getItem(i) || s, y = l && n === "system" ? c() : n;
        p(y);
    } catch (n) {}
};
var b = [
    "light",
    "dark"
], I = "(prefers-color-scheme: dark)", O = ("TURBOPACK compile-time value", "undefined") == "undefined", x = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"](void 0), U = {
    setTheme: (e)=>{},
    themes: []
}, z = ()=>{
    var e;
    return (e = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"](x)) != null ? e : U;
}, J = (e)=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"](x) ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createElement"](__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], null, e.children) : __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createElement"](V, {
        ...e
    }), N = [
    "light",
    "dark"
], V = ({ forcedTheme: e, disableTransitionOnChange: i = !1, enableSystem: s = !0, enableColorScheme: u = !0, storageKey: m = "theme", themes: a = N, defaultTheme: l = s ? "system" : "light", attribute: h = "data-theme", value: d, children: w, nonce: p, scriptProps: R })=>{
    let [c, n] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"](()=>H(m, l)), [T, y] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"](()=>c === "system" ? E() : c), k = d ? Object.values(d) : a, S = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"]((o)=>{
        let r = o;
        if (!r) return;
        o === "system" && s && (r = E());
        let v = d ? d[r] : r, C = i ? W(p) : null, P = document.documentElement, L = (g)=>{
            g === "class" ? (P.classList.remove(...k), v && P.classList.add(v)) : g.startsWith("data-") && (v ? P.setAttribute(g, v) : P.removeAttribute(g));
        };
        if (Array.isArray(h) ? h.forEach(L) : L(h), u) {
            let g = b.includes(l) ? l : null, D = b.includes(r) ? r : g;
            P.style.colorScheme = D;
        }
        C == null || C();
    }, [
        p
    ]), f = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"]((o)=>{
        let r = typeof o == "function" ? o(c) : o;
        n(r);
        try {
            localStorage.setItem(m, r);
        } catch (v) {}
    }, [
        c
    ]), A = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"]((o)=>{
        let r = E(o);
        y(r), c === "system" && s && !e && S("system");
    }, [
        c,
        e
    ]);
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"](()=>{
        let o = window.matchMedia(I);
        return o.addListener(A), A(o), ()=>o.removeListener(A);
    }, [
        A
    ]), __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"](()=>{
        let o = (r)=>{
            r.key === m && (r.newValue ? n(r.newValue) : f(l));
        };
        return window.addEventListener("storage", o), ()=>window.removeEventListener("storage", o);
    }, [
        f
    ]), __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"](()=>{
        S(e != null ? e : c);
    }, [
        e,
        c
    ]);
    let Q = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"](()=>({
            theme: c,
            setTheme: f,
            forcedTheme: e,
            resolvedTheme: c === "system" ? T : c,
            themes: s ? [
                ...a,
                "system"
            ] : a,
            systemTheme: s ? T : void 0
        }), [
        c,
        f,
        e,
        T,
        s,
        a
    ]);
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createElement"](x.Provider, {
        value: Q
    }, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createElement"](_, {
        forcedTheme: e,
        storageKey: m,
        attribute: h,
        enableSystem: s,
        enableColorScheme: u,
        defaultTheme: l,
        value: d,
        themes: a,
        nonce: p,
        scriptProps: R
    }), w);
}, _ = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["memo"](({ forcedTheme: e, storageKey: i, attribute: s, enableSystem: u, enableColorScheme: m, defaultTheme: a, value: l, themes: h, nonce: d, scriptProps: w })=>{
    let p = JSON.stringify([
        s,
        i,
        a,
        e,
        h,
        l,
        u,
        m
    ]).slice(1, -1);
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createElement"]("script", {
        ...w,
        suppressHydrationWarning: !0,
        nonce: ("TURBOPACK compile-time truthy", 1) ? d : "TURBOPACK unreachable",
        dangerouslySetInnerHTML: {
            __html: `(${M.toString()})(${p})`
        }
    });
}), H = (e, i)=>{
    if ("TURBOPACK compile-time truthy", 1) return;
    //TURBOPACK unreachable
    ;
    let s;
}, W = (e)=>{
    let i = document.createElement("style");
    return e && i.setAttribute("nonce", e), i.appendChild(document.createTextNode("*,*::before,*::after{-webkit-transition:none!important;-moz-transition:none!important;-o-transition:none!important;-ms-transition:none!important;transition:none!important}")), document.head.appendChild(i), ()=>{
        window.getComputedStyle(document.body), setTimeout(()=>{
            document.head.removeChild(i);
        }, 1);
    };
}, E = (e)=>(e || (e = window.matchMedia(I)), e.matches ? "dark" : "light");
;
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__cb157f81._.js.map