import React, { useState } from 'react';
import { BookOpen, FileText, CheckCircle, Tag } from 'lucide-react';
import './SmartClassroom.css';

const SmartClassroom: React.FC = () => {
    const [inputText, setInputText] = useState('');
    const [summary, setSummary] = useState('');
    const [tags, setTags] = useState<string[]>([]);
    const [isProcessing, setIsProcessing] = useState(false);
    const [attendanceLog, setAttendanceLog] = useState<{ id: string, name: string, time: string }[]>([]);
    const [attendanceStatus, setAttendanceStatus] = useState<'idle' | 'verifying' | 'success'>('idle');

    const handleSummarize = () => {
        if (!inputText) return;
        setIsProcessing(true);

        // Simulate local AI processing delay
        setTimeout(() => {
            // Very basic local mock for "summarization" and "tagging"
            const words = inputText.split(' ');
            const mockSummary = "AI Summary: " + words.slice(0, Math.min(20, words.length)).join(' ') + "... (Generated using local edge NLP mock)";

            const mockTags = ['Lecture Notes'];
            if (inputText.toLowerCase().includes('history')) mockTags.push('History 101');
            if (inputText.toLowerCase().includes('science')) mockTags.push('Biology');
            if (inputText.toLowerCase().includes('math')) mockTags.push('Calculus');

            setSummary(mockSummary);
            setTags(mockTags);
            setIsProcessing(false);
        }, 1200);
    };

    const handleVerifyAttendance = () => {
        setAttendanceStatus('verifying');

        // Simulate Edge local verification
        setTimeout(() => {
            setAttendanceStatus('success');
            setAttendanceLog(prev => [{
                id: Math.random().toString(36).substr(2, 9),
                name: "Current User (Ganeshprabu)",
                time: new Date().toLocaleTimeString()
            }, ...prev]);

            setTimeout(() => setAttendanceStatus('idle'), 3000);
        }, 1500);
    };

    return (
        <div className="smart-classroom animate-fade-in">
            <header className="page-header">
                <div>
                    <h2>Smart Classroom Tools</h2>
                    <p>AI Lecture Summarizer, Automated Note Organizer, and Privacy-Safe Attendance.</p>
                </div>
            </header>

            <div className="classroom-grid">
                {/* Lecture Summarizer & Note Organizer */}
                <div className="card span-2">
                    <div className="card-header">
                        <h3><BookOpen /> AI Lecture Summarizer & Organizer</h3>
                    </div>
                    <div className="card-body">
                        <p className="description mb-4">
                            Paste your messy lecture notes or transcript below. The local edge AI will summarize the key points and organize them with tags automatically.
                        </p>

                        <div className="input-group">
                            <textarea
                                rows={6}
                                placeholder="Paste lecture transcript here..."
                                value={inputText}
                                onChange={(e) => setInputText(e.target.value)}
                            />
                        </div>

                        <div className="card-actions mt-4">
                            <button
                                className="btn btn-primary"
                                onClick={handleSummarize}
                                disabled={isProcessing || !inputText}
                            >
                                {isProcessing ? 'Processing locally...' : <><FileText size={18} /> Generate Summary & Organize</>}
                            </button>
                        </div>

                        {/* Results Output */}
                        {summary && (
                            <div className="results-container mt-6 animate-fade-in">
                                <h4>Organized Notes</h4>
                                <div className="tags-container mb-2 mt-2">
                                    {tags.map((tag: string, idx: number) => (
                                        <span key={idx} className="tag-badge"><Tag size={14} /> {tag}</span>
                                    ))}
                                </div>
                                <div className="summary-box">
                                    {summary}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Privacy-Safe Attendance */}
                <div className="card">
                    <div className="card-header">
                        <h3><CheckCircle /> Privacy-Safe Attendance</h3>
                    </div>
                    <div className="card-body">
                        <p className="description mb-4">
                            Opt-in facial/voice verification running fully on the edge. No biometric data is sent to the cloud.
                        </p>

                        {attendanceStatus === 'idle' && (
                            <button className="btn btn-verify mx-auto w-full" onClick={handleVerifyAttendance}>
                                Verify Presence Locally
                            </button>
                        )}
                        {attendanceStatus === 'verifying' && (
                            <div className="verifying-state pulse-soft text-center py-4">
                                Analyzing local biometrics...
                            </div>
                        )}
                        {attendanceStatus === 'success' && (
                            <div className="success-state text-success text-center py-4 font-bold">
                                <CheckCircle className="inline mr-2" /> Verified Present
                            </div>
                        )}
                        {/* Log Output */}
                        <div className="attendance-log mt-6">
                            <h4>Local Verification Log</h4>
                            {attendanceLog.length === 0 ? (
                                <p className="description text-sm mt-2">No verifications today.</p>
                            ) : (
                                <ul className="log-list mt-2">
                                    {attendanceLog.map((log: { id: string, name: string, time: string }) => (
                                        <li key={log.id}>
                                            <span className="log-time">{log.time}</span>
                                            <span className="log-event">{log.name}</span>
                                            <span className="log-status success">Logged</span>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SmartClassroom;
