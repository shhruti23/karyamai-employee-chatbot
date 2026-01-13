import React from 'react';
import { AlertCard } from './AlertCard';
import { Sparkles, TrendingUp, Users } from 'lucide-react';
import type { Alert } from '../types/dashboard';
const mockAlerts: Alert[] = [{
  id: '1',
  type: 'delay',
  severity: 'critical',
  message: 'Database migration script is 2 days overdue',
  timestamp: '10 mins ago',
  employeeId: '4'
}, {
  id: '2',
  type: 'overload',
  severity: 'warning',
  message: 'Emma Thompson has 95% workload - consider redistribution',
  timestamp: '1 hour ago',
  employeeId: '6'
}, {
  id: '3',
  type: 'risk',
  severity: 'warning',
  message: 'Dashboard mockups at risk of missing deadline',
  timestamp: '2 hours ago',
  employeeId: '2'
}, {
  id: '4',
  type: 'attendance',
  severity: 'info',
  message: 'David Kim is on scheduled leave today',
  timestamp: '3 hours ago',
  employeeId: '5'
}];
export function InsightsPanel() {
  return <div className="bg-gray-50 border-l border-gray-200 w-96 flex flex-col overflow-y-auto">
      {/* AI Alerts */}
      <div className="p-4 bg-white border-b border-gray-200">
        <div className="flex items-center space-x-2 mb-4">
          <Sparkles className="w-5 h-5 text-blue-600" />
          <h3 className="font-semibold text-gray-900">AI Insights & Alerts</h3>
        </div>
        <div className="space-y-3">
          {mockAlerts.map(alert => <AlertCard key={alert.id} alert={alert} />)}
        </div>
      </div>

      {/* Workload Risk Summary */}
      <div className="p-4 bg-white border-b border-gray-200">
        <div className="flex items-center space-x-2 mb-4">
          <Users className="w-5 h-5 text-orange-600" />
          <h3 className="font-semibold text-gray-900">Workload Risk Summary</h3>
        </div>
        <div className="space-y-3">
          <div className="bg-red-50 border border-red-200 rounded-lg p-3">
            <p className="text-sm font-medium text-gray-900 mb-1">
              High Risk Employees
            </p>
            <p className="text-xs text-gray-600">
              Emma Thompson (95% workload)
            </p>
          </div>
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
            <p className="text-sm font-medium text-gray-900 mb-1">
              Moderate Risk
            </p>
            <p className="text-xs text-gray-600">Maria Garcia (85% workload)</p>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-lg p-3">
            <p className="text-sm font-medium text-gray-900 mb-1">
              Healthy Workload
            </p>
            <p className="text-xs text-gray-600">
              4 employees under 70% capacity
            </p>
          </div>
        </div>
      </div>

      {/* AI Performance Summary */}
      <div className="p-4 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="flex items-center space-x-2 mb-4">
          <TrendingUp className="w-5 h-5 text-blue-600" />
          <h3 className="font-semibold text-gray-900">
            AI Performance Summary
          </h3>
        </div>
        <div className="bg-white bg-opacity-60 backdrop-blur-sm rounded-lg p-4 border border-blue-100">
          <p className="text-sm text-gray-700 leading-relaxed">
            <strong className="text-gray-900">This week:</strong> Team
            productivity increased by 5% compared to last week. The main delay
            factor is blocked tasks in Infrastructure project. Overall team
            utilization is healthy at 82%, with 3 employees available for new
            assignments.
          </p>
        </div>
      </div>
    </div>;
}