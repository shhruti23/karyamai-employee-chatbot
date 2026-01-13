'use client';

import React, { useState } from 'react';
import { MainLayout } from '@/components/MainLayout';
import { WorkstreamSidebar } from '@/components/workstream/WorkstreamSidebar';
import { WorkstreamMainArea } from '@/components/workstream/WorkstreamMainArea';

export default function WorkstreamPage() {
    const [currentView, setCurrentView] = useState('board');
    const [selectedProjectId, setSelectedProjectId] = useState('proj-1');

    return (
        <MainLayout>
            <div className="flex h-full overflow-hidden bg-slate-900">
                {/* Internal Jira-style Sidebar */}
                <WorkstreamSidebar
                    currentView={currentView}
                    onViewChange={setCurrentView}
                    selectedProjectId={selectedProjectId}
                    onProjectChange={setSelectedProjectId}
                />

                {/* Main Content Area */}
                <WorkstreamMainArea
                    view={currentView}
                    projectId={selectedProjectId}
                />
            </div>
        </MainLayout>
    );
}
