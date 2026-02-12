import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, Loader2 } from 'lucide-react';
import './Modal.css';

interface GetStartedModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export const GetStartedModal: React.FC<GetStartedModalProps> = ({ isOpen, onClose }) => {
    const [formData, setFormData] = useState({
        name: '',
        phone_number: '',
        email: '',
        org_strength: '',
        why_need_software: '',
        primary_challenge: '',
        role: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            // If locally, use localhost:8000. If deployed (nginx), use /api prefix.
            // We will try consistent path: `${API_URL}/landing/submit-interest`
            const response = await fetch(`${API_URL}/landing/submit-interest`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                setIsSuccess(true);
                setTimeout(() => {
                    onClose();
                    setIsSuccess(false);
                    setFormData({
                        name: '',
                        phone_number: '',
                        email: '',
                        org_strength: '',
                        why_need_software: '',
                        primary_challenge: '',
                        role: ''
                    });
                }, 3000);
            } else {
                const errorData = await response.json().catch(() => ({}));
                console.error("Submission failed:", response.status, errorData);
                alert(`Submission failed: ${errorData.detail || "Please try again."}`);
            }
        } catch (error) {
            console.error("Network error:", error);
            alert("Error connecting to server. Please check your internet connection.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="modal-overlay"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                >
                    <motion.div
                        className="modal-content"
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                    >
                        <button className="close-btn" onClick={onClose}><X size={24} /></button>

                        {isSuccess ? (
                            <div className="success-message">
                                <CheckCircle size={64} className="success-icon" style={{ margin: '0 auto' }} />
                                <h3 className="modal-title">Thank You!</h3>
                                <p className="modal-subtitle">We've received your details. Our team will contact you shortly.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit}>
                                <div className="modal-header">
                                    <h3 className="modal-title">Let's Get Started</h3>
                                    <p className="modal-subtitle">Tell us about your organization to personalize your experience.</p>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Full Name</label>
                                    <input required name="name" className="form-input" placeholder="John Doe" value={formData.name} onChange={handleChange} />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Work Email</label>
                                    <input required type="email" name="email" className="form-input" placeholder="john@company.com" value={formData.email} onChange={handleChange} />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Phone Number</label>
                                    <input required type="tel" name="phone_number" className="form-input" placeholder="+91 98765 43210" value={formData.phone_number} onChange={handleChange} />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Organization Size</label>
                                    <select required name="org_strength" className="form-select" value={formData.org_strength} onChange={handleChange}>
                                        <option value="">Select Size</option>
                                        <option value="1-10">1-10 Employees</option>
                                        <option value="11-50">11-50 Employees</option>
                                        <option value="51-200">51-200 Employees</option>
                                        <option value="201-500">201-500 Employees</option>
                                        <option value="500+">500+ Employees</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Why do you need Karyam.ai?</label>
                                    <select required name="why_need_software" className="form-select" value={formData.why_need_software} onChange={handleChange}>
                                        <option value="">Select Reason</option>
                                        <option value="Automate Payroll">Automate Payroll</option>
                                        <option value="Streamline HR">Streamline HR Processes</option>
                                        <option value="Compliance Management">Compliance Management</option>
                                        <option value="Employee Engagement">Employee Engagement</option>
                                        <option value="All of the above">All of the above</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">What is your biggest HR challenge?</label>
                                    <select required name="primary_challenge" className="form-select" value={formData.primary_challenge} onChange={handleChange}>
                                        <option value="">Select Challenge</option>
                                        <option value="Manual Work">Too much manual paperwork</option>
                                        <option value="Compliance Risks">Compliance Risks</option>
                                        <option value="Hiring">Hiring & Onboarding</option>
                                        <option value="Retention">Employee Retention</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Your Role</label>
                                    <select required name="role" className="form-select" value={formData.role} onChange={handleChange}>
                                        <option value="">Select Role</option>
                                        <option value="HR Manager">HR Manager</option>
                                        <option value="Founder/CEO">Founder / CEO</option>
                                        <option value="Finance Head">Finance Head</option>
                                        <option value="IT Manager">IT Manager</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>

                                <button type="submit" className="btn-submit" disabled={isSubmitting}>
                                    {isSubmitting ? (
                                        <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                                            <Loader2 className="animate-spin" size={18} /> Submitting...
                                        </span>
                                    ) : "Get Started Now"}
                                </button>
                            </form>
                        )}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
