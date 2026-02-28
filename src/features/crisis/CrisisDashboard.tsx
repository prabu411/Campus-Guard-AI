import React, { useState } from 'react';
import { AlertTriangle, ShieldCheck, Megaphone, Flame, Droplets, ArrowRight } from 'lucide-react';
import { useCrisisAlerts } from '../../context/CrisisContext';
import type { AlertType } from '../../context/CrisisContext';
import './Crisis.css';

const CrisisDashboard: React.FC = () => {
    const { activeAlert, setActiveAlert, broadcastMessage, setBroadcastMessage } = useCrisisAlerts();
    const [adminMessage, setAdminMessage] = useState('');
    const [isSafe, setIsSafe] = useState(false);
    const [totalStudents] = useState(15420);
    const [safeCount, setSafeCount] = useState(14021);

    const handleSimulateAlert = (type: AlertType) => {
        setActiveAlert(type);
        setIsSafe(false); // Reset safe status on new alert

        if (type === 'heatwave') setBroadcastMessage('EXTREME HEAT WARNING: Temperatures exceeding 40°C. Seek air-conditioned buildings. Hydration stations open at Student Union.');
        if (type === 'flood') setBroadcastMessage('FLASH FLOOD WARNING: Lower campus areas flooding. Move to higher ground immediately. Do not attempt to cross moving water.');
        if (type === 'none') setBroadcastMessage('');
    };

    const handleBroadcast = () => {
        if (!adminMessage) return;
        setActiveAlert('general');
        setBroadcastMessage(adminMessage);
        setAdminMessage('');
        setIsSafe(false);
    };

    const handleMarkSafe = () => {
        setIsSafe(true);
        setSafeCount(prev => prev + 1);
    };

    return (
        <div className="crisis-dashboard animate-fade-in">
            <header className="page-header">
                <div>
                    <h2>Crisis Alert Dashboard</h2>
                    <p>Safety-critical module for campus emergencies, running locally for zero-latency response.</p>
                </div>
            </header>

            {/* Active Alert Banner */}
            {activeAlert !== 'none' && (
                <div className={`alert - banner alert - ${activeAlert} animate - fade -in `}>
                    <div className="alert-icon-container alert-pulse">
                        {activeAlert === 'heatwave' && <Flame size={32} />}
                        {activeAlert === 'flood' && <Droplets size={32} />}
                        {activeAlert === 'general' && <AlertTriangle size={32} />}
                    </div>
                    <div className="alert-content">
                        <h3>{activeAlert.toUpperCase()} ALERT ACTIVE</h3>
                        <p>{broadcastMessage}</p>
                    </div>

                    {!isSafe && (
                        <button className="btn btn-safe-check" onClick={handleMarkSafe}>
                            <ShieldCheck size={20} /> I AM SAFE
                        </button>
                    )}
                    {isSafe && (
                        <div className="safe-confirmed">
                            <ShieldCheck size={24} /> Status Logged Complete
                        </div>
                    )}
                </div>
            )}

            <div className="crisis-grid">
                {/* User View: Instructions */}
                <div className="card instructions-card">
                    <div className="card-header">
                        <h3>Standard Procedures</h3>
                    </div>
                    <div className="card-body">
                        <ul className="procedure-list">
                            <li>
                                <div className="proc-icon"><Flame size={20} /></div>
                                <div className="proc-text">
                                    <strong>Heatwave Protocols</strong>
                                    <span>Stay indoors, close blinds, hydrate frequently. Avoid campus physical activities.</span>
                                </div>
                            </li>
                            <li>
                                <div className="proc-icon"><Droplets size={20} /></div>
                                <div className="proc-text">
                                    <strong>Flood Protocols</strong>
                                    <span>Evacuate lower library levels. Move vehicles from Basement C.</span>
                                </div>
                            </li>
                            <li>
                                <div className="proc-icon"><ShieldCheck size={20} /></div>
                                <div className="proc-text">
                                    <strong>Check-in Requirement</strong>
                                    <span>Always mark yourself as "Safe" via this local portal once secured.</span>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Admin Control Panel */}
                <div className="card admin-crisis-card">
                    <div className="card-header admin-header">
                        <h3><Megaphone /> Admin Simulation Panel</h3>
                        <span className="badge-admin">Admin Only</span>
                    </div>
                    <div className="card-body">
                        <p className="description mb-4">Trigger local edge alerts or broadcasts without cloud delays.</p>

                        <div className="simulation-buttons mb-4">
                            <button
                                className={`btn ${activeAlert === 'heatwave' ? 'btn-danger' : 'btn-secondary'} `}
                                onClick={() => handleSimulateAlert('heatwave')}
                            >
                                <Flame size={16} /> Simulate Heatwave
                            </button>
                            <button
                                className={`btn ${activeAlert === 'flood' ? 'btn-primary' : 'btn-secondary'} `}
                                onClick={() => handleSimulateAlert('flood')}
                                style={activeAlert === 'flood' ? { backgroundColor: '#3B82F6' } : {}}
                            >
                                <Droplets size={16} /> Simulate Flood
                            </button>
                            <button className="btn btn-secondary" onClick={() => handleSimulateAlert('none')}>
                                Clear Alerts
                            </button>
                        </div>

                        <div className="custom-broadcast mt-6">
                            <label>Custom Broadcast Message</label>
                            <div className="broadcast-input-group mt-2">
                                <input
                                    type="text"
                                    placeholder="E.g., Campus lockdown initiated..."
                                    value={adminMessage}
                                    onChange={(e) => setAdminMessage(e.target.value)}
                                />
                                <button className="btn btn-primary" onClick={handleBroadcast}>
                                    Send <ArrowRight size={16} />
                                </button>
                            </div>
                        </div>

                        {/* Verification Stats */}
                        <div className="verification-stats mt-6">
                            <h4>Safety Verification Status</h4>
                            <div className="stat-bar-container mt-2">
                                <div className="stat-box">
                                    <span className="stat-value text-success">{safeCount.toLocaleString()}</span>
                                    <span className="stat-label">Verified Safe</span>
                                </div>
                                <div className="stat-box">
                                    <span className="stat-value text-danger">{(totalStudents - safeCount).toLocaleString()}</span>
                                    <span className="stat-label">Pending</span>
                                </div>
                            </div>
                            <div className="progress-bar mt-2">
                                <div
                                    className="progress-fill"
                                    style={{ width: `${(safeCount / totalStudents) * 100}% ` }}
                                ></div>
                            </div>
                            <p className="verification-desc mt-2">Edge-computed tally ensures continuous counting even during network partitions.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CrisisDashboard;
