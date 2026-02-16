'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { ProtectedRoute } from '@/components/ProtectedRoute';

function AccountsRedirectContent() {
    const router = useRouter();
    const { user } = useAuth();

    useEffect(() => {
        if (!user) return;

        // Only allow Accounts department
        if (user.department !== 'Accounts' && user.role !== 'admin') {
            // Redirect to appropriate dashboard
            const dept = user.department?.toLowerCase();
            if (dept === 'hr') {
                router.push('/hr');
            } else if (dept === 'sales') {
                router.push('/sales');
            } else {
                router.push('/');
            }
            return;
        }

        // Redirect based on role within Accounts
        if (user.role === 'manager') {
            router.push('/accounts/manager');
        } else {
            router.push('/accounts/employee');
        }
    }, [user, router]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
            <div className="flex flex-col items-center space-y-4">
                <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-gray-400 text-sm">Redirecting to your dashboard...</p>
            </div>
        </div>
    );
}

export default function AccountsRedirect() {
    return (
        <ProtectedRoute>
            <AccountsRedirectContent />
        </ProtectedRoute>
    );
}
