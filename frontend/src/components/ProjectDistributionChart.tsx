import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const data = [
    { name: 'Active', value: 12, color: '#3b82f6' }, // Blue
    { name: 'Completed', value: 18, color: '#10b981' }, // Green
    { name: 'On Hold', value: 4, color: '#f59e0b' }, // Orange
    { name: 'Review', value: 6, color: '#8b5cf6' }, // Purple
];

export function ProjectDistributionChart() {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm flex flex-col items-center justify-center">
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4 self-start">
                Task Distribution
            </h3>
            <div className="w-full h-48 relative">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={50}
                            outerRadius={70}
                            paddingAngle={5}
                            dataKey="value"
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={0} />
                            ))}
                        </Pie>
                        <Tooltip
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            formatter={(value: number) => [`${value} Tasks`, 'Count']}
                        />
                        <Legend
                            verticalAlign="middle"
                            align="right"
                            layout="vertical"
                            iconType="circle"
                            wrapperStyle={{ fontSize: '12px' }}
                        />
                    </PieChart>
                </ResponsiveContainer>
                {/* Center "Smart" Label */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none pr-16">
                    <div className="text-center">
                        <span className="text-2xl font-bold text-gray-900 dark:text-white">40</span>
                        <p className="text-[10px] text-gray-500 uppercase font-bold">Total</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
