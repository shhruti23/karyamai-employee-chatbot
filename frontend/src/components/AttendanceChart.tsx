import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
const mockData = [{
  name: 'Alex',
  attendance: 98
}, {
  name: 'Maria',
  attendance: 95
}, {
  name: 'James',
  attendance: 92
}, {
  name: 'Priya',
  attendance: 100
}, {
  name: 'David',
  attendance: 88
}, {
  name: 'Emma',
  attendance: 97
}];
const getColor = (value: number) => {
  if (value >= 95) return '#10B981';
  if (value >= 85) return '#F59E0B';
  return '#EF4444';
};
export function AttendanceChart() {
  return <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
    <h3 className="font-semibold text-gray-900 mb-4">
      Employee Attendance Trends
    </h3>
    <div className="h-64 min-w-[500px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={mockData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
          <XAxis dataKey="name" stroke="#6B7280" style={{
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
          }} formatter={(value: number) => [`${value}%`, 'Attendance']} />
          <Bar dataKey="attendance" radius={[8, 8, 0, 0]}>
            {mockData.map((entry, index) => <Cell key={`cell-${index}`} fill={getColor(entry.attendance)} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  </div>;
}