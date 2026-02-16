'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { ProtectedRoute } from '@/components/ProtectedRoute';

function HRPageContent() {
    const { user } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!user) return;

        // Only allow HR department
        if (user.department !== 'HR' && user.role !== 'admin') {
            // Redirect to appropriate dashboard
            const dept = user.department?.toLowerCase();
            if (dept === 'accounts') {
                router.push('/accounts');
            } else if (dept === 'sales') {
                router.push('/sales');
            } else {
                router.push('/');
            }
            return;
        }

        // Redirect based on role within HR
        if (user.role === 'manager') {
            router.push('/hr/dashboard');
        } else {
            router.push('/hr/employee-dashboard');
        }
    }, [user, router]);

    return (
        <div className="flex items-center justify-center min-h-screen">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
    );
}

export default function HRPage() {
    return (
        <ProtectedRoute>
            <HRPageContent />
        </ProtectedRoute>
    );
}
