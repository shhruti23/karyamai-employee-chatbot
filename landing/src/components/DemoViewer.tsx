import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, Play, ArrowLeft } from 'lucide-react';
import './DemoViewer.css';

export interface DemoStep {
    image: string;
    title: string;
    description: string;
    highlights?: {
        x: number;
        y: number;
        label: string;
        direction?: 'top' | 'bottom' | 'left' | 'right';
    }[];
}

export interface Demo {
    id: string;
    title: string;
    description: string;
    category: 'getting-started' | 'admin' | 'hr' | 'finance' | 'workstream' | 'general' | 'accounts';
    icon: React.ReactNode;
    steps: DemoStep[];
    estimatedTime: string;
}

interface DemoViewerProps {
    demo: Demo;
    onClose: () => void;
}

export const DemoViewer = ({ demo, onClose }: DemoViewerProps) => {
    const [currentStep, setCurrentStep] = useState(0);

    const goToNext = () => {
        if (currentStep < demo.steps.length - 1) {
            setCurrentStep(currentStep + 1);
        }
    };

    const goToPrevious = () => {
        if (currentStep > 0) {
            setCurrentStep(currentStep - 1);
        }
    };

    const goToStep = (index: number) => {
        setCurrentStep(index);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'ArrowRight') goToNext();
        if (e.key === 'ArrowLeft') goToPrevious();
        if (e.key === 'Escape') onClose();
    };

    const step = demo.steps[currentStep];

    return (
        <motion.div
            className="demo-viewer-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            onKeyDown={handleKeyDown}
            tabIndex={0}
        >
            <motion.div
                className="demo-viewer-container"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="demo-viewer-header">
                    <button className="demo-back-btn" onClick={onClose}>
                        <ArrowLeft size={20} />
                        <span>Back to Tutorials</span>
                    </button>
                    <div className="demo-title-section">
                        <h2>{demo.title}</h2>
                        <span className="demo-progress">
                            Step {currentStep + 1} of {demo.steps.length}
                        </span>
                    </div>
                    <button className="demo-close-btn" onClick={onClose}>
                        <X size={24} />
                    </button>
                </div>

                {/* Main Content */}
                <div className="demo-viewer-content">
                    {/* Screenshot Area */}
                    <div className="demo-screenshot-container">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentStep}
                                className="demo-screenshot-wrapper"
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -50 }}
                                transition={{ duration: 0.3 }}
                            >
                                <img
                                    src={step.image}
                                    alt={step.title}
                                    className="demo-screenshot"
                                />
                                {/* Highlight Overlays */}
                                {step.highlights?.map((highlight, index) => (
                                    <div
                                        key={index}
                                        className={`demo-highlight highlight-${highlight.direction || 'top'}`}
                                        style={{
                                            left: `${highlight.x}%`,
                                            top: `${highlight.y}%`,
                                        }}
                                    >
                                        <div className="highlight-pulse"></div>
                                        <div className="highlight-dot"></div>
                                        <div className="highlight-label">{highlight.label}</div>
                                    </div>
                                ))}
                            </motion.div>
                        </AnimatePresence>

                        {/* Navigation Arrows */}
                        <button
                            className={`demo-nav-btn nav-prev ${currentStep === 0 ? 'disabled' : ''}`}
                            onClick={goToPrevious}
                            disabled={currentStep === 0}
                        >
                            <ChevronLeft size={32} />
                        </button>
                        <button
                            className={`demo-nav-btn nav-next ${currentStep === demo.steps.length - 1 ? 'disabled' : ''}`}
                            onClick={goToNext}
                            disabled={currentStep === demo.steps.length - 1}
                        >
                            <ChevronRight size={32} />
                        </button>
                    </div>

                    {/* Step Info */}
                    <div className="demo-step-info">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentStep}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.3 }}
                            >
                                <h3 className="demo-step-title">{step.title}</h3>
                                <p className="demo-step-description">{step.description}</p>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Progress Dots */}
                    <div className="demo-progress-dots">
                        {demo.steps.map((_, index) => (
                            <button
                                key={index}
                                className={`progress-dot ${index === currentStep ? 'active' : ''} ${index < currentStep ? 'completed' : ''}`}
                                onClick={() => goToStep(index)}
                                aria-label={`Go to step ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>

                {/* Footer */}
                <div className="demo-viewer-footer">
                    <button
                        className="demo-footer-btn secondary"
                        onClick={goToPrevious}
                        disabled={currentStep === 0}
                    >
                        <ChevronLeft size={20} />
                        Previous
                    </button>
                    <div className="demo-keyboard-hint">
                        Use <kbd>←</kbd> <kbd>→</kbd> arrow keys to navigate
                    </div>
                    {currentStep === demo.steps.length - 1 ? (
                        <button className="demo-footer-btn primary" onClick={onClose}>
                            Finish Tutorial
                        </button>
                    ) : (
                        <button className="demo-footer-btn primary" onClick={goToNext}>
                            Next
                            <ChevronRight size={20} />
                        </button>
                    )}
                </div>
            </motion.div>
        </motion.div>
    );
};

// Demo Card Component for the listing page
interface DemoCardProps {
    demo: Demo;
    onStart: () => void;
}

export const DemoCard = ({ demo, onStart }: DemoCardProps) => {
    return (
        <motion.div
            className="demo-card"
            whileHover={{ y: -8, scale: 1.02 }}
            transition={{ duration: 0.2 }}
        >
            <div className={`demo-card-icon category-${demo.category}`}>
                {demo.icon}
            </div>
            <div className="demo-card-content">
                <span className="demo-card-category">{demo.category.replace('-', ' ')}</span>
                <h3 className="demo-card-title">{demo.title}</h3>
                <p className="demo-card-description">{demo.description}</p>
                <div className="demo-card-meta">
                    <span className="demo-steps-count">{demo.steps.length} steps</span>
                    <span className="demo-time">{demo.estimatedTime}</span>
                </div>
            </div>
            <button className="demo-start-btn" onClick={onStart}>
                <Play size={18} />
                <span>Start Tutorial</span>
            </button>
        </motion.div>
    );
};
