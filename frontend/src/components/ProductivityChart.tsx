import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useWorkstream } from '../contexts/WorkstreamContext';

export function ProductivityChart() {
  const { productivityHistory } = useWorkstream();

  return <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
    <h3 className="font-semibold text-gray-900 mb-4">
      Team Productivity Over Time
    </h3>
    <div className="h-64 min-w-[500px]">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={productivityHistory}>
          <defs>
            <linearGradient id="productivityGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
          <XAxis dataKey="date" stroke="#6B7280" style={{
            fontSize: '12px'
          }} />
          <YAxis stroke="#6B7280" style={{
            fontSize: '12px'
          }} domain={[0, 100]} ticks={[0, 25, 50, 75, 100]} />
          <Tooltip contentStyle={{
            backgroundColor: 'white',
            border: '1px solid #E5E7EB',
            borderRadius: '8px',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
          }} />
          <Area type="monotone" dataKey="productivity" stroke="#3B82F6" strokeWidth={3} fill="url(#productivityGradient)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  </div>;
}