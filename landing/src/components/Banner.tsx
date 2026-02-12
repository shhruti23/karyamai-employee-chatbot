import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface BannerProps {
    onClick: () => void;
}

export const Banner: React.FC<BannerProps> = ({ onClick }) => {
    return (
        <motion.div
            className="top-banner"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
            onClick={onClick}
            style={{
                background: 'linear-gradient(90deg, #4f46e5 0%, #7c3aed 100%)',
                color: 'white',
                textAlign: 'center',
                padding: '1.25rem',
                cursor: 'pointer',
                fontSize: '1rem',
                fontWeight: 500,
                position: 'relative',
                zIndex: 1000,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '0.5rem'
            }}
        >
            <div className="banner-content" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span className="banner-badge" style={{
                    background: 'rgba(255,255,255,0.2)',
                    padding: '2px 8px',
                    borderRadius: '12px',
                    fontSize: '0.75rem',
                    fontWeight: 700
                }}>New</span>
                <span className="banner-text">
                    Revolutionize your workforce management with AI.
                    <span className="banner-highlight" style={{ textDecoration: 'underline' }}> Book a personalized demo today!</span>
                </span>
                <ArrowRight size={16} className="banner-arrow" />
            </div>
        </motion.div>
    );
};
