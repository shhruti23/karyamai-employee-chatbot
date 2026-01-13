import React from 'react';
import { Message } from '@/lib/slackData';
import { Avatar } from '@/components/ui/Avatar';
import { FileText, Bot } from 'lucide-react';

interface MessageBubbleProps {
    message: Message;
    isSystem?: boolean;
}

export function MessageBubble({ message, isSystem }: MessageBubbleProps) {
    if (message.type === 'system') {
        return (
            <div className="flex gap-4 p-1 hover:bg-gray-50 dark:hover:bg-gray-800/50 group border-l-4 border-l-purple-500 pl-4 py-3 bg-purple-50/10 my-2 rounded-r-lg">
                <div className="mt-0.5">
                    <div className="w-9 h-9 rounded bg-purple-600 flex items-center justify-center text-white shadow-sm">
                        <Bot className="w-5 h-5" />
                    </div>
                </div>
                <div className="flex-1">
                    <div className="flex items-baseline gap-2">
                        <span className="font-bold text-purple-600 dark:text-purple-400">{message.sender.name}</span>
                        <span className="text-xs text-gray-400 uppercase tracking-wide">APP</span>
                        <span className="text-xs text-gray-400">{message.timestamp}</span>
                    </div>
                    <p className="text-gray-800 dark:text-gray-200 mt-1">{message.content}</p>
                    {message.attachments && (
                        <div className="mt-2 space-y-1">
                            {message.attachments.map((att, i) => (
                                <div key={i} className="flex items-center gap-2 p-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 max-w-sm">
                                    <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded text-red-600">
                                        <FileText className="w-5 h-5" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="text-sm font-medium truncate text-gray-700 dark:text-gray-300">{att.name}</div>
                                        <div className="text-xs text-gray-400">PDF Document</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        );
    }

    return (
        <div className="flex gap-4 p-2 py-1 hover:bg-gray-50 dark:hover:bg-gray-800/50 group rounded-lg transition-colors">
            <div className="mt-1">
                <Avatar
                    src={message.sender.avatar || ''}
                    alt={message.sender.name}
                    className="w-9 h-9 rounded-md"
                // Fallback for initials handled by Avatar or custom div if Avatar fails empty src
                />
            </div>
            <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-2">
                    <span className="font-bold text-gray-900 dark:text-gray-100">{message.sender.name}</span>
                    <span className="text-xs text-gray-400">{message.timestamp}</span>
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {message.content}
                </p>

                {/* Reactions (Mock) */}
                {message.reactions && (
                    <div className="flex gap-1 mt-1">
                        {message.reactions.map((r, i) => (
                            <button key={i} className="flex items-center gap-1 px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 rounded-full border border-gray-200 dark:border-gray-700 text-xs hover:bg-gray-200 dark:hover:bg-gray-700">
                                <span>{r.emoji}</span>
                                <span className="text-gray-500 font-medium">{r.count}</span>
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

