'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Loader2, Globe, Building2, User, Phone, Mail, FileText, Target } from 'lucide-react';

interface InterestModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const COUNTRY_CODES = [
    { code: '+1', country: 'US', flag: '🇺🇸' },
    { code: '+44', country: 'UK', flag: '🇬🇧' },
    { code: '+91', country: 'IN', flag: '🇮🇳' },
    { code: '+61', country: 'AU', flag: '🇦🇺' },
    { code: '+81', country: 'JP', flag: '🇯🇵' },
    { code: '+49', country: 'DE', flag: '🇩🇪' },
    { code: '+33', country: 'FR', flag: '🇫🇷' },
    { code: '+86', country: 'CN', flag: '🇨🇳' },
    { code: '+971', country: 'AE', flag: '🇦🇪' },
    { code: '+65', country: 'SG', flag: '🇸🇬' },
];

const ORG_SIZES = [
    '1-10', '11-50', '51-200', '201-500', '501-1000', '1000+'
];

const ROLES = [
    'CEO / Founder',
    'HR Manager',
    'Finance Manager',
    'Department Head',
    'Employee',
    'Other'
];

const CHALLENGES = [
    'Manual Processes',
    'Lack of Visibility',
    'Compliance Issues',
    'Poor Communication',
    'Integration Problems',
    'Reporting Difficulties',
    'Other'
];

