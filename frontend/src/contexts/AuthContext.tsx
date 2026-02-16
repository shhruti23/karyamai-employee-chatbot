'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { authApi, setAuthToken, removeAuthToken, User as ApiUser } from '@/lib/api';

// Define user roles
export type UserRole = 'manager' | 'employee' | 'admin';

interface User {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    avatar?: string;
    department: string;
    position?: string;
}

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (role: UserRole) => void;
    loginWithPassword: (password: string) => Promise<{ success: boolean; error?: string }>;
    loginWithApi: (password: string) => Promise<{ success: boolean; error?: string }>;
    logout: () => void;
    useApiAuth: boolean;
    setUseApiAuth: (value: boolean) => void;
    updateProfile: (data: Partial<User>) => Promise<{ success: boolean; error?: string }>;
}

import { LoadingScreen } from '@/components/LoadingScreen';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Accounts Team Users with passwords (kept for fallback/demo)
interface AccountsUser extends User {
    password: string;
}

export const ACCOUNTS_USERS: AccountsUser[] = [
    // Admin User
    {
        id: 'admin1',
        name: 'IT Administrator',
        email: 'itadmin@deepsoft.io',
        role: 'admin',
        department: 'Admin',
        position: 'System Administrator',
        avatar: 'https://ui-avatars.com/api/?name=IT+Admin&background=dc2626&color=fff',
        password: 'ABC123'
    },
    // Accounts Team
    {
        id: 'am1',
        name: 'Accounts Manager',
        email: 'accounthead@deepsoft.io',
        role: 'manager',
        department: 'Accounts',
        position: 'Accounts Manager',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
        password: 'AM1'
    },
    {
        id: 'ae1',
        name: 'Accounts Employee 1',
        email: 'employee@deepsoft.io',
        role: 'employee',
        department: 'Accounts',
        position: 'Senior Accountant',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
        password: 'AE1'
    },
    {
        id: 'ae2',
        name: 'Accounts Employee 2',
        email: 'employee2@deepsoft.io',
        role: 'employee',
        department: 'Accounts',
        position: 'Financial Analyst',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
        password: 'AE2'
    },
    {
        id: 'ae3',
        name: 'Accounts Employee 3',
        email: 'employee3@deepsoft.io',
        role: 'employee',
        department: 'Accounts',
        position: 'Accounts Clerk',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
        password: 'AE3'
    },
    // HR Team
    {
        id: 'hrm1',
        name: 'HR Manager',
        email: 'hrmanager@deepsoft.io',
        role: 'manager',
        department: 'HR',
        position: 'HR Director',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop',
        password: 'HRM1'
    },
    {
        id: 'hre1',
        name: 'HR Employee 1',
        email: 'hremployee@deepsoft.io',
        role: 'employee',
        department: 'HR',
        position: 'Recruitment Specialist',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
        password: 'HRE1'
    },
    // Sales Team
    {
        id: 'sales1',
        name: 'Sales Manager',
        email: 'sales@karyam.ai',
        role: 'manager',
        department: 'Sales',
        position: 'Sales Director',
        avatar: 'https://ui-avatars.com/api/?name=Sales+Manager&background=2563eb&color=fff',
        password: 'SALES1'
    }
];

// Legacy mock users for demo (kept for backward compatibility)
const MOCK_USERS: Record<UserRole, User> = {
    admin: ACCOUNTS_USERS[0],  // System Administrator
    manager: ACCOUNTS_USERS[1], // Sarah Connor
    employee: ACCOUNTS_USERS[2], // Alex Chen
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isInitialLoad, setIsInitialLoad] = useState(true);
    const [useApiAuth, setUseApiAuth] = useState(true);

    useEffect(() => {
        // Check for stored user on mount
        const storedUserId = localStorage.getItem('karyam_accounts_user');
        const storedToken = localStorage.getItem('karyam_auth_token');

        if (storedToken && useApiAuth) {
            // Try to validate token with API
            authApi.getMe().then(response => {
                if (response.data) {
                    setUser(response.data as User);
                }
                setIsLoading(false);
                setIsInitialLoad(false);
            }).catch(() => {
                removeAuthToken();
                setIsLoading(false);
                setIsInitialLoad(false);
            });
        } else if (storedUserId) {
            const foundUser = ACCOUNTS_USERS.find(u => u.id === storedUserId);
            if (foundUser) {
                const { password, ...userWithoutPassword } = foundUser;
                setUser(userWithoutPassword);
            }
            setIsLoading(false);
            setIsInitialLoad(false);
        } else {
            setIsLoading(false);
            setIsInitialLoad(false);
        }
    }, [useApiAuth]);

    const login = (role: UserRole) => {
        setIsLoading(true);
        setTimeout(() => {
            const newUser = MOCK_USERS[role];
            setUser(newUser);
            localStorage.setItem('karyam_accounts_user', newUser.id);
            setIsLoading(false);
        }, 500);
    };

    // Original local login (fallback)
    const loginWithPassword = async (password: string): Promise<{ success: boolean; error?: string }> => {
        const upperPassword = password.toUpperCase().trim();
        const foundUser = ACCOUNTS_USERS.find(u => u.password === upperPassword);

        if (foundUser) {
            const { password: _, ...userWithoutPassword } = foundUser;
            setUser(userWithoutPassword);
            localStorage.setItem('karyam_accounts_user', foundUser.id);
            return { success: true };
        }

        return { success: false, error: 'Invalid password. Please try again.' };
    };

    // API-based login
    const loginWithApi = async (password: string): Promise<{ success: boolean; error?: string }> => {
        setIsLoading(true);

        try {
            const response = await authApi.login(password);

            if (response.error) {
                setIsLoading(false);
                return { success: false, error: response.error };
            }

            if (response.data) {
                setAuthToken(response.data.access_token);
                setUser(response.data.user as User);
                localStorage.setItem('karyam_accounts_user', response.data.user.id);
                setIsLoading(false);
                return { success: true };
            }

            setIsLoading(false);
            return { success: false, error: 'Unknown error occurred' };
        } catch (error) {
            setIsLoading(false);
            // Fallback to local auth if API is not available
            console.warn('API login failed, falling back to local auth');
            return loginWithPassword(password);
        }
    };

    const updateProfile = async (data: Partial<User>): Promise<{ success: boolean; error?: string }> => {
        try {
            const response = await authApi.updateMe(data);
            if (response.data) {
                setUser(response.data as User);
                return { success: true };
            }
            return { success: false, error: response.error };
        } catch (error) {
            return { success: false, error: 'Failed to update profile' };
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('karyam_accounts_user');
        localStorage.removeItem('karyam_demo_role');
        removeAuthToken();

        // Optionally call API logout
        if (useApiAuth) {
            authApi.logout().catch(console.error);
        }

        // Clear browser history to prevent back button access
        // This replaces current history entry with login page
        if (typeof window !== 'undefined') {
            window.history.pushState(null, '', '/login');
            window.history.replaceState(null, '', '/login');
        }
    };

    // Show loading screen during initial app load
    if (isInitialLoad) {
        return <LoadingScreen message="Initializing..." />;
    }

    return (
        <AuthContext.Provider value={{
            user,
            isAuthenticated: !!user,
            isLoading,
            login,
            loginWithPassword,
            loginWithApi,
            logout,
            useApiAuth,
            setUseApiAuth,
            updateProfile
        }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}

// Export accounts users for dashboards
export const getAccountsTeam = () => ACCOUNTS_USERS.map(({ password, ...user }) => user);
