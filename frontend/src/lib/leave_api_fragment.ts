
// ============== LEAVE API ==============
import { apiRequest, ApiResponse } from './api';

export interface LeaveRequest {
    id: string;
    employee_id: string;
    employee_name: string;
    manager_id?: string;
    start_date: string;
    end_date: string;
    leave_type: string;
    reason?: string;
    status: 'pending' | 'approved' | 'rejected';
    created_at: string;
    updated_at: string;
    approved_by?: string;
    approved_at?: string;
}

export const leaveApi = {
    create: async (data: { start_date: string; end_date: string; leave_type: string; reason: string }): Promise<ApiResponse<LeaveRequest>> => {
        return apiRequest<LeaveRequest>('/leaves', {
            method: 'POST',
            body: data
        });
    },

    getMyLeaves: async (): Promise<ApiResponse<LeaveRequest[]>> => {
        return apiRequest<LeaveRequest[]>('/leaves');
    },

    getTeamLeaves: async (): Promise<ApiResponse<LeaveRequest[]>> => {
        return apiRequest<LeaveRequest[]>('/leaves/team');
    },

    getHRApprovedLeaves: async (): Promise<ApiResponse<LeaveRequest[]>> => {
        return apiRequest<LeaveRequest[]>('/leaves/hr/all');
    },

    approve: async (id: string): Promise<ApiResponse<LeaveRequest>> => {
        return apiRequest<LeaveRequest>(`/leaves/${id}/approve`, {
            method: 'PUT'
        });
    },

    reject: async (id: string): Promise<ApiResponse<LeaveRequest>> => {
        return apiRequest<LeaveRequest>(`/leaves/${id}/reject`, {
            method: 'PUT'
        });
    }
};
