'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

interface ProtectedRouteProps {
    children: React.ReactNode;
    allowedRoles?: string[];
    allowedDepartments?: string[];
}

export function ProtectedRoute({
    children,
    allowedRoles,
    allowedDepartments
}: ProtectedRouteProps) {
    const { user, isAuthenticated, isLoading } = useAuth();
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        // Don't do anything while loading
        if (isLoading) return;

        // Redirect to login if not authenticated
        if (!isAuthenticated || !user) {
            router.push('/login');
            return;
        }

        // Check role-based access
        if (allowedRoles && !allowedRoles.includes(user.role)) {
            // Redirect to appropriate dashboard based on role
            if (user.role === 'employee') {
                router.push('/workstream');
            } else if (user.role === 'admin') {
                router.push('/admin');
            } else if (user.role === 'manager') {
                const dept = user.department?.toLowerCase();
                if (dept === 'hr') {
                    router.push('/hr');
                } else if (dept === 'accounts') {
                    router.push('/accounts');
                } else if (dept === 'sales') {
                    router.push('/sales');
                } else {
                    router.push('/');
                }
            }
            return;
        }

        // Check department-based access
        if (allowedDepartments && !allowedDepartments.includes(user.department)) {
            // Redirect to appropriate dashboard
            const dept = user.department?.toLowerCase();
            if (dept === 'hr') {
                router.push('/hr');
            } else if (dept === 'accounts') {
                router.push('/accounts');
            } else if (dept === 'sales') {
                router.push('/sales');
            } else {
                router.push('/');
            }
            return;
        }
    }, [isAuthenticated, user, isLoading, pathname, router, allowedRoles, allowedDepartments]);

    // Prevent back button navigation after logout
    useEffect(() => {
        const handlePopState = () => {
            if (!isAuthenticated) {
                router.push('/login');
            }
        };

        window.addEventListener('popstate', handlePopState);
        return () => window.removeEventListener('popstate', handlePopState);
    }, [isAuthenticated, router]);

    // Show loading state
    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    // Don't render children if not authenticated or authorized
    if (!isAuthenticated || !user) {
        return null;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        return null;
    }

    if (allowedDepartments && !allowedDepartments.includes(user.department)) {
        return null;
    }

    return <>{children}</>;
}
