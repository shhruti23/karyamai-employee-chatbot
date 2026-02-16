import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '../components/ThemeProvider';
import { WorkstreamProvider } from '../contexts/WorkstreamContext';
import { WorkstreamStateProvider } from '../contexts/WorkstreamStateContext';
import { AuthProvider } from '../contexts/AuthContext';
import { FinanceProvider } from '../contexts/FinanceContext';
import { AIChatbot } from '../components/AIChatbot';

export const metadata: Metadata = {
    title: 'Karyam.ai Dashboard',
    description: 'AI-Powered Manager Dashboard',
    icons: {
        icon: '/favicon.svg',
        apple: '/logo_png.jpg',
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body>
                <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
                    <AuthProvider>
                        <FinanceProvider>
                            <WorkstreamStateProvider>
                                <WorkstreamProvider>
                                    {children}
                                    <AIChatbot />
                                </WorkstreamProvider>
                            </WorkstreamStateProvider>
                        </FinanceProvider>
                    </AuthProvider>
                </ThemeProvider>
            </body>
        </html>
    );
}

