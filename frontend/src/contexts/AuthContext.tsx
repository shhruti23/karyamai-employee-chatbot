'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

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
    loginWithPassword: (password: string) => { success: boolean; error?: string };
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Accounts Team Users with passwords
interface AccountsUser extends User {
    password: string;
}

export const ACCOUNTS_USERS: AccountsUser[] = [
    {
        id: 'am1',
        name: 'Sarah Connor',
        email: 'sarah.connor@karyam.ai',
        role: 'manager',
        department: 'Accounts',
        position: 'Accounts Manager',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
        password: 'AM1'
    },
    {
        id: 'ae1',
        name: 'Alex Chen',
        email: 'alex.chen@karyam.ai',
        role: 'employee',
        department: 'Accounts',
        position: 'Senior Accountant',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
        password: 'AE1'
    },
    {
        id: 'ae2',
        name: 'Maria Garcia',
        email: 'maria.garcia@karyam.ai',
        role: 'employee',
        department: 'Accounts',
        position: 'Financial Analyst',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
        password: 'AE2'
    },
    {
        id: 'ae3',
        name: 'James Wilson',
        email: 'james.wilson@karyam.ai',
        role: 'employee',
        department: 'Accounts',
        position: 'Accounts Clerk',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
        password: 'AE3'
    },
    // HR Team
    {
        id: 'hrm1',
        name: 'Emily Blunt',
        email: 'emily.blunt@karyam.ai',
        role: 'manager',
        department: 'HR',
        position: 'HR Director',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop',
        password: 'HRM1'
    },
    {
        id: 'hre1',
        name: 'John Krasinski',
        email: 'john.krasinski@karyam.ai',
        role: 'employee',
        department: 'HR',
        position: 'Recruitment Specialist',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
        password: 'HRE1'
    },
    {
        id: 'hre2',
        name: 'Jenna Fischer',
        email: 'jenna.fischer@karyam.ai',
        role: 'employee',
        department: 'HR',
        position: 'HR Generalist',
        avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop',
        password: 'HRE2'
    }
];

// Legacy mock users for demo (kept for backward compatibility)
const MOCK_USERS: Record<UserRole, User> = {
    manager: ACCOUNTS_USERS[0],
    employee: ACCOUNTS_USERS[1],
    admin: {
        id: 'a1',
        name: 'Admin User',
        email: 'admin@karyam.ai',
        role: 'admin',
        department: 'IT',
        avatar: 'https://ui-avatars.com/api/?name=Admin+User&background=000&color=fff'
    }
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Check for stored user on mount
        const storedUserId = localStorage.getItem('karyam_accounts_user');
        if (storedUserId) {
            const foundUser = ACCOUNTS_USERS.find(u => u.id === storedUserId);
            if (foundUser) {
                const { password, ...userWithoutPassword } = foundUser;
                setUser(userWithoutPassword);
            }
        }
        setIsLoading(false);
    }, []);

    const login = (role: UserRole) => {
        setIsLoading(true);
        setTimeout(() => {
            const newUser = MOCK_USERS[role];
            setUser(newUser);
            localStorage.setItem('karyam_accounts_user', newUser.id);
            setIsLoading(false);
        }, 500);
    };

    const loginWithPassword = (password: string): { success: boolean; error?: string } => {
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

    const logout = () => {
        setUser(null);
        localStorage.removeItem('karyam_accounts_user');
        localStorage.removeItem('karyam_demo_role');
    };

    return (
        <AuthContext.Provider value={{ user, isAuthenticated: !!user, isLoading, login, loginWithPassword, logout }}>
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
