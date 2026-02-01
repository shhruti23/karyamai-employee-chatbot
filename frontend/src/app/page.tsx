'use client';

import { MainLayout } from '@/components/MainLayout';
import { DashboardLayout } from '@/components/DashboardLayout';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function Home() {
    const { user, isLoading, isAuthenticated } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!isLoading) {
            // Redirect unauthenticated users to landing page
            if (!isAuthenticated || !user) {
                window.location.href = 'http://localhost:5173';
                return;
            }

            // Redirect employees to workstream
            if (user.role === 'employee') {
                router.push('/workstream');
            }
            // Managers stay here (Manager Dashboard)
        }
    }, [user, isLoading, isAuthenticated, router]);

    // Show loading while checking auth
    if (isLoading || !isAuthenticated) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <MainLayout>
            <DashboardLayout />
        </MainLayout>
    );
}
