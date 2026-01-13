export interface Message {
    id: string;
    sender: {
        name: string;
        avatar: string;
        status?: 'online' | 'offline' | 'busy';
    };
    content: string;
    timestamp: string;
    type: 'text' | 'system' | 'file';
    reactions?: { emoji: string; count: number }[];
    attachments?: { name: string; type: string; url: string }[];
}

export interface Channel {
    id: string;
    name: string;
    type: 'public' | 'private' | 'dm';
    unreadCount?: number;
    members?: number;
}

export const channels: Channel[] = [
    { id: 'general', name: 'general', type: 'public', members: 24 },
    { id: 'development', name: 'development', type: 'public', unreadCount: 3, members: 12 },
    { id: 'design', name: 'design', type: 'public', members: 8 },
    { id: 'announcements', name: 'announcements', type: 'public' },
    { id: 'karyam-bot', name: 'karyam-bot', type: 'private', unreadCount: 1 },
];

export const directMessages: Channel[] = [
    { id: 'alex', name: 'Alex Chen', type: 'dm', unreadCount: 2 },
    { id: 'maria', name: 'Maria Garcia', type: 'dm' },
    { id: 'james', name: 'James Wilson', type: 'dm' },
];

export const mockMessages: Record<string, Message[]> = {
    general: [
        {
            id: '1',
            sender: { name: 'Maria Garcia', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', status: 'online' },
            content: 'Hey everyone! Just a reminder about the all-hands meeting at 3 PM.',
            timestamp: '10:30 AM',
            type: 'text',
            reactions: [{ emoji: '👍', count: 5 }]
        },
        {
            id: '2',
            sender: { name: 'Alex Chen', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', status: 'busy' },
            content: 'Thanks Maria. I might be a few minutes late.',
            timestamp: '10:32 AM',
            type: 'text'
        }
    ],
    'karyam-bot': [
        {
            id: '101',
            sender: { name: 'Karyam Bot', avatar: '', status: 'online' }, // Bot avatar handled in UI
            content: 'System Update: Weekly productivity report is ready.',
            timestamp: '9:00 AM',
            type: 'system',
            attachments: [{ name: 'report.pdf', type: 'pdf', url: '#' }]
        },
        {
            id: '102',
            sender: { name: 'Karyam Bot', avatar: '', status: 'online' },
            content: 'Task Alert: "Auth System v2" deadline is approaching (2 days left).',
            timestamp: '11:00 AM',
            type: 'system'
        }
    ],
    'development': [
        {
            id: '3',
            sender: { name: 'Alex Chen', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', status: 'busy' },
            content: 'Just pushed the new API endpoints. Can someone review?',
            timestamp: '11:15 AM',
            type: 'text'
        }
    ]
};
