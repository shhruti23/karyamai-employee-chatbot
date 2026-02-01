import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send } from 'lucide-react';
import karyaMascot from '../assets/karya_mascot.png';

interface ChatMessage {
    id: string;
    type: 'user' | 'ai';
    message: string;
    timestamp: string;
}

const welcomeMessage: ChatMessage = {
    id: '0',
    type: 'ai',
    message: "Hi there! I'm Karya, your Karyam.ai Assistant. I can answer any questions you have about our features, pricing, or how we can help manage your workforce. What would you like to know?",
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
};

export function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<ChatMessage[]>([welcomeMessage]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    useEffect(() => {
        console.log("Chatbot component initialized on Landing Page");
    }, []);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMessage: ChatMessage = {
            id: Date.now().toString(),
            type: 'user',
            message: input,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const response = await fetch('http://127.0.0.1:8000/public/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: input })
            });

            const data = await response.json();

            const aiResponse: ChatMessage = {
                id: (Date.now() + 1).toString(),
                type: 'ai',
                message: data.response || "I'm sorry, I couldn't process that request right now.",
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };

            setMessages(prev => [...prev, aiResponse]);
        } catch (error) {
            console.error('Chat error:', error);
            const errorResponse: ChatMessage = {
                id: (Date.now() + 1).toString(),
                type: 'ai',
                message: "I'm having trouble connecting to the server. Please try again later.",
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };
            setMessages(prev => [...prev, errorResponse]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            {/* Floating Button */}
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    style={{
                        position: 'fixed',
                        bottom: '24px',
                        right: '24px',
                        backgroundColor: '#000000',
                        color: '#ffffff',
                        borderRadius: '9999px',
                        padding: '16px',
                        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                        border: 'none',
                        cursor: 'pointer',
                        zIndex: 9999,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'transform 0.3s ease'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                >
                    <MessageSquare size={24} />
                    <span style={{
                        position: 'absolute',
                        bottom: '100%',
                        right: '0',
                        marginBottom: '8px',
                        padding: '8px 12px',
                        backgroundColor: '#ffffff',
                        color: '#000000',
                        fontSize: '14px',
                        borderRadius: '8px',
                        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                        whiteSpace: 'nowrap',
                        border: '1px solid #f3f4f6',
                        opacity: 0,
                        pointerEvents: 'none',
                        transition: 'opacity 0.3s ease'
                    }} className="chatbot-tooltip">
                        Chat with us
                    </span>
                </button>
            )}

            {/* Chat Window */}
            {isOpen && (
                <div
                    style={{
                        position: 'fixed',
                        bottom: '24px',
                        right: '24px',
                        width: '400px',
                        height: '600px',
                        backgroundColor: '#ffffff',
                        borderRadius: '16px',
                        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                        border: '1px solid #e5e7eb',
                        display: 'flex',
                        flexDirection: 'column',
                        overflow: 'hidden',
                        zIndex: 9999,
                        animation: 'chatbotFadeIn 0.3s ease-out'
                    }}
                >
                    {/* Header */}
                    <div style={{ backgroundColor: '#000000', color: '#ffffff', padding: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div style={{ width: '40px', height: '40px', backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                                <img src={karyaMascot} alt="Karya" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>
                            <div>
                                <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 'bold' }}>Karya</h3>
                                <p style={{ margin: 0, fontSize: '12px', color: '#d1d5db' }}>Product Assistant</p>
                            </div>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            style={{ background: 'transparent', border: 'none', color: '#d1d5db', cursor: 'pointer', padding: '4px' }}
                            onMouseEnter={(e) => e.currentTarget.style.color = '#ffffff'}
                            onMouseLeave={(e) => e.currentTarget.style.color = '#d1d5db'}
                        >
                            <X size={20} />
                        </button>
                    </div>

                    {/* Messages Area */}
                    <div style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '16px', backgroundColor: '#f9fafb' }}>
                        {messages.map((msg) => (
                            <div key={msg.id} style={{ display: 'flex', justifyContent: msg.type === 'user' ? 'flex-end' : 'flex-start' }}>
                                <div style={{ maxWidth: '85%' }}>
                                    {msg.type === 'ai' && (
                                        <div style={{ fontSize: '12px', fontWeight: 500, color: '#6b7280', marginBottom: '4px' }}>Karya</div>
                                    )}
                                    <div style={{
                                        padding: '12px',
                                        borderRadius: '16px',
                                        fontSize: '14px',
                                        lineHeight: '1.5',
                                        backgroundColor: msg.type === 'user' ? '#000000' : '#ffffff',
                                        color: msg.type === 'user' ? '#ffffff' : '#1f2937',
                                        border: msg.type === 'ai' ? '1px solid #e5e7eb' : 'none',
                                        boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
                                        borderBottomRightRadius: msg.type === 'user' ? '0' : '16px',
                                        borderBottomLeftRadius: msg.type === 'ai' ? '0' : '16px'
                                    }}>
                                        {msg.message}
                                    </div>
                                    <span style={{ fontSize: '10px', color: '#9ca3af', marginTop: '4px', display: 'block', textAlign: msg.type === 'user' ? 'right' : 'left' }}>
                                        {msg.timestamp}
                                    </span>
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                                <div style={{ backgroundColor: '#ffffff', border: '1px solid #e5e7eb', padding: '12px', borderRadius: '16px', borderBottomLeftRadius: 0, boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)' }}>
                                    <div style={{ display: 'flex', gap: '4px' }}>
                                        <div className="chatbot-dot"></div>
                                        <div className="chatbot-dot" style={{ animationDelay: '0.2s' }}></div>
                                        <div className="chatbot-dot" style={{ animationDelay: '0.4s' }}></div>
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Area */}
                    <div style={{ padding: '16px', backgroundColor: '#ffffff', borderTop: '1px solid #f3f4f6' }}>
                        <div style={{ position: 'relative', display: 'flex', gap: '8px' }}>
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                placeholder="Ask about our features..."
                                style={{
                                    flex: 1,
                                    padding: '12px 16px',
                                    paddingRight: '48px',
                                    backgroundColor: '#f9fafb',
                                    border: '1px solid #e5e7eb',
                                    borderRadius: '12px',
                                    outline: 'none',
                                    fontSize: '14px',
                                    color: '#1f2937'
                                }}
                            />
                            <button
                                onClick={handleSend}
                                disabled={!input.trim() || isLoading}
                                style={{
                                    position: 'absolute',
                                    right: '4px',
                                    top: '4px',
                                    padding: '8px',
                                    backgroundColor: '#000000',
                                    color: '#ffffff',
                                    borderRadius: '8px',
                                    border: 'none',
                                    cursor: 'pointer',
                                    opacity: (!input.trim() || isLoading) ? 0.5 : 1
                                }}
                            >
                                <Send size={18} />
                            </button>
                        </div>
                        <div style={{ marginTop: '8px', textAlign: 'center' }}>
                            <p style={{ margin: 0, fontSize: '10px', color: '#9ca3af' }}>
                                Powered by Karyam.ai Intelligence
                            </p>
                        </div>
                    </div>
                </div >
            )
            }

            <style>{`
                @keyframes chatbotFadeIn {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .chatbot-dot {
                    width: 6px;
                    height: 6px;
                    background-color: #9ca3af;
                    border-radius: 50%;
                    animation: chatbotBounce 1.4s infinite ease-in-out both;
                }
                @keyframes chatbotBounce {
                    0%, 80%, 100% { transform: scale(0); }
                    40% { transform: scale(1.0); }
                }
                button:hover .chatbot-tooltip {
                    opacity: 1 !important;
                }
            `}</style>
        </>
    );
}
