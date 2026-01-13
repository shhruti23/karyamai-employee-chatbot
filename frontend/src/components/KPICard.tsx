import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { motion } from 'framer-motion';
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
  color,
  onClick
}: KPICardProps & { onClick?: () => void }) {
  return <motion.div
    onClick={onClick}
    whileHover={{ y: -4, scale: 1.02 }}
    className={`relative overflow-hidden bg-gradient-to-br ${color} rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-white/20 dark:border-white/5 ${onClick ? 'cursor-pointer' : ''}`}>
    <div className="absolute top-0 right-0 p-4 opacity-10 scale-150 transform translate-x-1/4 -translate-y-1/4 pointer-events-none">
      {icon}
    </div>

    <div className="relative z-10 flex items-start justify-between">
      <div className="flex-1">
        <p className="text-sm font-semibold text-gray-700 dark:text-gray-800 mb-2 tracking-wide uppercase opacity-80">{label}</p>
        <p className="text-4xl font-extrabold text-gray-900 dark:text-gray-900 tracking-tight">{value}</p>
        {trend !== undefined && <div className={`flex items-center mt-3 text-sm font-bold ${trend >= 0 ? 'text-green-700 dark:text-green-800' : 'text-red-700 dark:text-red-800'} bg-white/40 dark:bg-black/10 inline-flex px-2 py-1 rounded-lg backdrop-blur-sm`}>
          {trend >= 0 ? <TrendingUp className="w-4 h-4 mr-1" /> : <TrendingDown className="w-4 h-4 mr-1" />}
          <span>{Math.abs(trend)}%</span>
        </div>}
      </div>
      <div className="bg-white/60 dark:bg-white/20 p-3 rounded-xl shadow-sm backdrop-blur-md text-gray-800 dark:text-gray-900">{icon}</div>
    </div>
  </motion.div>;
}