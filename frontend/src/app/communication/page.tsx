'use client';

import React, { useState } from 'react';
import { MainLayout } from '@/components/MainLayout';
import { SlackSidebar } from '@/components/slack/SlackSidebar';
import { ChatArea } from '@/components/slack/ChatArea';

export default function CommunicationPage() {
    const [currentChannelId, setCurrentChannelId] = useState('general');

    // We use a custom layout wrapper here that mimics MainLayout but might manipulate the sidebar visibility
    // However, since MainLayout has the global app sidebar, we might want to hide it or keep it as the "App Switcher".
    // Users requested a "Full slack environment". Usually this means the Slack Sidebar IS the navigation.
    // For now, I'll nest it inside MainLayout so they can still go back to "Dashboard".

    return (
        <MainLayout>
            <div className="flex h-full overflow-hidden bg-white dark:bg-gray-900">
                {/* Internal Slack Sidebar */}
                <SlackSidebar
                    currentChannelId={currentChannelId}
                    onChannelSelect={setCurrentChannelId}
                />

                {/* Main Chat Area */}
                <ChatArea channelId={currentChannelId} />

                {/* Optional Right Panel (Thread/Context) - Hidden on small screens, can be toggleable */}
                {/* <RightPanel /> */}
            </div>
        </MainLayout>
    );
}
