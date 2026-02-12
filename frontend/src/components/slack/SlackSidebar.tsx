import React from 'react';
import {
    Hash,
    MessageSquare,
    Settings,
    Plus,
    ChevronDown,
    MoreHorizontal,
    Bot
} from 'lucide-react';
import { channels, directMessages } from '@/lib/slackData';
import { Avatar } from '@/components/ui/Avatar';
import { useAuth } from '@/contexts/AuthContext';

interface SlackSidebarProps {
    currentChannelId: string;
    onChannelSelect: (id: string) => void;
}

export function SlackSidebar({ currentChannelId, onChannelSelect }: SlackSidebarProps) {
    const { user } = useAuth();
    return (
        <div className="w-64 bg-gray-900 border-r border-gray-800 flex flex-col h-full text-gray-300">
            {/* Workspace Header */}
            <div className="h-14 px-4 flex items-center justify-between border-b border-gray-800 hover:bg-gray-800/50 transition-colors cursor-pointer group">
                <h2 className="font-bold text-white truncate max-w-[160px]">Karyam HQ</h2>
                <div className="p-1 rounded bg-white/10 group-hover:bg-white/20">
                    <ChevronDown className="w-4 h-4" />
                </div>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto py-4 space-y-6 custom-scrollbar">

                {/* Sections: Channels */}
                <div className="px-3">
                    <div className="flex items-center justify-between mb-2 group px-2">
                        <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 group-hover:text-gray-400 transition-colors">Channels</span>
                        <Plus className="w-3 h-3 text-gray-500 hover:text-white cursor-pointer" />
                    </div>
                    <div className="space-y-[1px]">
                        {channels.map(channel => (
                            <button
                                key={channel.id}
                                onClick={() => onChannelSelect(channel.id)}
                                className={`
                  w-full flex items-center px-2 py-1.5 rounded-md text-sm transition-colors group
                  ${currentChannelId === channel.id ? 'bg-blue-700 text-white' : 'hover:bg-gray-800 text-gray-400 hover:text-gray-200'}
                `}
                            >
                                {channel.id === 'karyam-bot' ? (
                                    <Bot className={`w-4 h-4 mr-2 ${currentChannelId === channel.id ? 'text-white' : 'text-purple-400'}`} />
                                ) : (
                                    <Hash className="w-4 h-4 mr-2 opacity-50" />
                                )}
                                <span className={`truncate ${channel.unreadCount ? 'font-bold text-white' : ''}`}>
                                    {channel.name}
                                </span>
                                {channel.unreadCount && (
                                    <span className="ml-auto bg-red-500 text-white text-[10px] px-1.5 rounded-full font-bold">
                                        {channel.unreadCount}
                                    </span>
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Sections: DMs */}
                <div className="px-3">
                    <div className="flex items-center justify-between mb-2 group px-2">
                        <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 group-hover:text-gray-400 transition-colors">Direct Messages</span>
                        <Plus className="w-3 h-3 text-gray-500 hover:text-white cursor-pointer" />
                    </div>
                    <div className="space-y-[1px]">
                        {directMessages.map(dm => (
                            <button
                                key={dm.id}
                                onClick={() => onChannelSelect(dm.id)}
                                className={`
                  w-full flex items-center px-2 py-1.5 rounded-md text-sm transition-colors group
                  ${currentChannelId === dm.id ? 'bg-blue-700 text-white' : 'hover:bg-gray-800 text-gray-400 hover:text-gray-200'}
                `}
                            >
                                <div className="relative mr-2">
                                    <div className="w-4 h-4 rounded bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-[10px] text-white font-bold">
                                        {dm.name[0]}
                                    </div>
                                    <span className="absolute bottom-[-2px] right-[-2px] w-2 h-2 rounded-full border-2 border-gray-900 bg-green-500"></span>
                                </div>
                                <span className={`truncate ${dm.unreadCount ? 'font-bold text-white' : ''}`}>
                                    {dm.name}
                                </span>
                                {dm.unreadCount && (
                                    <span className="ml-auto bg-red-500 text-white text-[10px] px-1.5 rounded-full font-bold">
                                        {dm.unreadCount}
                                    </span>
                                )}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* User Footer */}
            <div className="p-3 bg-gray-900/50 border-t border-gray-800">
                <div className="flex items-center p-2 rounded-md hover:bg-gray-800 transition-colors cursor-pointer">
                    <div className="relative">
                        <Avatar
                            src={user?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'U')}&background=random`}
                            alt={user?.name || 'Me'}
                            size="sm"
                            status="available"
                            className="w-8 h-8 rounded"
                        />
                    </div>
                    <div className="ml-2 flex-col flex overflow-hidden">
                        <span className="text-sm font-bold text-white truncate">{user?.name || 'User'}</span>
                        <span className="text-xs text-gray-500 truncate">Active</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
