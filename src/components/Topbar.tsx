import React from 'react';
import { Moon, Sun, Monitor, Bell, BellRing } from 'lucide-react';
import { useCrisisAlerts } from '../context/CrisisContext';
import './Topbar.css';

interface TopbarProps {
    theme: 'light' | 'dark' | 'high-contrast';
    setTheme: (theme: 'light' | 'dark' | 'high-contrast') => void;
}

const Topbar: React.FC<TopbarProps> = ({ theme, setTheme }) => {
    const { activeAlert } = useCrisisAlerts();

    return (
        <header className="topbar">
            <div className="topbar-search">
                {/* Placeholder for future search */}
            </div>
            <div className="topbar-actions">
                {activeAlert !== 'none' ? (
                    <button className="icon-btn alert-pulse" style={{ color: 'var(--danger)' }} aria-label="Notifications" title="Crisis Alerts Active">
                        <BellRing size={20} />
                        <span className="badge">1</span>
                    </button>
                ) : (
                    <button className="icon-btn" aria-label="Notifications" title="No Active Alerts">
                        <Bell size={20} />
                    </button>
                )}
                <div className="theme-toggle">
                    <button
                        className={`icon-btn ${theme === 'light' ? 'active' : ''}`}
                        onClick={() => setTheme('light')}
                        title="Light Mode"
                    >
                        <Sun size={18} />
                    </button>
                    <button
                        className={`icon-btn ${theme === 'dark' ? 'active' : ''}`}
                        onClick={() => setTheme('dark')}
                        title="Dark Mode"
                    >
                        <Moon size={18} />
                    </button>
                    <button
                        className={`icon-btn ${theme === 'high-contrast' ? 'active' : ''}`}
                        onClick={() => setTheme('high-contrast')}
                        title="High Contrast Mode"
                    >
                        <Monitor size={18} />
                    </button>
                </div>
                <div className="user-profile">
                    <div className="avatar">GP</div>
                    <div className="user-info">
                        <span className="user-name">Ganeshprabu</span>
                        <span className="user-role">Student</span>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Topbar;
