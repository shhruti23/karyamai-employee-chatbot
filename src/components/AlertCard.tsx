import React from 'react';
import { AlertTriangle, AlertCircle, Info, Clock } from 'lucide-react';
import type { Alert } from '../types/dashboard';
interface AlertCardProps {
  alert: Alert;
}
export function AlertCard({
  alert
}: AlertCardProps) {
  const severityConfig = {
    info: {
      icon: Info,
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      iconColor: 'text-blue-600'
    },
    warning: {
      icon: AlertTriangle,
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200',
      iconColor: 'text-orange-600'
    },
    critical: {
      icon: AlertCircle,
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
      iconColor: 'text-red-600'
    }
  };
  const config = severityConfig[alert.severity];
  const Icon = config.icon;
  return <div className={`${config.bgColor} border ${config.borderColor} rounded-lg p-4 hover:shadow-md transition-all duration-200`}>
      <div className="flex items-start space-x-3">
        <div className={`${config.iconColor} mt-0.5`}>
          <Icon className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-gray-900 mb-1">
            {alert.message}
          </p>
          <div className="flex items-center text-xs text-gray-500">
            <Clock className="w-3 h-3 mr-1" />
            <span>{alert.timestamp}</span>
          </div>
        </div>
      </div>
    </div>;
}