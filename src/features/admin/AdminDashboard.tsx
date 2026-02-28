import React, { useState, useEffect } from 'react';
import { Settings, Users, Activity, BarChart2, ShieldCheck, Heart, Terminal, Plus, Trash2 } from 'lucide-react';
import './Admin.css';

const DEFAULT_TIPS = [
    "Take a 5-minute offline break.",
    "Practice the 4-7-8 breathing technique.",
    "Stretch your neck and shoulders.",
    "Drink a glass of water."
];

const AdminDashboard: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'kpi' | 'logs' | 'config'>('kpi');

    // Custom Tips State
    const [tips, setTips] = useState<string[]>([]);
    const [newTip, setNewTip] = useState('');

    useEffect(() => {
        const savedTips = localStorage.getItem('edgecare_wellbeing_tips');
        if (savedTips) {
            setTips(JSON.parse(savedTips));
        } else {
            setTips(DEFAULT_TIPS);
            localStorage.setItem('edgecare_wellbeing_tips', JSON.stringify(DEFAULT_TIPS));
        }
    }, []);

    const handleAddTip = () => {
        if (!newTip.trim()) return;
        const updatedTips = [...tips, newTip.trim()];
        setTips(updatedTips);
        localStorage.setItem('edgecare_wellbeing_tips', JSON.stringify(updatedTips));
        setNewTip('');
    };

    const handleRemoveTip = (index: number) => {
        const updatedTips = tips.filter((_, i) => i !== index);
        setTips(updatedTips);
        localStorage.setItem('edgecare_wellbeing_tips', JSON.stringify(updatedTips));
    };

    return (
        <div className="admin-dashboard animate-fade-in">
            <header className="page-header">
                <div>
                    <h2>Admin Analytics & Config</h2>
                    <p>Global usage metrics, hardware health tracking, and system configuration.</p>
                </div>
            </header>

            <div className="admin-tabs">
                <button
                    className={`tab-btn ${activeTab === 'kpi' ? 'active' : ''}`}
                    onClick={() => setActiveTab('kpi')}
                >
                    <BarChart2 size={18} /> Performance KPIs
                </button>
                <button
                    className={`tab-btn ${activeTab === 'logs' ? 'active' : ''}`}
                    onClick={() => setActiveTab('logs')}
                >
                    <Terminal size={18} /> Edge Latency Logs
                </button>
                <button
                    className={`tab-btn ${activeTab === 'config' ? 'active' : ''}`}
                    onClick={() => setActiveTab('config')}
                >
                    <Settings size={18} /> Global Configuration
                </button>
            </div>

            <div className="admin-content">
                {activeTab === 'kpi' && (
                    <div className="kpi-panel">
                        <h3 className="section-title">System Metrics</h3>
                        <div className="metrics-grid">
                            <div className="metric-card">
                                <div className="metric-header">
                                    <Users size={20} className="text-primary" />
                                    <span>Avg Latency</span>
                                </div>
                                <div className="metric-value">12<span className="unit">ms</span></div>
                                <div className="metric-trend positive">↓ 4% vs cloud</div>
                            </div>
                            <div className="metric-card">
                                <div className="metric-header">
                                    <Heart size={20} className="text-primary" />
                                    <span>Wellbeing Engagements</span>
                                </div>
                                <div className="metric-value">1,248</div>
                                <div className="metric-trend positive">↑ 12% this week</div>
                            </div>
                            <div className="metric-card">
                                <div className="metric-header">
                                    <ShieldCheck size={20} className="text-primary" />
                                    <span>Privacy Score</span>
                                </div>
                                <div className="metric-value">A+</div>
                                <div className="metric-trend">Zero Cloud Pings</div>
                            </div>
                            <div className="metric-card">
                                <div className="metric-header">
                                    <Activity size={20} className="text-primary" />
                                    <span>NPU Load</span>
                                </div>
                                <div className="metric-value">14<span className="unit">%</span></div>
                                <div className="metric-trend">Optimal</div>
                            </div>
                        </div>

                        <div className="charts-grid mt-6">
                            <div className="card">
                                <div className="card-header">
                                    <h3>Accessibility Usage (Edge)</h3>
                                </div>
                                <div className="card-body">
                                    <div className="mock-chart">
                                        <div className="chart-bar"><div className="bar-fill" style={{ height: '80%' }}></div><span className="bar-label">TTS</span></div>
                                        <div className="chart-bar"><div className="bar-fill" style={{ height: '65%' }}></div><span className="bar-label">STT</span></div>
                                        <div className="chart-bar"><div className="bar-fill" style={{ height: '40%' }}></div><span className="bar-label">Contrast</span></div>
                                        <div className="chart-bar"><div className="bar-fill" style={{ height: '90%' }}></div><span className="bar-label">Dyslexia</span></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'logs' && (
                    <div className="logs-panel">
                        <h3 className="section-title">Edge Device Health</h3>
                        <div className="terminal-container">
                            <div className="terminal-header">
                                <div className="terminal-dots"><span></span><span></span><span></span></div>
                                <div className="terminal-title">local_edge_daemon - AMD NPU Monitoring</div>
                            </div>
                            <div className="terminal-body">
                                <div className="log-line"><span className="log-time">[08:42:01]</span> <span className="log-success">INFO</span> TTS Synthesis triggered. Latency: 4ms. NPU usage: 2%.</div>
                                <div className="log-line"><span className="log-time">[08:45:12]</span> <span className="log-warn">WARN</span> Ambient noise high for STT module. Applying local noise reduction.</div>
                                <div className="log-line"><span className="log-time">[08:45:15]</span> <span className="log-success">INFO</span> STT transcription complete. Offline duration: 4.2s.</div>
                                <div className="log-line"><span className="log-time">[09:01:22]</span> <span className="log-success">INFO</span> Mood logged securely to LocalStorage. Sync bypassed.</div>
                                <div className="log-line"><span className="log-time">[09:15:00]</span> <span className="log-info">SYSTEM</span> Routine hardware check: CPU Temp 42C, Ryzen AI NPU Active.</div>
                                <div className="log-line animate-pulse"><span className="log-time">[{new Date().toLocaleTimeString()}]</span> Awaiting next edge event...</div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'config' && (
                    <div className="config-panel">
                        <h3 className="section-title">System Settings</h3>

                        <div className="card">
                            <div className="card-header">
                                <h3><Heart size={20} className="inline mr-2" /> Wellbeing Tips Management</h3>
                                <span className="badge">Synced to Edge LocalStorage</span>
                            </div>
                            <div className="card-body">
                                <p className="description mb-4">
                                    Manage the daily stress-relief tips visible to students in the Wellbeing Companion.
                                    Changes here save immediately to local storage.
                                </p>

                                <div className="tips-list">
                                    {tips.map((tip, idx) => (
                                        <div key={idx} className="tip-item">
                                            <span>{tip}</span>
                                            <button className="icon-btn text-danger" onClick={() => handleRemoveTip(idx)} title="Remove Tip">
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    ))}

                                    {tips.length === 0 && (
                                        <div className="text-center py-4 description">No tips currently configured. Add one below!</div>
                                    )}
                                </div>

                                <div className="add-tip-form mt-4">
                                    <input
                                        type="text"
                                        placeholder="Enter a new wellbeing tip..."
                                        value={newTip}
                                        onChange={(e) => setNewTip(e.target.value)}
                                        onKeyDown={(e) => e.key === 'Enter' && handleAddTip()}
                                    />
                                    <button className="btn btn-primary" onClick={handleAddTip} disabled={!newTip.trim()}>
                                        <Plus size={18} /> Add
                                    </button>
                                </div>

                            </div>
                        </div>

                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
