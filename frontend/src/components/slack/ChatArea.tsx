import React, { useState } from 'react';
import { Hash, Star, Phone, Info, Smile, Paperclip, Send, Bot, Video, Search } from 'lucide-react';
import { MessageBubble } from './MessageBubble';
import { channels, directMessages, mockMessages } from '@/lib/slackData';

interface ChatAreaProps {
    channelId: string;
}

export function ChatArea({ channelId }: ChatAreaProps) {
    const [inputText, setInputText] = useState('');

    // Resolve channel info
    const channel = channels.find(c => c.id === channelId) || directMessages.find(c => c.id === channelId);
    if (!channel) return <div className="flex-1 flex items-center justify-center">Select a channel</div>;

    const messages = mockMessages[channelId] || [];

    return (
        <div className="flex-1 flex flex-col min-w-0 bg-white dark:bg-gray-900">
            {/* Header */}
            <div className="h-14 px-4 flex items-center justify-between border-b border-gray-200 dark:border-gray-800 shadow-sm shrink-0">
                <div className="flex items-center min-w-0">
                    <div className="font-bold text-gray-900 dark:text-white flex items-center text-lg">
                        {channel.id === 'karyam-bot' ? <Bot className="w-5 h-5 mr-2 text-purple-500" /> : <Hash className="w-5 h-5 mr-1 text-gray-400" />}
                        {channel.name}
                    </div>
                    <button className="ml-2 text-gray-400 hover:text-yellow-400 transition-colors">
                        <Star className="w-4 h-4" />
                    </button>
                </div>

                <div className="flex items-center space-x-4 text-gray-500">
                    {/* For DMs show call/video */}
                    {channel.type === 'dm' && (
                        <>
                            <button className="hover:text-gray-700 dark:hover:text-gray-300"><Phone className="w-5 h-5" /></button>
                            <button className="hover:text-gray-700 dark:hover:text-gray-300"><Video className="w-5 h-5" /></button>
                            <div className="w-px h-6 bg-gray-200 dark:bg-gray-700 mx-2"></div>
                        </>
                    )}
                    <div className="relative hidden sm:block">
                        <Search className="w-4 h-4 absolute left-2 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search..."
                            className="pl-8 pr-4 py-1 text-sm bg-gray-100 dark:bg-gray-800 border-none rounded-md focus:ring-1 focus:ring-gray-400 w-48"
                        />
                    </div>
                    <button className="hover:text-gray-700 dark:hover:text-gray-300"><Info className="w-5 h-5" /></button>
                </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
                {/* Channel Intro */}
                <div className="mb-8 mt-4 px-4 pb-8 border-b border-gray-100 dark:border-gray-800">
                    <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-2xl flex items-center justify-center mb-4">
                        {channel.id === 'karyam-bot' ? <Bot className="w-8 h-8 text-purple-500" /> : <Hash className="w-8 h-8 text-gray-400" />}
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                        Welcome to #{channel.name}!
                    </h1>
                    <p className="text-gray-500">
                        This is the start of the <span className="font-semibold text-gray-700 dark:text-gray-300">#{channel.name}</span> channel.
                    </p>
                </div>

                {messages.map(msg => (
                    <MessageBubble key={msg.id} message={msg} />
                ))}
            </div>

            {/* Input Area */}
            <div className="p-4 pt-2">
                <div className="border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden shadow-sm bg-white dark:bg-gray-800 focus-within:shadow-md focus-within:ring-1 focus-within:ring-gray-300 dark:focus-within:ring-gray-600 transition-all">
                    {/* Toolbar */}
                    <div className="flex items-center gap-1 p-2 bg-gray-50 dark:bg-gray-800/50 border-b border-gray-100 dark:border-gray-700/50 text-gray-500">
                        <button className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded"><span className="font-bold text-xs serif">B</span></button>
                        <button className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded"><span className="italic text-xs serif">I</span></button>
                        <div className="w-px h-4 bg-gray-300 dark:bg-gray-600 mx-1"></div>
                        <button className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded flex items-center gap-1 text-xs">
                            <Paperclip className="w-3 h-3" />
                            <span>Attach</span>
                        </button>
                    </div>

                    <textarea
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        placeholder={`Message #${channel.name}`}
                        className="w-full max-h-60 p-3 bg-transparent border-none focus:ring-0 resize-none min-h-[80px]"
                    />

                    <div className="flex justify-between items-center p-2 bg-transparent">
                        <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800">
                            <Smile className="w-5 h-5" />
                        </button>
                        <button
                            disabled={!inputText.trim()}
                            className={`
                        p-2 rounded-lg transition-all flex items-center gap-2
                        ${inputText.trim() ? 'bg-green-600 text-white shadow-sm hover:bg-green-700' : 'bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed'}
                    `}
                        >
                            <Send className="w-4 h-4" />
                        </button>
                    </div>
                </div>
                <div className="text-center mt-2">
                    <p className="text-[10px] text-gray-400">
                        <strong>Tip:</strong> Type <code className="bg-gray-100 dark:bg-gray-800 px-1 rounded">/</code> for commands
                    </p>
                </div>
            </div>
        </div>
    );
}
