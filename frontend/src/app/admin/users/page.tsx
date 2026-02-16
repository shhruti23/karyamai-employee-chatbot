'use client';

import React, { useState, useEffect } from 'react';
import { MainLayout } from '@/components/MainLayout';
import { useAuth } from '@/contexts/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Users, Plus, Search, Filter, MoreHorizontal,
    Eye, Edit, Trash2, X, Check, AlertTriangle,
    ChevronLeft, ChevronRight, Download, Upload, Shield, Camera
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface User {
    id: string;
    name: string;
    email: string;
    role: string;
    department: string;
    position?: string;
    avatar?: string;
    manager_id?: string;
    manager_name?: string;
    phone?: string;
}

interface NewUser {
    name: string;
    email: string;
    phone: string;
    role: 'admin' | 'manager' | 'employee';
    department: string;
    position: string;
    manager_id?: string;
    avatar?: string;
}

export default function AdminUsersPage() {
    // API Configuration
    const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
    const { user } = useAuth();
    const router = useRouter();
    const [users, setUsers] = useState<User[]>([]);
    const [managers, setManagers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedRole, setSelectedRole] = useState<string>('all');
    const [selectedDepartment, setSelectedDepartment] = useState<string>('all');
    const [showAddModal, setShowAddModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [selectedUser, setSelectedUser] = useState<User | null>(null);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const [newUser, setNewUser] = useState<NewUser>({
        name: '',
        email: '',
        phone: '',
        role: 'employee',
        department: '',
        position: '',
        manager_id: '',
        avatar: ''
    });

    const [uploadingAvatar, setUploadingAvatar] = useState(false);
    const [avatarPreview, setAvatarPreview] = useState<string>('');

    const departments = ['Admin', 'HR', 'Accounts', 'Finance', 'Engineering', 'Design', 'Marketing', 'Sales', 'IT', 'Support'];

    useEffect(() => {
        if (user && user.role !== 'admin') {
            router.push('/login');
            return;
        }
        fetchUsers();
        fetchManagers();
    }, [user, router]);

    const fetchUsers = async () => {
        try {
            const token = localStorage.getItem('karyam_auth_token');
            const response = await fetch(`${API_BASE_URL}/admin/users`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            if (response.ok) {
                const data = await response.json();
                setUsers(data);
            }
        } catch (error) {
            console.error('Error fetching users:', error);
        } finally {
            setLoading(false);
        }
    };

    const fetchManagers = async () => {
        try {
            const token = localStorage.getItem('karyam_auth_token');
            // Fetch users with role 'manager' or 'admin' 
            const response = await fetch(`${API_BASE_URL}/admin/users?role=manager`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            if (response.ok) {
                const data = await response.json();
                // Also fetch admins as potential managers if needed, for simplicity using managers
                // Could be improved to fetch all and filter
                setManagers(data);
            }
        } catch (error) {
            console.error('Error fetching managers:', error);
        }
    };

    const handleAvatarUpload = async (file: File, isEditMode: boolean = false) => {
        if (!file) return;

        // Helper to set error based on mode
        const handleError = (msg: string) => {
            if (isEditMode) {
                setError(msg);
            } else {
                setErrors({ general: msg });
            }
        };

        // Validate file type
        if (!file.type.startsWith('image/')) {
            handleError('Please upload an image file');
            return;
        }

        // Validate file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            handleError('Image size should be less than 5MB');
            return;
        }

        setUploadingAvatar(true);
        if (isEditMode) setError(null);
        else setErrors({});

        try {
            const token = localStorage.getItem('karyam_auth_token');

            if (!token) {
                handleError('Please log in again to upload avatar');
                setUploadingAvatar(false);
                return;
            }

            const formData = new FormData();
            formData.append('file', file);

            const response = await fetch(`${API_BASE_URL}/upload/avatar`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                body: formData
            });

            if (response.ok) {
                const data = await response.json();
                const avatarUrl = data.url || data.file_url;

                // Update preview
                setAvatarPreview(avatarUrl);

                // Update the appropriate user object
                if (isEditMode && selectedUser) {
                    setSelectedUser({ ...selectedUser, avatar: avatarUrl });
                } else {
                    setNewUser({ ...newUser, avatar: avatarUrl });
                }
            } else {
                // Try to get error message from response
                try {
                    const errorData = await response.json();
                    handleError(errorData.detail || 'Failed to upload avatar');
                } catch {
                    handleError(`Failed to upload avatar (${response.status})`);
                }
            }
        } catch (error) {
            console.error('Avatar upload error:', error);
            handleError('Error uploading avatar. Please check your connection and try again.');
        } finally {
            setUploadingAvatar(false);
        }
    };

    const validateForm = () => {
        const newErrors: Record<string, string> = {};

        if (!newUser.name.trim()) newErrors.name = 'Full Name is required';
        else if (/\d/.test(newUser.name)) newErrors.name = 'Name should not contain numbers';

        if (!newUser.email.trim()) newErrors.email = 'Email is required';
        else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(newUser.email)) newErrors.email = 'Please enter a valid email address';

        if (!newUser.phone.trim()) newErrors.phone = 'Phone number is required';
        else if (!/^\d{10}$/.test(newUser.phone)) newErrors.phone = 'Phone number must be exactly 10 digits';

        if (!newUser.department) newErrors.department = 'Department is required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleAddUser = async () => {
        if (!validateForm()) {
            return;
        }

        setSaving(true);
        // setError(null); // Managed by field errors now

        const payload = {
            ...newUser,
            name: newUser.name.trim(),
            email: newUser.email.trim(),
            phone: newUser.phone ? newUser.phone.trim() : undefined
        };

        try {
            const token = localStorage.getItem('karyam_auth_token');
            const response = await fetch(`${API_BASE_URL}/admin/users`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                // Successfully created user
                setShowAddModal(false);
                setNewUser({
                    name: '',
                    email: '',
                    phone: '',
                    role: 'employee',
                    department: '',
                    position: '',
                    manager_id: '',
                    avatar: ''
                });
                setAvatarPreview('');
                setErrors({});
                // Reload the page to refresh all data cleanly
                window.location.reload();
            } else {
                const data = await response.json();
                // Check if it's a validation error array (FastAPI default)
                if (Array.isArray(data.detail)) {
                    const backendErrors: Record<string, string> = {};
                    data.detail.forEach((err: any) => {
                        // err.loc is usually ["body", "field_name"]
                        const field = err.loc[err.loc.length - 1];
                        backendErrors[field] = err.msg;
                    });
                    setErrors({ ...backendErrors, general: 'Please correct the errors below.' });
                } else {
                    setErrors({ general: data.detail || 'Failed to create user' });
                }
            }
        } catch (error) {
            console.error('Error creating user:', error);
            setErrors({ general: 'Error creating user' });
        } finally {
            setSaving(false);
        }
    };

    const handleUpdateUser = async () => {
        if (!selectedUser) return;

        const newErrors: Record<string, string> = {};
        if (!selectedUser.name.trim()) newErrors.name = 'Full Name is required';
        else if (/\d/.test(selectedUser.name)) newErrors.name = 'Name should not contain numbers';

        if (!selectedUser.email.trim()) newErrors.email = 'Email is required';
        else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(selectedUser.email)) newErrors.email = 'Please enter a valid email address';

        if (selectedUser.phone && !/^\d{10}$/.test(selectedUser.phone)) newErrors.phone = 'Phone number must be exactly 10 digits';

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setSaving(true);
        setErrors({});

        const payload = {
            ...selectedUser,
            name: selectedUser.name.trim(),
            email: selectedUser.email.trim(),
            phone: selectedUser.phone ? selectedUser.phone.trim() : undefined
        };

        try {
            const token = localStorage.getItem('karyam_auth_token');
            const response = await fetch(`${API_BASE_URL}/admin/users/${selectedUser.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                // Successfully updated user
                setShowEditModal(false);
                setSelectedUser(null);
                setErrors({});
                // Reload the page to refresh all data cleanly
                window.location.reload();
            } else {
                const data = await response.json();
                if (Array.isArray(data.detail)) {
                    const backendErrors: Record<string, string> = {};
                    data.detail.forEach((err: any) => {
                        const field = err.loc[err.loc.length - 1];
                        backendErrors[field] = err.msg;
                    });
                    setErrors({ ...backendErrors, general: 'Please correct the errors below.' });
                } else {
                    setErrors({ general: data.detail || 'Failed to update user' });
                }
            }
        } catch (error) {
            console.error('Error updating user:', error);
            setErrors({ general: 'Error updating user' });
        } finally {
            setSaving(false);
        }
    };

    const handleDeleteUser = async () => {
        if (!selectedUser) return;

        setSaving(true);
        setError(null);

        try {
            const token = localStorage.getItem('karyam_auth_token');
            const response = await fetch(`${API_BASE_URL}/admin/users/${selectedUser.id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                await fetchUsers();
                setShowDeleteModal(false);
                setSelectedUser(null);
            } else {
                const data = await response.json();
                setError(data.detail || 'Failed to delete user');
            }
        } catch (error) {
            setError('Error deleting user');
        } finally {
            setSaving(false);
        }
    };

    const filteredUsers = users.filter(u => {
        const matchesSearch = u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            u.email.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesRole = selectedRole === 'all' || u.role === selectedRole;
        const matchesDepartment = selectedDepartment === 'all' || u.department === selectedDepartment;
        return matchesSearch && matchesRole && matchesDepartment;
    });

    const uniqueDepartments = Array.from(new Set(users.map(u => u.department)));

    if (loading) {
        return (
            <MainLayout>
                <div className="min-h-screen flex items-center justify-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                </div>
            </MainLayout>
        );
    }

    return (
        <MainLayout>
            <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-red-50/30 dark:from-gray-900 dark:via-gray-900 dark:to-red-900/10 p-6">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                    <div className="flex items-center space-x-4">
                        <Link href="/admin/dashboard" className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
                            <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                        </Link>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">User Management</h1>
                            <p className="text-gray-600 dark:text-gray-400">{users.length} total users</p>
                        </div>
                    </div>
                    <button
                        onClick={() => setShowAddModal(true)}
                        className="flex items-center space-x-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl font-medium transition-colors"
                    >
                        <Plus className="w-5 h-5" />
                        <span>Add User</span>
                    </button>
                </div>

                {/* Filters */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 mb-6 shadow-lg shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-700">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search users by name or email..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <select
                            value={selectedRole}
                            onChange={(e) => setSelectedRole(e.target.value)}
                            className="px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="all">All Roles</option>
                            <option value="admin">Admins</option>
                            <option value="manager">Managers</option>
                            <option value="employee">Employees</option>
                        </select>
                        <select
                            value={selectedDepartment}
                            onChange={(e) => setSelectedDepartment(e.target.value)}
                            className="px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="all">All Departments</option>
                            {uniqueDepartments.map(dept => (
                                <option key={dept} value={dept}>{dept}</option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* Users Table */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-700 overflow-hidden mb-24">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50 dark:bg-gray-900/50">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">User</th>
                                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Role</th>
                                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Department</th>
                                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Position</th>
                                    <th className="px-6 py-4 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                                {filteredUsers.map((u, index) => (
                                    <motion.tr
                                        key={u.id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                        className="hover:bg-gray-50 dark:hover:bg-gray-900/30 transition-colors"
                                    >
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center space-x-3">
                                                <img
                                                    src={u.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(u.name)}&background=random`}
                                                    alt={u.name}
                                                    className="w-10 h-10 rounded-full"
                                                />
                                                <div>
                                                    <div className="text-sm font-medium text-gray-900 dark:text-white">{u.name}</div>
                                                    <div className="text-xs text-gray-500 dark:text-gray-400">{u.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 text-xs font-medium rounded-full ${u.role === 'admin'
                                                ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                                                : u.role === 'manager'
                                                    ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400'
                                                    : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                                                }`}>
                                                {u.role === 'admin' && <Shield className="w-3 h-3 mr-1" />}
                                                {u.role.charAt(0).toUpperCase() + u.role.slice(1)}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                                            {u.department}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                                            {u.position || '-'}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <div className="flex items-center justify-end space-x-1">
                                                <button
                                                    onClick={() => {
                                                        setSelectedUser(u);
                                                        setShowEditModal(true);
                                                    }}
                                                    className="p-2 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 rounded-lg transition-colors"
                                                    title="Edit user"
                                                >
                                                    <Edit className="w-4 h-4" />
                                                </button>
                                                {u.id !== user?.id && (
                                                    <button
                                                        onClick={() => {
                                                            setSelectedUser(u);
                                                            setShowDeleteModal(true);
                                                        }}
                                                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                                        title="Delete user"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {filteredUsers.length === 0 && (
                        <div className="p-12 text-center">
                            <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                            <p className="text-gray-500 dark:text-gray-400">No users found matching your criteria.</p>
                        </div>
                    )}
                </div>

                {/* Add User Modal */}
                <AnimatePresence>
                    {showAddModal && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                            onClick={() => setShowAddModal(false)}
                        >
                            <motion.div
                                initial={{ scale: 0.95, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.95, opacity: 0 }}
                                className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-lg shadow-2xl max-h-[90vh] flex flex-col"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
                                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Add New User</h2>
                                    <button
                                        onClick={() => setShowAddModal(false)}
                                        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                                    >
                                        <X className="w-5 h-5 text-gray-500" />
                                    </button>
                                </div>
                                <div className="p-6 space-y-4 overflow-y-auto flex-1">
                                    {errors.general && (
                                        <div className="p-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg text-sm">
                                            {errors.general}
                                        </div>
                                    )}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name *</label>
                                        <input
                                            type="text"
                                            value={newUser.name}
                                            onChange={(e) => {
                                                setNewUser({ ...newUser, name: e.target.value });
                                                if (errors.name) setErrors({ ...errors, name: '' });
                                            }}
                                            className={`w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border ${errors.name ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'} rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                            placeholder="John Doe"
                                        />
                                        {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email *</label>
                                        <input
                                            type="email"
                                            value={newUser.email}
                                            onChange={(e) => {
                                                setNewUser({ ...newUser, email: e.target.value });
                                                if (errors.email) setErrors({ ...errors, email: '' });
                                            }}
                                            className={`w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border ${errors.email ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'} rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                            placeholder="john.doe@karyam.ai"
                                        />
                                        {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Phone Number *</label>
                                        <input
                                            type="text"
                                            value={newUser.phone}
                                            onChange={(e) => {
                                                setNewUser({ ...newUser, phone: e.target.value });
                                                if (errors.phone) setErrors({ ...errors, phone: '' });
                                            }}
                                            className={`w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border ${errors.phone ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'} rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                            placeholder="9876543210"
                                            maxLength={10}
                                        />
                                        {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                                    </div>

                                    {/* Profile Picture Upload */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Profile Picture</label>
                                        <div className="flex items-center space-x-4">
                                            <div className="relative">
                                                <img
                                                    src={avatarPreview || newUser.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(newUser.name || 'User')}&background=random`}
                                                    alt="Avatar preview"
                                                    className="w-20 h-20 rounded-full object-cover border-2 border-gray-200 dark:border-gray-700"
                                                />
                                                {uploadingAvatar && (
                                                    <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center">
                                                        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                                                    </div>
                                                )}
                                            </div>
                                            <div className="flex-1">
                                                <label className="cursor-pointer">
                                                    <input
                                                        type="file"
                                                        accept="image/*"
                                                        className="hidden"
                                                        onChange={(e) => {
                                                            const file = e.target.files?.[0];
                                                            if (file) handleAvatarUpload(file, false);
                                                        }}
                                                        disabled={uploadingAvatar}
                                                    />
                                                    <div className="flex items-center space-x-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors">
                                                        <Camera className="w-4 h-4" />
                                                        <span className="text-sm">Upload Photo</span>
                                                    </div>
                                                </label>
                                                <p className="text-xs text-gray-500 mt-1">JPG, PNG or GIF (max. 5MB)</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Role *</label>
                                            <select
                                                value={newUser.role}
                                                onChange={(e) => setNewUser({ ...newUser, role: e.target.value as 'admin' | 'manager' | 'employee' })}
                                                className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            >
                                                <option value="employee">Employee</option>
                                                <option value="manager">Manager</option>
                                                <option value="admin">Admin</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Department *</label>
                                            <select
                                                value={newUser.department}
                                                onChange={(e) => {
                                                    setNewUser({ ...newUser, department: e.target.value });
                                                    if (errors.department) setErrors({ ...errors, department: '' });
                                                }}
                                                className={`w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border ${errors.department ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'} rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                            >
                                                <option value="">Select...</option>
                                                {departments.map(dept => (
                                                    <option key={dept} value={dept}>{dept}</option>
                                                ))}
                                            </select>
                                            {errors.department && <p className="text-xs text-red-500 mt-1">{errors.department}</p>}
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Position</label>
                                        <input
                                            type="text"
                                            value={newUser.position}
                                            onChange={(e) => setNewUser({ ...newUser, position: e.target.value })}
                                            className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            placeholder="Senior Developer"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Manager (Optional)</label>
                                        <select
                                            value={newUser.manager_id || ''}
                                            onChange={(e) => setNewUser({ ...newUser, manager_id: e.target.value })}
                                            className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        >
                                            <option value="">Select Manager...</option>
                                            {managers.map(mgr => (
                                                <option key={mgr.id} value={mgr.id}>{mgr.name} ({mgr.department})</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                                <div className="flex items-center justify-end space-x-3 p-6 border-t border-gray-200 dark:border-gray-700">
                                    <button
                                        onClick={() => setShowAddModal(false)}
                                        className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={handleAddUser}
                                        disabled={saving}
                                        className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl font-medium transition-colors disabled:opacity-50"
                                    >
                                        {saving ? 'Creating...' : 'Create User'}
                                    </button>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Edit User Modal */}
                <AnimatePresence>
                    {showEditModal && selectedUser && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                            onClick={() => setShowEditModal(false)}
                        >
                            <motion.div
                                initial={{ scale: 0.95, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.95, opacity: 0 }}
                                className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-lg shadow-2xl max-h-[90vh] flex flex-col"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
                                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Edit User</h2>
                                    <button
                                        onClick={() => setShowEditModal(false)}
                                        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                                    >
                                        <X className="w-5 h-5 text-gray-500" />
                                    </button>
                                </div>
                                <div className="p-6 space-y-4 overflow-y-auto flex-1">
                                    {errors.general && (
                                        <div className="p-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg text-sm">
                                            {errors.general}
                                        </div>
                                    )}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
                                        <input
                                            type="text"
                                            value={selectedUser.name}
                                            onChange={(e) => {
                                                setSelectedUser({ ...selectedUser, name: e.target.value });
                                                if (errors.name) setErrors({ ...errors, name: '' });
                                            }}
                                            className={`w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border ${errors.name ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'} rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                        />
                                        {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
                                        <input
                                            type="email"
                                            value={selectedUser.email}
                                            onChange={(e) => {
                                                setSelectedUser({ ...selectedUser, email: e.target.value });
                                                if (errors.email) setErrors({ ...errors, email: '' });
                                            }}
                                            className={`w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border ${errors.email ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'} rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                        />
                                        {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Phone Number</label>
                                        <input
                                            type="text"
                                            value={selectedUser.phone || ''}
                                            onChange={(e) => {
                                                setSelectedUser({ ...selectedUser, phone: e.target.value });
                                                if (errors.phone) setErrors({ ...errors, phone: '' });
                                            }}
                                            className={`w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border ${errors.phone ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'} rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                            placeholder="9876543210"
                                            maxLength={10}
                                        />
                                        {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                                    </div>

                                    {/* Profile Picture Upload */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Profile Picture</label>
                                        <div className="flex items-center space-x-4">
                                            <div className="relative">
                                                <img
                                                    src={selectedUser.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(selectedUser.name)}&background=random`}
                                                    alt="Avatar"
                                                    className="w-20 h-20 rounded-full object-cover border-2 border-gray-200 dark:border-gray-700"
                                                />
                                                {uploadingAvatar && (
                                                    <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center">
                                                        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                                                    </div>
                                                )}
                                            </div>
                                            <div className="flex-1">
                                                <label className="cursor-pointer">
                                                    <input
                                                        type="file"
                                                        accept="image/*"
                                                        className="hidden"
                                                        onChange={(e) => {
                                                            const file = e.target.files?.[0];
                                                            if (file) handleAvatarUpload(file, true);
                                                        }}
                                                        disabled={uploadingAvatar}
                                                    />
                                                    <div className="flex items-center space-x-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors">
                                                        <Camera className="w-4 h-4" />
                                                        <span className="text-sm">Change Photo</span>
                                                    </div>
                                                </label>
                                                <p className="text-xs text-gray-500 mt-1">JPG, PNG or GIF (max. 5MB)</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Role</label>
                                            <select
                                                value={selectedUser.role}
                                                onChange={(e) => setSelectedUser({ ...selectedUser, role: e.target.value })}
                                                className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            >
                                                <option value="employee">Employee</option>
                                                <option value="manager">Manager</option>
                                                <option value="admin">Admin</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Department</label>
                                            <select
                                                value={selectedUser.department}
                                                onChange={(e) => setSelectedUser({ ...selectedUser, department: e.target.value })}
                                                className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            >
                                                {departments.map(dept => (
                                                    <option key={dept} value={dept}>{dept}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Position</label>
                                        <input
                                            type="text"
                                            value={selectedUser.position || ''}
                                            onChange={(e) => setSelectedUser({ ...selectedUser, position: e.target.value })}
                                            className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Manager</label>
                                        <select
                                            value={selectedUser.manager_id || ''}
                                            onChange={(e) => setSelectedUser({ ...selectedUser, manager_id: e.target.value })}
                                            className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        >
                                            <option value="">No Manager</option>
                                            {managers.map(mgr => (
                                                <option key={mgr.id} value={mgr.id}>{mgr.name} ({mgr.department})</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                                <div className="flex items-center justify-end space-x-3 p-6 border-t border-gray-200 dark:border-gray-700">
                                    <button
                                        onClick={() => setShowEditModal(false)}
                                        className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={handleUpdateUser}
                                        disabled={saving}
                                        className="px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-medium transition-colors disabled:opacity-50"
                                    >
                                        {saving ? 'Saving...' : 'Save Changes'}
                                    </button>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Delete Confirmation Modal */}
                <AnimatePresence>
                    {showDeleteModal && selectedUser && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                            onClick={() => setShowDeleteModal(false)}
                        >
                            <motion.div
                                initial={{ scale: 0.95, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.95, opacity: 0 }}
                                className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-md shadow-2xl"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <div className="p-6 text-center">
                                    <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <AlertTriangle className="w-8 h-8 text-red-600" />
                                    </div>
                                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Delete User</h2>
                                    <p className="text-gray-600 dark:text-gray-400 mb-6">
                                        Are you sure you want to delete <strong>{selectedUser.name}</strong>? This action cannot be undone.
                                    </p>
                                    {error && (
                                        <div className="p-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg text-sm mb-4">
                                            {error}
                                        </div>
                                    )}
                                    <div className="flex items-center justify-center space-x-3">
                                        <button
                                            onClick={() => setShowDeleteModal(false)}
                                            className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-colors"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            onClick={handleDeleteUser}
                                            disabled={saving}
                                            className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl font-medium transition-colors disabled:opacity-50"
                                        >
                                            {saving ? 'Deleting...' : 'Delete User'}
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </MainLayout>
    );
}
