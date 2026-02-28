import React from 'react';
import { ShieldAlert, Volume2, Heart, Activity, GraduationCap, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Dashboard.css';

const HomeDashboard: React.FC = () => {
    return (
        <div className="home-dashboard animate-fade-in">
            <header className="hero-section">
                <div className="hero-content">
                    <h1>Welcome to EdgeCare</h1>
                    <p className="hero-subtitle">Campus System</p>
                    <p className="hero-desc">
                        EdgeCare is a next-generation campus platform designed to improve accessibility, wellbeing, and crisis readiness.
                        Powered by local edge-AI inference, it delivers low-latency, privacy-respecting performance without relying on the cloud.
                    </p>
                </div>
                <div className="hero-graphic">
                    <ShieldAlert size={120} className="hero-icon pulse-soft" />
                </div>
            </header>

            <h2 className="section-title">Core Modules</h2>

            <div className="modules-grid">
                <Link to="/accessibility" className="module-card">
                    <div className="module-icon"><Volume2 size={32} /></div>
                    <h3>Accessibility Hub</h3>
                    <p>Local TTS, STT, Dyslexia-Friendly Reader, and Real-Time Captions.</p>
                </Link>

                <Link to="/wellbeing" className="module-card">
                    <div className="module-icon"><Heart size={32} /></div>
                    <h3>Wellbeing Companion</h3>
                    <p>Daily mood tracking, peer support, and burnout early-warning signals.</p>
                </Link>

                <Link to="/crisis" className="module-card module-card-danger">
                    <div className="module-icon"><ShieldAlert size={32} /></div>
                    <h3>Crisis Alerts</h3>
                    <p>Smart evacuation maps, environmental monitoring, and "Safe" check-ins.</p>
                </Link>

                <Link to="/admin" className="module-card">
                    <div className="module-icon"><Activity size={32} /></div>
                    <h3>Admin Analytics</h3>
                    <p>Device Health Dashboard (AMD NPU/CPU Load) and Policy Broadcast System.</p>
                </Link>

                {/* New feature highlights placeholder links for UI completeness based on prompt */}
                <div className="module-card feature-highlight">
                    <div className="module-icon"><GraduationCap size={32} /></div>
                    <h3>Smart Classroom</h3>
                    <p>AI Lecture Summarizer, Auto Note Organizer, and Privacy-Safe Attendance.</p>
                </div>

                <div className="module-card feature-highlight">
                    <div className="module-icon"><Cpu size={32} /></div>
                    <h3>Pro-Level Edge AI</h3>
                    <p>On-Device LLM via AMD NPU, Edge-AI Marketplace, and Plugin Architecture.</p>
                </div>
            </div>

            <footer className="dev-footer">
                <p>Developed by <a href="https://www.github.com/prabu411" target="_blank" rel="noopener noreferrer">Ganeshprabu</a> & Priyavarshini</p>
            </footer>
        </div>
    );
};

export default HomeDashboard;
