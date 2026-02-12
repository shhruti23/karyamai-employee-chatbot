'use client';

import React from 'react';
import { MainLayout } from '@/components/MainLayout';

export default function HRLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <MainLayout>
            <div className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-900 transition-colors duration-300 p-6 md:p-8">
                <div className="max-w-7xl mx-auto">
                    {children}
                </div>
            </div>
        </MainLayout>
    );
}
