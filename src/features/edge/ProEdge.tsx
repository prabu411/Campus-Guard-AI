import React, { useState } from 'react';
import { Cpu, MessageSquare, Download, Layers, ShieldCheck, HelpCircle } from 'lucide-react';
import './ProEdge.css';

interface Message {
    role: 'user' | 'ai';
    content: string;
}

const ProEdge: React.FC = () => {
    const [messages, setMessages] = useState<Message[]>([
        { role: 'ai', content: 'Edge LLM active. I am running entirely on your local AMD NPU. How can I assist you with campus information today?' }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);

    const handleSend = () => {
        if (!input.trim()) return;

        const userMsg = input.trim();
        setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
        setInput('');
        setIsTyping(true);

        // Mock local LLM response logic
        setTimeout(() => {
            let aiResponse = "I'm a localized edge model. I process your text securely but my knowledge is currently limited without internet access. Could you rephrase?";

            const lower = userMsg.toLowerCase();
            if (lower.includes('schedule') || lower.includes('class')) {
                aiResponse = "I don't have access to your personal schedule right now as I cannot ping the central student database in my offline mode, but standard class hours are 8:00 AM to 6:00 PM.";
            } else if (lower.includes('amd') || lower.includes('npu')) {
                aiResponse = "I am currently utilizing the AMD Ryzen NPU for inference. This ensures zero data egress, maintaining your privacy while consuming very little battery.";
            } else if (lower.includes('stress') || lower.includes('help')) {
                aiResponse = "If you're feeling stressed, I recommend navigating to the Wellbeing Companion for guided breathing exercises securely on this device.";
            }

            setMessages(prev => [...prev, { role: 'ai', content: aiResponse }]);
            setIsTyping(false);
        }, 800);
    };

    return (
        <div className="pro-edge animate-fade-in">
            <header className="page-header">
                <div>
                    <h2>Pro-Level Edge AI</h2>
                    <p>On-Device LLM & Extendable Edge-AI Marketplace.</p>
                </div>
                <div className="edge-badge">
                    <Cpu size={16} /> AMD NPU Active (12% Load)
                </div>
            </header>

            <div className="edge-grid">
                {/* On-Device LLM Chat */}
                <div className="card chat-card span-2">
                    <div className="card-header">
                        <h3><MessageSquare /> On-Device Asssitant</h3>
                        <span className="badge-admin">Local Model: Edge-Llama-3B</span>
                    </div>
                    <div className="card-body chat-body">
                        <div className="chat-messages">
                            {messages.map((msg, idx) => (
                                <div key={idx} className={`message-bubble ${msg.role === 'ai' ? 'ai-bubble' : 'user-bubble'}`}>
                                    {msg.content}
                                </div>
                            ))}
                            {isTyping && <div className="message-bubble ai-bubble typing-indicator">Thinking locally...</div>}
                        </div>

                        <div className="chat-input-area mt-4">
                            <input
                                type="text"
                                placeholder="Ask your local campus assistant..."
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                            />
                            <button className="btn btn-primary" onClick={handleSend} disabled={isTyping || !input.trim()}>
                                Send
                            </button>
                        </div>
                        <p className="description text-xs mt-2 text-center opacity-70">Model computations run on your hardware. Data is never sent to the cloud.</p>
                    </div>
                </div>

                {/* Edge AI Marketplace */}
                <div className="card span-2">
                    <div className="card-header">
                        <h3><Layers /> Edge-AI Plugin Marketplace</h3>
                    </div>
                    <div className="card-body">
                        <p className="description mb-4">Extend your platform without compromising local-first architecture. Admins can download specialized offline modules.</p>

                        <div className="plugin-grid">
                            <div className="plugin-card">
                                <div className="plugin-icon"><ShieldCheck size={24} /></div>
                                <h4>Fire Drill Simulator</h4>
                                <p>Advanced evacuation mapping optimized for offline local routing.</p>
                                <button className="btn btn-secondary mt-2 w-full"><Download size={14} /> Download (42MB)</button>
                            </div>

                            <div className="plugin-card">
                                <div className="plugin-icon"><HelpCircle size={24} /></div>
                                <h4>ASL Recognition Core</h4>
                                <p>Computer vision add-on tracking basic American Sign Language.</p>
                                <div className="btn mt-2 w-full disabled-btn">Installed</div>
                            </div>

                            <div className="plugin-card">
                                <div className="plugin-icon"><MessageSquare size={24} /></div>
                                <h4>French Voice Pack</h4>
                                <p>High quality neural voices for text-to-speech engine.</p>
                                <button className="btn btn-secondary mt-2 w-full"><Download size={14} /> Download (156MB)</button>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ProEdge;
