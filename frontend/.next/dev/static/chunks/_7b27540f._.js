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
    "AuthProvider",
    ()=>AuthProvider,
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
    _s();
    const [user, setUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AuthProvider.useEffect": ()=>{
            // Simulate checking local storage or session on mount
            const storedRole = localStorage.getItem('karyam_demo_role');
            if (storedRole && MOCK_USERS[storedRole]) {
                setUser(MOCK_USERS[storedRole]);
            } else {
                // Default to manager for first-time visit acting as "demo"
                setUser(MOCK_USERS['manager']);
            }
            setIsLoading(false);
        }
    }["AuthProvider.useEffect"], []);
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AuthContext.Provider, {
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
var _c;
__turbopack_context__.k.register(_c, "AuthProvider");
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

//# sourceMappingURL=_7b27540f._.js.map