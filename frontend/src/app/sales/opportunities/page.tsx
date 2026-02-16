'use client';

import React from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { motion } from 'framer-motion';
import { Plus, MoreHorizontal, DollarSign } from 'lucide-react';

// Use strict mode compatible DND
// Since react-beautiful-dnd has issues with React 18 strict mode, we might need a workaround or specific setup
// For simplicity in this demo, we'll create a static Kanban board first, 
// as integrating full DnD might require disabling StructMode or using a different library like dnd-kit.
// We will render columns statically for now to ensure stability.

const columns = [
    {
        id: 'new',
        title: 'New Opportunity',
        color: 'border-blue-500',
        items: [
            { id: '1', title: 'Enterprise License - TechCorp', value: '$50,000', company: 'TechCorp', priority: 'High', date: '2 days ago' },
            { id: '2', title: 'Consulting Project', value: '$15,000', company: 'StartUp Inc', priority: 'Medium', date: '5 days ago' }
        ]
    },
    {
        id: 'qualification',
        title: 'Qualification',
        color: 'border-yellow-500',
        items: [
            { id: '3', title: 'Custom Module Dev', value: '$25,000', company: 'Global Ind', priority: 'High', date: '1 week ago' }
        ]
    },
    {
        id: 'proposal',
        title: 'Proposal',
        color: 'border-purple-500',
        items: [
            { id: '4', title: 'Annual Contract Renewal', value: '$120,000', company: 'MegaCorp', priority: 'Critical', date: '3 days ago' }
        ]
    },
    {
        id: 'negotiation',
        title: 'Negotiation',
        color: 'border-orange-500',
        items: [
            { id: '5', title: 'Pilot Program', value: '$10,000', company: 'Innovate LLC', priority: 'Low', date: '2 weeks ago' }
        ]
    },
    {
        id: 'closed',
        title: 'Closed Won',
        color: 'border-green-500',
        items: [
            { id: '6', title: 'Q1 Service Pack', value: '$5,000', company: 'Alpha Agency', priority: 'Low', date: '1 month ago' }
        ]
    }
];

export default function OpportunitiesPage() {
    return (
        <div className="p-6 h-[calc(100vh-4rem)] flex flex-col">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Opportunities Pipeline</h1>
                    <p className="text-gray-500 dark:text-gray-400">Manage your deals through stages</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors">
                    <Plus className="w-5 h-5" />
                    New Opportunity
                </button>
            </div>

            <div className="flex gap-6 overflow-x-auto pb-4 h-full">
                {columns.map((column) => (
                    <div key={column.id} className="min-w-[300px] flex flex-col h-full">
                        <div className={`p-4 bg-gray-50 dark:bg-gray-800 rounded-t-xl border-t-4 ${column.color} shadow-sm`}>
                            <div className="flex justify-between items-center mb-2">
                                <h3 className="font-semibold text-gray-900 dark:text-white">{column.title}</h3>
                                <span className="bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs px-2 py-1 rounded-full">
                                    {column.items.length}
                                </span>
                            </div>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                                Total: ${column.items.reduce((acc, item) => acc + parseInt(item.value.replace(/[^0-9]/g, '')), 0).toLocaleString()}
                            </p>
                        </div>

                        <div className="flex-1 bg-gray-100/50 dark:bg-gray-900/50 p-3 rounded-b-xl space-y-3 overflow-y-auto">
                            {column.items.map((item) => (
                                <motion.div
                                    key={item.id}
                                    layoutId={item.id}
                                    whileHover={{ y: -2, boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)" }}
                                    className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm cursor-pointer group"
                                >
                                    <div className="flex justify-between items-start mb-2">
                                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wide ${item.priority === 'Critical' ? 'bg-red-100 text-red-700' :
                                                item.priority === 'High' ? 'bg-orange-100 text-orange-700' :
                                                    item.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                                                        'bg-green-100 text-green-700'
                                            }`}>
                                            {item.priority}
                                        </span>
                                        <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                                            <MoreHorizontal className="w-4 h-4 text-gray-400" />
                                        </button>
                                    </div>
                                    <h4 className="font-medium text-gray-900 dark:text-white mb-1 line-clamp-2">{item.title}</h4>
                                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">{item.company}</p>

                                    <div className="flex items-center justify-between text-sm">
                                        <div className="flex items-center text-gray-900 dark:text-white font-semibold">
                                            <DollarSign className="w-3 h-3 text-gray-400 mr-1" />
                                            {item.value.replace('$', '')}
                                        </div>
                                        <span className="text-xs text-gray-400">{item.date}</span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
