(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/ThemeProvider.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ThemeProvider",
    ()=>ThemeProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$themes$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next-themes/dist/index.mjs [app-client] (ecmascript)");
'use client';
;
;
function ThemeProvider({ children, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$themes$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ThemeProvider"], {
        ...props,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/ThemeProvider.tsx",
        lineNumber: 7,
        columnNumber: 12
    }, this);
}
_c = ThemeProvider;
var _c;
__turbopack_context__.k.register(_c, "ThemeProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/contexts/WorkstreamContext.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "WorkstreamProvider",
    ()=>WorkstreamProvider,
    "useWorkstream",
    ()=>useWorkstream
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
const WorkstreamContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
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
    _s();
    const [tasks, setTasks] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialTasks);
    const [employees, setEmployees] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialEmployees);
    const [productivityHistory, setProductivityHistory] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialProductivity);
    // Effect to recalculate productivity when tasks change
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "WorkstreamProvider.useEffect": ()=>{
            refreshProductivity();
        }
    }["WorkstreamProvider.useEffect"], [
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(WorkstreamContext.Provider, {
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
_s(WorkstreamProvider, "FwswsirUkr6GOCxptRe1PO2BAtM=");
_c = WorkstreamProvider;
function useWorkstream() {
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(WorkstreamContext);
    if (context === undefined) {
        throw new Error('useWorkstream must be used within a WorkstreamProvider');
    }
    return context;
}
_s1(useWorkstream, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "WorkstreamProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/workstreamData.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/contexts/WorkstreamStateContext.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "WorkstreamStateProvider",
    ()=>WorkstreamStateProvider,
    "useWorkstreamState",
    ()=>useWorkstreamState
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$workstreamData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/workstreamData.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
;
const WorkstreamContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function WorkstreamStateProvider({ children }) {
    _s();
    const [tasks, setTasks] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$workstreamData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tasks"]);
    const updateTaskStatus = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "WorkstreamStateProvider.useCallback[updateTaskStatus]": (taskId, newStatus)=>{
            setTasks({
                "WorkstreamStateProvider.useCallback[updateTaskStatus]": (prev)=>prev.map({
                        "WorkstreamStateProvider.useCallback[updateTaskStatus]": (task)=>task.id === taskId ? {
                                ...task,
                                status: newStatus,
                                updatedAt: new Date().toLocaleDateString('en-US', {
                                    month: 'short',
                                    day: 'numeric'
                                })
                            } : task
                    }["WorkstreamStateProvider.useCallback[updateTaskStatus]"])
            }["WorkstreamStateProvider.useCallback[updateTaskStatus]"]);
        }
    }["WorkstreamStateProvider.useCallback[updateTaskStatus]"], []);
    const addTask = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "WorkstreamStateProvider.useCallback[addTask]": (task)=>{
            setTasks({
                "WorkstreamStateProvider.useCallback[addTask]": (prev)=>[
                        ...prev,
                        task
                    ]
            }["WorkstreamStateProvider.useCallback[addTask]"]);
        }
    }["WorkstreamStateProvider.useCallback[addTask]"], []);
    const getEmployeeStats = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "WorkstreamStateProvider.useCallback[getEmployeeStats]": (employeeId)=>{
            const employeeTasks = tasks.filter({
                "WorkstreamStateProvider.useCallback[getEmployeeStats].employeeTasks": (t)=>t.assignee?.id === employeeId
            }["WorkstreamStateProvider.useCallback[getEmployeeStats].employeeTasks"]);
            const completedTasks = employeeTasks.filter({
                "WorkstreamStateProvider.useCallback[getEmployeeStats]": (t)=>t.status === 'done'
            }["WorkstreamStateProvider.useCallback[getEmployeeStats]"]).length;
            const inProgressTasks = employeeTasks.filter({
                "WorkstreamStateProvider.useCallback[getEmployeeStats]": (t)=>t.status === 'in-progress'
            }["WorkstreamStateProvider.useCallback[getEmployeeStats]"]).length;
            const storyPoints = employeeTasks.reduce({
                "WorkstreamStateProvider.useCallback[getEmployeeStats].storyPoints": (sum, t)=>sum + (t.storyPoints || 0)
            }["WorkstreamStateProvider.useCallback[getEmployeeStats].storyPoints"], 0);
            const completedPoints = employeeTasks.filter({
                "WorkstreamStateProvider.useCallback[getEmployeeStats].completedPoints": (t)=>t.status === 'done'
            }["WorkstreamStateProvider.useCallback[getEmployeeStats].completedPoints"]).reduce({
                "WorkstreamStateProvider.useCallback[getEmployeeStats].completedPoints": (sum, t)=>sum + (t.storyPoints || 0)
            }["WorkstreamStateProvider.useCallback[getEmployeeStats].completedPoints"], 0);
            return {
                totalTasks: employeeTasks.length,
                completedTasks,
                inProgressTasks,
                storyPoints,
                completedPoints,
                completionRate: employeeTasks.length > 0 ? Math.round(completedTasks / employeeTasks.length * 100) : 0
            };
        }
    }["WorkstreamStateProvider.useCallback[getEmployeeStats]"], [
        tasks
    ]);
    const getTeamProductivity = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "WorkstreamStateProvider.useCallback[getTeamProductivity]": ()=>{
            const allTasks = tasks.filter({
                "WorkstreamStateProvider.useCallback[getTeamProductivity].allTasks": (t)=>t.sprintId
            }["WorkstreamStateProvider.useCallback[getTeamProductivity].allTasks"]); // Only sprint tasks
            const completedTasks = allTasks.filter({
                "WorkstreamStateProvider.useCallback[getTeamProductivity]": (t)=>t.status === 'done'
            }["WorkstreamStateProvider.useCallback[getTeamProductivity]"]).length;
            const inProgressTasks = allTasks.filter({
                "WorkstreamStateProvider.useCallback[getTeamProductivity]": (t)=>t.status === 'in-progress'
            }["WorkstreamStateProvider.useCallback[getTeamProductivity]"]).length;
            // Productivity formula: completed tasks + half of in-progress tasks, relative to total
            if (allTasks.length === 0) return 75; // Default
            const effectiveCompleted = completedTasks + inProgressTasks * 0.5;
            const productivity = Math.round(effectiveCompleted / allTasks.length * 100);
            // Normalize to a reasonable range (60-95)
            return Math.min(95, Math.max(60, productivity));
        }
    }["WorkstreamStateProvider.useCallback[getTeamProductivity]"], [
        tasks
    ]);
    const getSprintProgress = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "WorkstreamStateProvider.useCallback[getSprintProgress]": (sprintId)=>{
            const sprintTasks = tasks.filter({
                "WorkstreamStateProvider.useCallback[getSprintProgress].sprintTasks": (t)=>t.sprintId === sprintId
            }["WorkstreamStateProvider.useCallback[getSprintProgress].sprintTasks"]);
            const completed = sprintTasks.filter({
                "WorkstreamStateProvider.useCallback[getSprintProgress]": (t)=>t.status === 'done'
            }["WorkstreamStateProvider.useCallback[getSprintProgress]"]).length;
            return {
                total: sprintTasks.length,
                completed,
                percentage: sprintTasks.length > 0 ? Math.round(completed / sprintTasks.length * 100) : 0
            };
        }
    }["WorkstreamStateProvider.useCallback[getSprintProgress]"], [
        tasks
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(WorkstreamContext.Provider, {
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
_s(WorkstreamStateProvider, "GmxT8anVvnU8/BN/n+/Ni6TDY4A=");
_c = WorkstreamStateProvider;
function useWorkstreamState() {
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(WorkstreamContext);
    if (context === undefined) {
        throw new Error('useWorkstreamState must be used within a WorkstreamStateProvider');
    }
    return context;
}
_s1(useWorkstreamState, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "WorkstreamStateProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/contexts/AuthContext.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
const AuthContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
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
    _s();
    const [user, setUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AuthProvider.useEffect": ()=>{
            // Check for stored user on mount
            const storedUserId = localStorage.getItem('karyam_accounts_user');
            if (storedUserId) {
                const foundUser = ACCOUNTS_USERS.find({
                    "AuthProvider.useEffect.foundUser": (u)=>u.id === storedUserId
                }["AuthProvider.useEffect.foundUser"]);
                if (foundUser) {
                    const { password, ...userWithoutPassword } = foundUser;
                    setUser(userWithoutPassword);
                }
            }
            setIsLoading(false);
        }
    }["AuthProvider.useEffect"], []);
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AuthContext.Provider, {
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
_s(AuthProvider, "YajQB7LURzRD+QP5gw0+K2TZIWA=");
_c = AuthProvider;
function useAuth() {
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
_s1(useAuth, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
const getAccountsTeam = ()=>ACCOUNTS_USERS.map(({ password, ...user })=>user);
var _c;
__turbopack_context__.k.register(_c, "AuthProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/contexts/FinanceContext.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FinanceProvider",
    ()=>FinanceProvider,
    "useFinance",
    ()=>useFinance
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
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
const FinanceContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function FinanceProvider({ children }) {
    _s();
    const [glAccounts, setGLAccounts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(INITIAL_GL_ACCOUNTS);
    const [journalEntries, setJournalEntries] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(INITIAL_JOURNAL_ENTRIES);
    const [vendors, setVendors] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(INITIAL_VENDORS);
    const [customers, setCustomers] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(INITIAL_CUSTOMERS);
    const [invoices, setInvoices] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(INITIAL_INVOICES);
    const [payments, setPayments] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(INITIAL_PAYMENTS);
    const [budgets, setBudgets] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(INITIAL_BUDGETS);
    const [expenses, setExpenses] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(INITIAL_EXPENSES);
    const [payrollRecords, setPayrollRecords] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(INITIAL_PAYROLL);
    const [taxRecords, setTaxRecords] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(INITIAL_TAXES);
    const generateId = ()=>Math.random().toString(36).substr(2, 9);
    // GL Accounts
    const addGLAccount = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "FinanceProvider.useCallback[addGLAccount]": (account)=>{
            setGLAccounts({
                "FinanceProvider.useCallback[addGLAccount]": (prev)=>[
                        ...prev,
                        {
                            ...account,
                            id: generateId()
                        }
                    ]
            }["FinanceProvider.useCallback[addGLAccount]"]);
        }
    }["FinanceProvider.useCallback[addGLAccount]"], []);
    const updateGLAccount = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "FinanceProvider.useCallback[updateGLAccount]": (id, account)=>{
            setGLAccounts({
                "FinanceProvider.useCallback[updateGLAccount]": (prev)=>prev.map({
                        "FinanceProvider.useCallback[updateGLAccount]": (a)=>a.id === id ? {
                                ...a,
                                ...account
                            } : a
                    }["FinanceProvider.useCallback[updateGLAccount]"])
            }["FinanceProvider.useCallback[updateGLAccount]"]);
        }
    }["FinanceProvider.useCallback[updateGLAccount]"], []);
    const deleteGLAccount = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "FinanceProvider.useCallback[deleteGLAccount]": (id)=>{
            setGLAccounts({
                "FinanceProvider.useCallback[deleteGLAccount]": (prev)=>prev.filter({
                        "FinanceProvider.useCallback[deleteGLAccount]": (a)=>a.id !== id
                    }["FinanceProvider.useCallback[deleteGLAccount]"])
            }["FinanceProvider.useCallback[deleteGLAccount]"]);
        }
    }["FinanceProvider.useCallback[deleteGLAccount]"], []);
    // Journal Entries
    const addJournalEntry = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "FinanceProvider.useCallback[addJournalEntry]": (entry)=>{
            setJournalEntries({
                "FinanceProvider.useCallback[addJournalEntry]": (prev)=>[
                        ...prev,
                        {
                            ...entry,
                            id: generateId()
                        }
                    ]
            }["FinanceProvider.useCallback[addJournalEntry]"]);
        }
    }["FinanceProvider.useCallback[addJournalEntry]"], []);
    const updateJournalEntry = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "FinanceProvider.useCallback[updateJournalEntry]": (id, entry)=>{
            setJournalEntries({
                "FinanceProvider.useCallback[updateJournalEntry]": (prev)=>prev.map({
                        "FinanceProvider.useCallback[updateJournalEntry]": (e)=>e.id === id ? {
                                ...e,
                                ...entry
                            } : e
                    }["FinanceProvider.useCallback[updateJournalEntry]"])
            }["FinanceProvider.useCallback[updateJournalEntry]"]);
        }
    }["FinanceProvider.useCallback[updateJournalEntry]"], []);
    const deleteJournalEntry = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "FinanceProvider.useCallback[deleteJournalEntry]": (id)=>{
            setJournalEntries({
                "FinanceProvider.useCallback[deleteJournalEntry]": (prev)=>prev.filter({
                        "FinanceProvider.useCallback[deleteJournalEntry]": (e)=>e.id !== id
                    }["FinanceProvider.useCallback[deleteJournalEntry]"])
            }["FinanceProvider.useCallback[deleteJournalEntry]"]);
        }
    }["FinanceProvider.useCallback[deleteJournalEntry]"], []);
    // Vendors
    const addVendor = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "FinanceProvider.useCallback[addVendor]": (vendor)=>{
            setVendors({
                "FinanceProvider.useCallback[addVendor]": (prev)=>[
                        ...prev,
                        {
                            ...vendor,
                            id: generateId()
                        }
                    ]
            }["FinanceProvider.useCallback[addVendor]"]);
        }
    }["FinanceProvider.useCallback[addVendor]"], []);
    const updateVendor = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "FinanceProvider.useCallback[updateVendor]": (id, vendor)=>{
            setVendors({
                "FinanceProvider.useCallback[updateVendor]": (prev)=>prev.map({
                        "FinanceProvider.useCallback[updateVendor]": (v)=>v.id === id ? {
                                ...v,
                                ...vendor
                            } : v
                    }["FinanceProvider.useCallback[updateVendor]"])
            }["FinanceProvider.useCallback[updateVendor]"]);
        }
    }["FinanceProvider.useCallback[updateVendor]"], []);
    const deleteVendor = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "FinanceProvider.useCallback[deleteVendor]": (id)=>{
            setVendors({
                "FinanceProvider.useCallback[deleteVendor]": (prev)=>prev.filter({
                        "FinanceProvider.useCallback[deleteVendor]": (v)=>v.id !== id
                    }["FinanceProvider.useCallback[deleteVendor]"])
            }["FinanceProvider.useCallback[deleteVendor]"]);
        }
    }["FinanceProvider.useCallback[deleteVendor]"], []);
    // Customers
    const addCustomer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "FinanceProvider.useCallback[addCustomer]": (customer)=>{
            setCustomers({
                "FinanceProvider.useCallback[addCustomer]": (prev)=>[
                        ...prev,
                        {
                            ...customer,
                            id: generateId()
                        }
                    ]
            }["FinanceProvider.useCallback[addCustomer]"]);
        }
    }["FinanceProvider.useCallback[addCustomer]"], []);
    const updateCustomer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "FinanceProvider.useCallback[updateCustomer]": (id, customer)=>{
            setCustomers({
                "FinanceProvider.useCallback[updateCustomer]": (prev)=>prev.map({
                        "FinanceProvider.useCallback[updateCustomer]": (c)=>c.id === id ? {
                                ...c,
                                ...customer
                            } : c
                    }["FinanceProvider.useCallback[updateCustomer]"])
            }["FinanceProvider.useCallback[updateCustomer]"]);
        }
    }["FinanceProvider.useCallback[updateCustomer]"], []);
    const deleteCustomer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "FinanceProvider.useCallback[deleteCustomer]": (id)=>{
            setCustomers({
                "FinanceProvider.useCallback[deleteCustomer]": (prev)=>prev.filter({
                        "FinanceProvider.useCallback[deleteCustomer]": (c)=>c.id !== id
                    }["FinanceProvider.useCallback[deleteCustomer]"])
            }["FinanceProvider.useCallback[deleteCustomer]"]);
        }
    }["FinanceProvider.useCallback[deleteCustomer]"], []);
    // Invoices
    const addInvoice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "FinanceProvider.useCallback[addInvoice]": (invoice)=>{
            setInvoices({
                "FinanceProvider.useCallback[addInvoice]": (prev)=>[
                        ...prev,
                        {
                            ...invoice,
                            id: generateId()
                        }
                    ]
            }["FinanceProvider.useCallback[addInvoice]"]);
        }
    }["FinanceProvider.useCallback[addInvoice]"], []);
    const updateInvoice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "FinanceProvider.useCallback[updateInvoice]": (id, invoice)=>{
            setInvoices({
                "FinanceProvider.useCallback[updateInvoice]": (prev)=>prev.map({
                        "FinanceProvider.useCallback[updateInvoice]": (i)=>i.id === id ? {
                                ...i,
                                ...invoice
                            } : i
                    }["FinanceProvider.useCallback[updateInvoice]"])
            }["FinanceProvider.useCallback[updateInvoice]"]);
        }
    }["FinanceProvider.useCallback[updateInvoice]"], []);
    const deleteInvoice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "FinanceProvider.useCallback[deleteInvoice]": (id)=>{
            setInvoices({
                "FinanceProvider.useCallback[deleteInvoice]": (prev)=>prev.filter({
                        "FinanceProvider.useCallback[deleteInvoice]": (i)=>i.id !== id
                    }["FinanceProvider.useCallback[deleteInvoice]"])
            }["FinanceProvider.useCallback[deleteInvoice]"]);
        }
    }["FinanceProvider.useCallback[deleteInvoice]"], []);
    // Payments
    const addPayment = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "FinanceProvider.useCallback[addPayment]": (payment)=>{
            setPayments({
                "FinanceProvider.useCallback[addPayment]": (prev)=>[
                        ...prev,
                        {
                            ...payment,
                            id: generateId()
                        }
                    ]
            }["FinanceProvider.useCallback[addPayment]"]);
        }
    }["FinanceProvider.useCallback[addPayment]"], []);
    const updatePayment = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "FinanceProvider.useCallback[updatePayment]": (id, payment)=>{
            setPayments({
                "FinanceProvider.useCallback[updatePayment]": (prev)=>prev.map({
                        "FinanceProvider.useCallback[updatePayment]": (p)=>p.id === id ? {
                                ...p,
                                ...payment
                            } : p
                    }["FinanceProvider.useCallback[updatePayment]"])
            }["FinanceProvider.useCallback[updatePayment]"]);
        }
    }["FinanceProvider.useCallback[updatePayment]"], []);
    // Budgets
    const addBudget = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "FinanceProvider.useCallback[addBudget]": (budget)=>{
            setBudgets({
                "FinanceProvider.useCallback[addBudget]": (prev)=>[
                        ...prev,
                        {
                            ...budget,
                            id: generateId()
                        }
                    ]
            }["FinanceProvider.useCallback[addBudget]"]);
        }
    }["FinanceProvider.useCallback[addBudget]"], []);
    const updateBudget = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "FinanceProvider.useCallback[updateBudget]": (id, budget)=>{
            setBudgets({
                "FinanceProvider.useCallback[updateBudget]": (prev)=>prev.map({
                        "FinanceProvider.useCallback[updateBudget]": (b)=>b.id === id ? {
                                ...b,
                                ...budget
                            } : b
                    }["FinanceProvider.useCallback[updateBudget]"])
            }["FinanceProvider.useCallback[updateBudget]"]);
        }
    }["FinanceProvider.useCallback[updateBudget]"], []);
    const deleteBudget = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "FinanceProvider.useCallback[deleteBudget]": (id)=>{
            setBudgets({
                "FinanceProvider.useCallback[deleteBudget]": (prev)=>prev.filter({
                        "FinanceProvider.useCallback[deleteBudget]": (b)=>b.id !== id
                    }["FinanceProvider.useCallback[deleteBudget]"])
            }["FinanceProvider.useCallback[deleteBudget]"]);
        }
    }["FinanceProvider.useCallback[deleteBudget]"], []);
    // Expenses
    const addExpense = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "FinanceProvider.useCallback[addExpense]": (expense)=>{
            setExpenses({
                "FinanceProvider.useCallback[addExpense]": (prev)=>[
                        ...prev,
                        {
                            ...expense,
                            id: generateId()
                        }
                    ]
            }["FinanceProvider.useCallback[addExpense]"]);
        }
    }["FinanceProvider.useCallback[addExpense]"], []);
    const updateExpense = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "FinanceProvider.useCallback[updateExpense]": (id, expense)=>{
            setExpenses({
                "FinanceProvider.useCallback[updateExpense]": (prev)=>prev.map({
                        "FinanceProvider.useCallback[updateExpense]": (e)=>e.id === id ? {
                                ...e,
                                ...expense
                            } : e
                    }["FinanceProvider.useCallback[updateExpense]"])
            }["FinanceProvider.useCallback[updateExpense]"]);
        }
    }["FinanceProvider.useCallback[updateExpense]"], []);
    const deleteExpense = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "FinanceProvider.useCallback[deleteExpense]": (id)=>{
            setExpenses({
                "FinanceProvider.useCallback[deleteExpense]": (prev)=>prev.filter({
                        "FinanceProvider.useCallback[deleteExpense]": (e)=>e.id !== id
                    }["FinanceProvider.useCallback[deleteExpense]"])
            }["FinanceProvider.useCallback[deleteExpense]"]);
        }
    }["FinanceProvider.useCallback[deleteExpense]"], []);
    // Payroll
    const addPayrollRecord = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "FinanceProvider.useCallback[addPayrollRecord]": (record)=>{
            setPayrollRecords({
                "FinanceProvider.useCallback[addPayrollRecord]": (prev)=>[
                        ...prev,
                        {
                            ...record,
                            id: generateId()
                        }
                    ]
            }["FinanceProvider.useCallback[addPayrollRecord]"]);
        }
    }["FinanceProvider.useCallback[addPayrollRecord]"], []);
    const updatePayrollRecord = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "FinanceProvider.useCallback[updatePayrollRecord]": (id, record)=>{
            setPayrollRecords({
                "FinanceProvider.useCallback[updatePayrollRecord]": (prev)=>prev.map({
                        "FinanceProvider.useCallback[updatePayrollRecord]": (r)=>r.id === id ? {
                                ...r,
                                ...record
                            } : r
                    }["FinanceProvider.useCallback[updatePayrollRecord]"])
            }["FinanceProvider.useCallback[updatePayrollRecord]"]);
        }
    }["FinanceProvider.useCallback[updatePayrollRecord]"], []);
    const deletePayrollRecord = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "FinanceProvider.useCallback[deletePayrollRecord]": (id)=>{
            setPayrollRecords({
                "FinanceProvider.useCallback[deletePayrollRecord]": (prev)=>prev.filter({
                        "FinanceProvider.useCallback[deletePayrollRecord]": (r)=>r.id !== id
                    }["FinanceProvider.useCallback[deletePayrollRecord]"])
            }["FinanceProvider.useCallback[deletePayrollRecord]"]);
        }
    }["FinanceProvider.useCallback[deletePayrollRecord]"], []);
    // Taxes
    const addTaxRecord = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "FinanceProvider.useCallback[addTaxRecord]": (record)=>{
            setTaxRecords({
                "FinanceProvider.useCallback[addTaxRecord]": (prev)=>[
                        ...prev,
                        {
                            ...record,
                            id: generateId()
                        }
                    ]
            }["FinanceProvider.useCallback[addTaxRecord]"]);
        }
    }["FinanceProvider.useCallback[addTaxRecord]"], []);
    const updateTaxRecord = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "FinanceProvider.useCallback[updateTaxRecord]": (id, record)=>{
            setTaxRecords({
                "FinanceProvider.useCallback[updateTaxRecord]": (prev)=>prev.map({
                        "FinanceProvider.useCallback[updateTaxRecord]": (t)=>t.id === id ? {
                                ...t,
                                ...record
                            } : t
                    }["FinanceProvider.useCallback[updateTaxRecord]"])
            }["FinanceProvider.useCallback[updateTaxRecord]"]);
        }
    }["FinanceProvider.useCallback[updateTaxRecord]"], []);
    const deleteTaxRecord = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "FinanceProvider.useCallback[deleteTaxRecord]": (id)=>{
            setTaxRecords({
                "FinanceProvider.useCallback[deleteTaxRecord]": (prev)=>prev.filter({
                        "FinanceProvider.useCallback[deleteTaxRecord]": (t)=>t.id !== id
                    }["FinanceProvider.useCallback[deleteTaxRecord]"])
            }["FinanceProvider.useCallback[deleteTaxRecord]"]);
        }
    }["FinanceProvider.useCallback[deleteTaxRecord]"], []);
    // Dashboard Stats
    const getDashboardStats = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "FinanceProvider.useCallback[getDashboardStats]": ()=>{
            const revenueAccounts = glAccounts.filter({
                "FinanceProvider.useCallback[getDashboardStats].revenueAccounts": (a)=>a.type === 'Revenue'
            }["FinanceProvider.useCallback[getDashboardStats].revenueAccounts"]);
            const expenseAccounts = glAccounts.filter({
                "FinanceProvider.useCallback[getDashboardStats].expenseAccounts": (a)=>a.type === 'Expense'
            }["FinanceProvider.useCallback[getDashboardStats].expenseAccounts"]);
            const totalRevenue = revenueAccounts.reduce({
                "FinanceProvider.useCallback[getDashboardStats].totalRevenue": (sum, a)=>sum + a.balance
            }["FinanceProvider.useCallback[getDashboardStats].totalRevenue"], 0);
            const totalExpenses = expenseAccounts.reduce({
                "FinanceProvider.useCallback[getDashboardStats].totalExpenses": (sum, a)=>sum + a.balance
            }["FinanceProvider.useCallback[getDashboardStats].totalExpenses"], 0);
            const arAccount = glAccounts.find({
                "FinanceProvider.useCallback[getDashboardStats].arAccount": (a)=>a.code === '1100'
            }["FinanceProvider.useCallback[getDashboardStats].arAccount"]);
            const apAccount = glAccounts.find({
                "FinanceProvider.useCallback[getDashboardStats].apAccount": (a)=>a.code === '2000'
            }["FinanceProvider.useCallback[getDashboardStats].apAccount"]);
            const cashAccount = glAccounts.find({
                "FinanceProvider.useCallback[getDashboardStats].cashAccount": (a)=>a.code === '1000'
            }["FinanceProvider.useCallback[getDashboardStats].cashAccount"]);
            return {
                totalRevenue,
                totalExpenses,
                netIncome: totalRevenue - totalExpenses,
                accountsReceivable: arAccount?.balance || 0,
                accountsPayable: apAccount?.balance || 0,
                cashBalance: cashAccount?.balance || 0
            };
        }
    }["FinanceProvider.useCallback[getDashboardStats]"], [
        glAccounts
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(FinanceContext.Provider, {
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
_s(FinanceProvider, "WVNm+CAmCtR1Ft8562BMZmGmhQQ=");
_c = FinanceProvider;
function useFinance() {
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(FinanceContext);
    if (context === undefined) {
        throw new Error('useFinance must be used within a FinanceProvider');
    }
    return context;
}
_s1(useFinance, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "FinanceProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
/**
 * @license React
 * react-jsx-dev-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ "use strict";
"production" !== ("TURBOPACK compile-time value", "development") && function() {
    function getComponentNameFromType(type) {
        if (null == type) return null;
        if ("function" === typeof type) return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
        if ("string" === typeof type) return type;
        switch(type){
            case REACT_FRAGMENT_TYPE:
                return "Fragment";
            case REACT_PROFILER_TYPE:
                return "Profiler";
            case REACT_STRICT_MODE_TYPE:
                return "StrictMode";
            case REACT_SUSPENSE_TYPE:
                return "Suspense";
            case REACT_SUSPENSE_LIST_TYPE:
                return "SuspenseList";
            case REACT_ACTIVITY_TYPE:
                return "Activity";
            case REACT_VIEW_TRANSITION_TYPE:
                return "ViewTransition";
        }
        if ("object" === typeof type) switch("number" === typeof type.tag && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), type.$$typeof){
            case REACT_PORTAL_TYPE:
                return "Portal";
            case REACT_CONTEXT_TYPE:
                return type.displayName || "Context";
            case REACT_CONSUMER_TYPE:
                return (type._context.displayName || "Context") + ".Consumer";
            case REACT_FORWARD_REF_TYPE:
                var innerType = type.render;
                type = type.displayName;
                type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
                return type;
            case REACT_MEMO_TYPE:
                return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
            case REACT_LAZY_TYPE:
                innerType = type._payload;
                type = type._init;
                try {
                    return getComponentNameFromType(type(innerType));
                } catch (x) {}
        }
        return null;
    }
    function testStringCoercion(value) {
        return "" + value;
    }
    function checkKeyStringCoercion(value) {
        try {
            testStringCoercion(value);
            var JSCompiler_inline_result = !1;
        } catch (e) {
            JSCompiler_inline_result = !0;
        }
        if (JSCompiler_inline_result) {
            JSCompiler_inline_result = console;
            var JSCompiler_temp_const = JSCompiler_inline_result.error;
            var JSCompiler_inline_result$jscomp$0 = "function" === typeof Symbol && Symbol.toStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
            JSCompiler_temp_const.call(JSCompiler_inline_result, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", JSCompiler_inline_result$jscomp$0);
            return testStringCoercion(value);
        }
    }
    function getTaskName(type) {
        if (type === REACT_FRAGMENT_TYPE) return "<>";
        if ("object" === typeof type && null !== type && type.$$typeof === REACT_LAZY_TYPE) return "<...>";
        try {
            var name = getComponentNameFromType(type);
            return name ? "<" + name + ">" : "<...>";
        } catch (x) {
            return "<...>";
        }
    }
    function getOwner() {
        var dispatcher = ReactSharedInternals.A;
        return null === dispatcher ? null : dispatcher.getOwner();
    }
    function UnknownOwner() {
        return Error("react-stack-top-frame");
    }
    function hasValidKey(config) {
        if (hasOwnProperty.call(config, "key")) {
            var getter = Object.getOwnPropertyDescriptor(config, "key").get;
            if (getter && getter.isReactWarning) return !1;
        }
        return void 0 !== config.key;
    }
    function defineKeyPropWarningGetter(props, displayName) {
        function warnAboutAccessingKey() {
            specialPropKeyWarningShown || (specialPropKeyWarningShown = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", displayName));
        }
        warnAboutAccessingKey.isReactWarning = !0;
        Object.defineProperty(props, "key", {
            get: warnAboutAccessingKey,
            configurable: !0
        });
    }
    function elementRefGetterWithDeprecationWarning() {
        var componentName = getComponentNameFromType(this.type);
        didWarnAboutElementRef[componentName] || (didWarnAboutElementRef[componentName] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."));
        componentName = this.props.ref;
        return void 0 !== componentName ? componentName : null;
    }
    function ReactElement(type, key, props, owner, debugStack, debugTask) {
        var refProp = props.ref;
        type = {
            $$typeof: REACT_ELEMENT_TYPE,
            type: type,
            key: key,
            props: props,
            _owner: owner
        };
        null !== (void 0 !== refProp ? refProp : null) ? Object.defineProperty(type, "ref", {
            enumerable: !1,
            get: elementRefGetterWithDeprecationWarning
        }) : Object.defineProperty(type, "ref", {
            enumerable: !1,
            value: null
        });
        type._store = {};
        Object.defineProperty(type._store, "validated", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: 0
        });
        Object.defineProperty(type, "_debugInfo", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: null
        });
        Object.defineProperty(type, "_debugStack", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugStack
        });
        Object.defineProperty(type, "_debugTask", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugTask
        });
        Object.freeze && (Object.freeze(type.props), Object.freeze(type));
        return type;
    }
    function jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStack, debugTask) {
        var children = config.children;
        if (void 0 !== children) if (isStaticChildren) if (isArrayImpl(children)) {
            for(isStaticChildren = 0; isStaticChildren < children.length; isStaticChildren++)validateChildKeys(children[isStaticChildren]);
            Object.freeze && Object.freeze(children);
        } else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
        else validateChildKeys(children);
        if (hasOwnProperty.call(config, "key")) {
            children = getComponentNameFromType(type);
            var keys = Object.keys(config).filter(function(k) {
                return "key" !== k;
            });
            isStaticChildren = 0 < keys.length ? "{key: someKey, " + keys.join(": ..., ") + ": ...}" : "{key: someKey}";
            didWarnAboutKeySpread[children + isStaticChildren] || (keys = 0 < keys.length ? "{" + keys.join(": ..., ") + ": ...}" : "{}", console.error('A props object containing a "key" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />', isStaticChildren, children, keys, children), didWarnAboutKeySpread[children + isStaticChildren] = !0);
        }
        children = null;
        void 0 !== maybeKey && (checkKeyStringCoercion(maybeKey), children = "" + maybeKey);
        hasValidKey(config) && (checkKeyStringCoercion(config.key), children = "" + config.key);
        if ("key" in config) {
            maybeKey = {};
            for(var propName in config)"key" !== propName && (maybeKey[propName] = config[propName]);
        } else maybeKey = config;
        children && defineKeyPropWarningGetter(maybeKey, "function" === typeof type ? type.displayName || type.name || "Unknown" : type);
        return ReactElement(type, children, maybeKey, getOwner(), debugStack, debugTask);
    }
    function validateChildKeys(node) {
        isValidElement(node) ? node._store && (node._store.validated = 1) : "object" === typeof node && null !== node && node.$$typeof === REACT_LAZY_TYPE && ("fulfilled" === node._payload.status ? isValidElement(node._payload.value) && node._payload.value._store && (node._payload.value._store.validated = 1) : node._store && (node._store.validated = 1));
    }
    function isValidElement(object) {
        return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
    }
    var React = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"), REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = Symbol.for("react.memo"), REACT_LAZY_TYPE = Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = Symbol.for("react.activity"), REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition"), REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference"), ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, hasOwnProperty = Object.prototype.hasOwnProperty, isArrayImpl = Array.isArray, createTask = console.createTask ? console.createTask : function() {
        return null;
    };
    React = {
        react_stack_bottom_frame: function(callStackForError) {
            return callStackForError();
        }
    };
    var specialPropKeyWarningShown;
    var didWarnAboutElementRef = {};
    var unknownOwnerDebugStack = React.react_stack_bottom_frame.bind(React, UnknownOwner)();
    var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
    var didWarnAboutKeySpread = {};
    exports.Fragment = REACT_FRAGMENT_TYPE;
    exports.jsxDEV = function(type, config, maybeKey, isStaticChildren) {
        var trackActualOwner = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
        if (trackActualOwner) {
            var previousStackTraceLimit = Error.stackTraceLimit;
            Error.stackTraceLimit = 10;
            var debugStackDEV = Error("react-stack-top-frame");
            Error.stackTraceLimit = previousStackTraceLimit;
        } else debugStackDEV = unknownOwnerDebugStack;
        return jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStackDEV, trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask);
    };
}();
}),
"[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
'use strict';
if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)");
}
}),
"[project]/node_modules/next-themes/dist/index.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ThemeProvider",
    ()=>J,
    "useTheme",
    ()=>z
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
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
], I = "(prefers-color-scheme: dark)", O = typeof window == "undefined", x = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"](void 0), U = {
    setTheme: (e)=>{},
    themes: []
}, z = ()=>{
    var e;
    return (e = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"](x)) != null ? e : U;
}, J = (e)=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"](x) ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createElement"](__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], null, e.children) : __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createElement"](V, {
        ...e
    }), N = [
    "light",
    "dark"
], V = ({ forcedTheme: e, disableTransitionOnChange: i = !1, enableSystem: s = !0, enableColorScheme: u = !0, storageKey: m = "theme", themes: a = N, defaultTheme: l = s ? "system" : "light", attribute: h = "data-theme", value: d, children: w, nonce: p, scriptProps: R })=>{
    let [c, n] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"]({
        "V.useState": ()=>H(m, l)
    }["V.useState"]), [T, y] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"]({
        "V.useState": ()=>c === "system" ? E() : c
    }["V.useState"]), k = d ? Object.values(d) : a, S = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"]({
        "V.useCallback[S]": (o)=>{
            let r = o;
            if (!r) return;
            o === "system" && s && (r = E());
            let v = d ? d[r] : r, C = i ? W(p) : null, P = document.documentElement, L = {
                "V.useCallback[S].L": (g)=>{
                    g === "class" ? (P.classList.remove(...k), v && P.classList.add(v)) : g.startsWith("data-") && (v ? P.setAttribute(g, v) : P.removeAttribute(g));
                }
            }["V.useCallback[S].L"];
            if (Array.isArray(h) ? h.forEach(L) : L(h), u) {
                let g = b.includes(l) ? l : null, D = b.includes(r) ? r : g;
                P.style.colorScheme = D;
            }
            C == null || C();
        }
    }["V.useCallback[S]"], [
        p
    ]), f = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"]({
        "V.useCallback[f]": (o)=>{
            let r = typeof o == "function" ? o(c) : o;
            n(r);
            try {
                localStorage.setItem(m, r);
            } catch (v) {}
        }
    }["V.useCallback[f]"], [
        c
    ]), A = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"]({
        "V.useCallback[A]": (o)=>{
            let r = E(o);
            y(r), c === "system" && s && !e && S("system");
        }
    }["V.useCallback[A]"], [
        c,
        e
    ]);
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"]({
        "V.useEffect": ()=>{
            let o = window.matchMedia(I);
            return o.addListener(A), A(o), ({
                "V.useEffect": ()=>o.removeListener(A)
            })["V.useEffect"];
        }
    }["V.useEffect"], [
        A
    ]), __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"]({
        "V.useEffect": ()=>{
            let o = {
                "V.useEffect.o": (r)=>{
                    r.key === m && (r.newValue ? n(r.newValue) : f(l));
                }
            }["V.useEffect.o"];
            return window.addEventListener("storage", o), ({
                "V.useEffect": ()=>window.removeEventListener("storage", o)
            })["V.useEffect"];
        }
    }["V.useEffect"], [
        f
    ]), __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"]({
        "V.useEffect": ()=>{
            S(e != null ? e : c);
        }
    }["V.useEffect"], [
        e,
        c
    ]);
    let Q = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"]({
        "V.useMemo[Q]": ()=>({
                theme: c,
                setTheme: f,
                forcedTheme: e,
                resolvedTheme: c === "system" ? T : c,
                themes: s ? [
                    ...a,
                    "system"
                ] : a,
                systemTheme: s ? T : void 0
            })
    }["V.useMemo[Q]"], [
        c,
        f,
        e,
        T,
        s,
        a
    ]);
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createElement"](x.Provider, {
        value: Q
    }, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createElement"](_, {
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
}, _ = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["memo"](({ forcedTheme: e, storageKey: i, attribute: s, enableSystem: u, enableColorScheme: m, defaultTheme: a, value: l, themes: h, nonce: d, scriptProps: w })=>{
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
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createElement"]("script", {
        ...w,
        suppressHydrationWarning: !0,
        nonce: typeof window == "undefined" ? d : "",
        dangerouslySetInnerHTML: {
            __html: `(${M.toString()})(${p})`
        }
    });
}), H = (e, i)=>{
    if (O) return;
    let s;
    try {
        s = localStorage.getItem(e) || void 0;
    } catch (u) {}
    return s || i;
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
]);

//# sourceMappingURL=_6ec2a2fc._.js.map