export function InterestModal({ isOpen, onClose }: InterestModalProps) {
    const [formData, setFormData] = useState({
        name: '',
        countryCode: '+1',
        phoneNumber: '',
        email: '',
        orgStrength: '',
        reason: '',
        role: '',
        challenge: ''
    });

    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const validate = () => {
        const newErrors: Record<string, string> = {};

        // Name validation: No numbers allowed
        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        } else if (/\d/.test(formData.name)) {
            newErrors.name = 'Name cannot contain numbers';
        }

        // Phone validation: Exactly 10 digits
        if (!formData.phoneNumber) {
            newErrors.phoneNumber = 'Phone number is required';
        } else if (!/^\d{10}$/.test(formData.phoneNumber)) {
            newErrors.phoneNumber = 'Phone number must be exactly 10 digits';
        }

        // Email validation
        if (!formData.email) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }

        // Other required fields
        if (!formData.orgStrength) newErrors.orgStrength = 'Organization size is required';
        if (!formData.role) newErrors.role = 'Role is required';
        if (!formData.challenge) newErrors.challenge = 'Primary challenge is required';
        if (!formData.reason.trim()) newErrors.reason = 'Reason is required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validate()) return;

        setIsSubmitting(true);

        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

            // Format data for backend
            const payload = {
                name: formData.name,
                phone_number: `${formData.countryCode} ${formData.phoneNumber}`,
                email: formData.email,
                org_strength: formData.orgStrength,
                why_need_software: formData.reason,
                primary_challenge: formData.challenge,
                role: formData.role
            };

            const response = await fetch(`${apiUrl}/landing/submit-interest`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
            });

            if (response.ok) {
                setIsSuccess(true);
                // Reset form after delay or on close
                setTimeout(() => {
                    onClose();
                    setIsSuccess(false);
                    setFormData({
                        name: '',
                        countryCode: '+1',
                        phoneNumber: '',
                        email: '',
                        orgStrength: '',
                        reason: '',
                        role: '',
                        challenge: ''
                    });
                }, 3000);
            } else {
                const data = await response.json();
                setErrors({ submit: data.detail || 'Something went wrong. Please try again.' });
            }
        } catch (error) {
            setErrors({ submit: 'Network error. Please try again later.' });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        onClick={onClose}
                    />

                    <motion.div
                        initial={{ scale: 0.95, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.95, opacity: 0, y: 20 }}
                        className="relative w-full max-w-2xl bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
                    >
                        {/* Header */}
                        <div className="p-6 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20">
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Get Started with Karyam.ai</h2>
                                <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Tell us about your organization to get early access.</p>
                            </div>
                            <button
                                onClick={onClose}
                                className="p-2 hover:bg-white/50 dark:hover:bg-gray-700/50 rounded-full transition-colors"
                            >
                                <X className="w-5 h-5 text-gray-500" />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-gray-200 dark:scrollbar-thumb-gray-700">
                            {isSuccess ? (
                                <div className="flex flex-col items-center justify-center py-12 text-center">
                                    <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-4 text-green-600 dark:text-green-400">
                                        <Check className="w-8 h-8" />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Thank You!</h3>
                                    <p className="text-gray-600 dark:text-gray-400 max-w-sm">
                                        Your interest has been registered. Our team will contact you shortly to schedule a demo.
                                    </p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    {/* Name & Email Row */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                                                <User className="w-4 h-4 text-blue-500" />
                                                <span>Full Name *</span>
                                            </label>
                                            <input
                                                type="text"
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                className={`w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border rounded-xl focus:outline-none focus:ring-2 transition-all ${errors.name
                                                        ? 'border-red-300 focus:ring-red-200'
                                                        : 'border-gray-200 dark:border-gray-700 focus:ring-blue-100 focus:border-blue-500'
                                                    }`}
                                                placeholder="John Doe"
                                            />
                                            {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                                                <Mail className="w-4 h-4 text-blue-500" />
                                                <span>Email Address *</span>
                                            </label>
                                            <input
                                                type="email"
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                className={`w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border rounded-xl focus:outline-none focus:ring-2 transition-all ${errors.email
                                                        ? 'border-red-300 focus:ring-red-200'
                                                        : 'border-gray-200 dark:border-gray-700 focus:ring-blue-100 focus:border-blue-500'
                                                    }`}
                                                placeholder="john@company.com"
                                            />
                                            {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
                                        </div>
                                    </div>

                                    {/* Phone Number with Country Code */}
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                                            <Phone className="w-4 h-4 text-blue-500" />
                                            <span>Phone Number *</span>
                                        </label>
                                        <div className="flex gap-3">
                                            <div className="relative w-32 shrink-0">
                                                <select
                                                    value={formData.countryCode}
                                                    onChange={(e) => setFormData({ ...formData, countryCode: e.target.value })}
                                                    className="w-full appearance-none px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 cursor-pointer"
                                                >
                                                    {COUNTRY_CODES.map((country) => (
                                                        <option key={country.code} value={country.code}>
                                                            {country.flag} {country.code}
                                                        </option>
                                                    ))}
                                                </select>
                                                {/* Custom arrow if needed, but browser default is usually okay */}
                                            </div>
                                            <div className="flex-1">
                                                <input
                                                    type="tel"
                                                    value={formData.phoneNumber}
                                                    onChange={(e) => {
                                                        const val = e.target.value.replace(/\D/g, '').slice(0, 10);
                                                        setFormData({ ...formData, phoneNumber: val });
                                                    }}
                                                    className={`w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border rounded-xl focus:outline-none focus:ring-2 transition-all ${errors.phoneNumber
                                                            ? 'border-red-300 focus:ring-red-200'
                                                            : 'border-gray-200 dark:border-gray-700 focus:ring-blue-100 focus:border-blue-500'
                                                        }`}
                                                    placeholder="9876543210"
                                                />
                                            </div>
                                        </div>
                                        {errors.phoneNumber && <p className="text-xs text-red-500">{errors.phoneNumber}</p>}
                                    </div>

                                    {/* Organization Details */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                                                <Building2 className="w-4 h-4 text-blue-500" />
                                                <span>Organization Size *</span>
                                            </label>
                                            <select
                                                value={formData.orgStrength}
                                                onChange={(e) => setFormData({ ...formData, orgStrength: e.target.value })}
                                                className={`w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border rounded-xl focus:outline-none focus:ring-2 transition-all ${errors.orgStrength
                                                        ? 'border-red-300 focus:ring-red-200'
                                                        : 'border-gray-200 dark:border-gray-700 focus:ring-blue-100 focus:border-blue-500'
                                                    }`}
                                            >
                                                <option value="">Select Size</option>
                                                {ORG_SIZES.map(size => (
                                                    <option key={size} value={size}>{size} Employees</option>
                                                ))}
                                            </select>
                                            {errors.orgStrength && <p className="text-xs text-red-500">{errors.orgStrength}</p>}
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                                                <User className="w-4 h-4 text-blue-500" />
                                                <span>Your Role *</span>
                                            </label>
                                            <select
                                                value={formData.role}
                                                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                                className={`w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border rounded-xl focus:outline-none focus:ring-2 transition-all ${errors.role
                                                        ? 'border-red-300 focus:ring-red-200'
                                                        : 'border-gray-200 dark:border-gray-700 focus:ring-blue-100 focus:border-blue-500'
                                                    }`}
                                            >
                                                <option value="">Select Role</option>
                                                {ROLES.map(role => (
                                                    <option key={role} value={role}>{role}</option>
                                                ))}
                                            </select>
                                            {errors.role && <p className="text-xs text-red-500">{errors.role}</p>}
                                        </div>
                                    </div>

                                    {/* Challenge & Reason */}
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                                            <Target className="w-4 h-4 text-blue-500" />
                                            <span>Primary Challenge *</span>
                                        </label>
                                        <select
                                            value={formData.challenge}
                                            onChange={(e) => setFormData({ ...formData, challenge: e.target.value })}
                                            className={`w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border rounded-xl focus:outline-none focus:ring-2 transition-all ${errors.challenge
                                                    ? 'border-red-300 focus:ring-red-200'
                                                    : 'border-gray-200 dark:border-gray-700 focus:ring-blue-100 focus:border-blue-500'
                                                }`}
                                        >
                                            <option value="">Select Challenge</option>
                                            {CHALLENGES.map(challenge => (
                                                <option key={challenge} value={challenge}>{challenge}</option>
                                            ))}
                                        </select>
                                        {errors.challenge && <p className="text-xs text-red-500">{errors.challenge}</p>}
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                                            <FileText className="w-4 h-4 text-blue-500" />
                                            <span>Why do you need this software? *</span>
                                        </label>
                                        <textarea
                                            value={formData.reason}
                                            onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                                            rows={3}
                                            className={`w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border rounded-xl focus:outline-none focus:ring-2 transition-all resize-none ${errors.reason
                                                    ? 'border-red-300 focus:ring-red-200'
                                                    : 'border-gray-200 dark:border-gray-700 focus:ring-blue-100 focus:border-blue-500'
                                                }`}
                                            placeholder="Tell us about your specific needs..."
                                        />
                                        {errors.reason && <p className="text-xs text-red-500">{errors.reason}</p>}
                                    </div>

                                    {errors.submit && (
                                        <div className="p-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg text-sm text-center">
                                            {errors.submit}
                                        </div>
                                    )}

                                    <div className="pt-2">
                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold shadow-lg shadow-blue-500/30 transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                        >
                                            {isSubmitting ? (
                                                <>
                                                    <Loader2 className="w-5 h-5 animate-spin" />
                                                    <span>Submitting...</span>
                                                </>
                                            ) : (
                                                <span>Request Early Access</span>
                                            )}
                                        </button>
                                        <p className="text-xs text-center text-gray-500 mt-4">
                                            By submitting, you agree to our Privacy Policy and Terms of Service.
                                        </p>
                                    </div>
                                </form>
                            )}
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
