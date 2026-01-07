import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
interface KPICardProps {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: number;
  color: string;
}
export function KPICard({
  label,
  value,
  icon,
  trend,
  color
}: KPICardProps) {
  return <div className={`bg-gradient-to-br ${color} rounded-xl p-5 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 mb-1">{label}</p>
          <p className="text-3xl font-bold text-gray-900">{value}</p>
          {trend !== undefined && <div className={`flex items-center mt-2 text-sm ${trend >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {trend >= 0 ? <TrendingUp className="w-4 h-4 mr-1" /> : <TrendingDown className="w-4 h-4 mr-1" />}
              <span className="font-medium">{Math.abs(trend)}%</span>
            </div>}
        </div>
        <div className="bg-white bg-opacity-50 p-3 rounded-lg">{icon}</div>
      </div>
    </div>;
}