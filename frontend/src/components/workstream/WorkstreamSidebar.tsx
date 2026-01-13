'use client';

import React from 'react';
import {
    LayoutGrid,
    ListTodo,
    Layers,
    Target,
    User,
    Settings,
    Plus,
    ChevronDown,
    ChevronRight,
    Rocket,
    FolderKanban,
    BarChart3,
    Users
} from 'lucide-react';
import { projects, sprints, epics } from '@/lib/workstreamData';

interface WorkstreamSidebarProps {
    currentView: string;
    onViewChange: (view: string) => void;
    selectedProjectId: string;
    onProjectChange: (id: string) => void;
}

export function WorkstreamSidebar({
    currentView,
    onViewChange,
    selectedProjectId,
    onProjectChange
}: WorkstreamSidebarProps) {
    const [isProjectsOpen, setIsProjectsOpen] = React.useState(true);
    const [isSprintsOpen, setIsSprintsOpen] = React.useState(true);

    const selectedProject = projects.find(p => p.id === selectedProjectId);
    const projectSprints = sprints.filter(s => s.projectId === selectedProjectId);
    const projectEpics = epics.filter(e => e.projectId === selectedProjectId);

    const navItems = [
        { id: 'board', label: 'Board', icon: LayoutGrid },
        { id: 'backlog', label: 'Backlog', icon: ListTodo },
        { id: 'sprints', label: 'Active Sprint', icon: Rocket },
        { id: 'epics', label: 'Epics', icon: Layers },
        { id: 'my-tasks', label: 'My Tasks', icon: User },
        { id: 'manager', label: 'Manager View', icon: Users },
        { id: 'reports', label: 'Reports', icon: BarChart3 },
    ];

    return (
        <div className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col h-full text-slate-300">
            {/* Project Header */}
            <div className="h-14 px-4 flex items-center justify-between border-b border-slate-800 bg-slate-900/80">
                <div className="flex items-center space-x-2">
                    <div
                        className="w-8 h-8 rounded flex items-center justify-center text-white text-sm font-bold"
                        style={{ backgroundColor: selectedProject?.color || '#3B82F6' }}
                    >
                        {selectedProject?.key?.substring(0, 2) || 'WS'}
                    </div>
                    <div className="flex flex-col">
                        <span className="text-sm font-semibold text-white truncate max-w-[140px]">
                            {selectedProject?.name || 'Workstream'}
                        </span>
                        <span className="text-[10px] text-slate-500 uppercase">Software project</span>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <div className="flex-1 overflow-y-auto py-4 space-y-1 custom-scrollbar">
                {/* Main Nav Items */}
                <div className="px-3 space-y-[2px]">
                    {navItems.map(item => (
                        <button
                            key={item.id}
                            onClick={() => onViewChange(item.id)}
                            className={`
                                w-full flex items-center px-3 py-2 rounded-md text-sm transition-colors group
                                ${currentView === item.id
                                    ? 'bg-blue-600 text-white'
                                    : 'hover:bg-slate-800 text-slate-400 hover:text-slate-200'
                                }
                            `}
                        >
                            <item.icon className={`w-4 h-4 mr-3 ${currentView === item.id ? 'text-white' : 'text-slate-500'}`} />
                            <span>{item.label}</span>
                        </button>
                    ))}
                </div>

                {/* Divider */}
                <div className="my-4 mx-3 border-t border-slate-800" />

                {/* Projects Section */}
                <div className="px-3">
                    <button
                        onClick={() => setIsProjectsOpen(!isProjectsOpen)}
                        className="w-full flex items-center justify-between px-2 py-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 hover:text-slate-400 transition-colors"
                    >
                        <span>Projects</span>
                        {isProjectsOpen ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                    </button>
                    {isProjectsOpen && (
                        <div className="mt-1 space-y-[2px]">
                            {projects.map(project => (
                                <button
                                    key={project.id}
                                    onClick={() => onProjectChange(project.id)}
                                    className={`
                                        w-full flex items-center px-2 py-1.5 rounded-md text-sm transition-colors
                                        ${selectedProjectId === project.id
                                            ? 'bg-slate-800 text-white'
                                            : 'hover:bg-slate-800/50 text-slate-400 hover:text-slate-300'
                                        }
                                    `}
                                >
                                    <div
                                        className="w-3 h-3 rounded-sm mr-2"
                                        style={{ backgroundColor: project.color }}
                                    />
                                    <span className="truncate">{project.name}</span>
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Sprints Section */}
                <div className="px-3 mt-4">
                    <button
                        onClick={() => setIsSprintsOpen(!isSprintsOpen)}
                        className="w-full flex items-center justify-between px-2 py-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 hover:text-slate-400 transition-colors"
                    >
                        <span>Sprints</span>
                        {isSprintsOpen ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                    </button>
                    {isSprintsOpen && (
                        <div className="mt-1 space-y-[2px]">
                            {projectSprints.map(sprint => (
                                <button
                                    key={sprint.id}
                                    className={`
                                        w-full flex items-center px-2 py-1.5 rounded-md text-sm transition-colors
                                        hover:bg-slate-800/50 text-slate-400 hover:text-slate-300
                                    `}
                                >
                                    <Rocket className={`w-3 h-3 mr-2 ${sprint.status === 'active' ? 'text-green-400' : 'text-slate-500'}`} />
                                    <span className="truncate">{sprint.name}</span>
                                    {sprint.status === 'active' && (
                                        <span className="ml-auto text-[10px] px-1.5 py-0.5 bg-green-500/20 text-green-400 rounded">Active</span>
                                    )}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* User Footer */}
            <div className="p-3 bg-slate-900/50 border-t border-slate-800">
                <button className="w-full flex items-center p-2 rounded-md hover:bg-slate-800 transition-colors">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-sm font-bold">
                        JD
                    </div>
                    <div className="ml-2 flex flex-col items-start overflow-hidden">
                        <span className="text-sm font-semibold text-white truncate">John Doe</span>
                        <span className="text-xs text-slate-500 truncate">Engineering Manager</span>
                    </div>
                </button>
            </div>
        </div>
    );
}
