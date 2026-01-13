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
    "AuthProvider",
    ()=>AuthProvider,
    "useAuth",
    ()=>useAuth
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
'use client';
;
;
const AuthContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(undefined);
// Mock users for demo
const MOCK_USERS = {
    manager: {
        id: 'm1',
        name: 'Sarah Connor',
        email: 'sarah.connor@karyam.ai',
        role: 'manager',
        department: 'Engineering',
        avatar: 'https://ui-avatars.com/api/?name=Sarah+Connor&background=0D8ABC&color=fff'
    },
    employee: {
        id: 'e1',
        name: 'John Doe',
        email: 'john.doe@karyam.ai',
        role: 'employee',
        department: 'Engineering',
        avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=random'
    },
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
        // Simulate checking local storage or session on mount
        const storedRole = localStorage.getItem('karyam_demo_role');
        if (storedRole && MOCK_USERS[storedRole]) {
            setUser(MOCK_USERS[storedRole]);
        } else {
            // Default to manager for first-time visit acting as "demo"
            setUser(MOCK_USERS['manager']);
        }
        setIsLoading(false);
    }, []);
    const login = (role)=>{
        setIsLoading(true);
        // Simulate API delay
        setTimeout(()=>{
            const newUser = MOCK_USERS[role];
            setUser(newUser);
            localStorage.setItem('karyam_demo_role', role);
            setIsLoading(false);
        }, 500);
    };
    const logout = ()=>{
        setUser(null);
        localStorage.removeItem('karyam_demo_role');
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(AuthContext.Provider, {
        value: {
            user,
            isAuthenticated: !!user,
            isLoading,
            login,
            logout
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/contexts/AuthContext.tsx",
        lineNumber: 88,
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

//# sourceMappingURL=%5Broot-of-the-server%5D__e4a3c7e4._.js.map