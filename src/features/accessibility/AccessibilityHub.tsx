import React, { useState, useEffect, useRef } from 'react';
import { Volume2, Mic, Eye } from 'lucide-react';
import './Accessibility.css';

// Type definitions for Speech Recognition
declare global {
    interface Window {
        SpeechRecognition: any;
        webkitSpeechRecognition: any;
    }
}

const AccessibilityHub: React.FC = () => {
    const [ttsText, setTtsText] = useState('Welcome to EdgeCare. This text can be read aloud using the power of local edge AI without needing a cloud connection.');
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const [sttText, setSttText] = useState('');
    const [isSimpleReading, setIsSimpleReading] = useState(false);

    const recognitionRef = useRef<any>(null);

    // Initialize Speech Recognition
    useEffect(() => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRecognition) {
            recognitionRef.current = new SpeechRecognition();
            recognitionRef.current.continuous = true;
            recognitionRef.current.interimResults = true;

            recognitionRef.current.onresult = (event: any) => {
                let interimTranscript = '';
                let finalTranscript = '';

                for (let i = event.resultIndex; i < event.results.length; ++i) {
                    if (event.results[i].isFinal) {
                        finalTranscript += event.results[i][0].transcript;
                    } else {
                        interimTranscript += event.results[i][0].transcript;
                    }
                }

                if (finalTranscript) {
                    setSttText(prev => prev + ' ' + finalTranscript);
                }
            };

            recognitionRef.current.onerror = (event: any) => {
                console.error('Speech recognition error', event.error);
                setIsListening(false);
            };

            recognitionRef.current.onend = () => {
                if (isListening) {
                    // Auto-restart if it was stopped automatically but user still wants to listen
                    try {
                        recognitionRef.current.start();
                    } catch (e) {
                        setIsListening(false);
                    }
                }
            };
        }

        return () => {
            if (recognitionRef.current) {
                recognitionRef.current.stop();
            }
        };
    }, []);

    const handleTTS = () => {
        if ('speechSynthesis' in window) {
            if (isSpeaking) {
                window.speechSynthesis.cancel();
                setIsSpeaking(false);
            } else {
                const utterance = new SpeechSynthesisUtterance(ttsText);
                utterance.onend = () => setIsSpeaking(false);
                window.speechSynthesis.speak(utterance);
                setIsSpeaking(true);
            }
        } else {
            alert("Text-to-speech is not supported in this browser.");
        }
    };

    const toggleSTT = () => {
        if (recognitionRef.current) {
            if (isListening) {
                recognitionRef.current.stop();
                setIsListening(false);
            } else {
                setSttText('');
                try {
                    recognitionRef.current.start();
                    setIsListening(true);
                } catch (e) {
                    console.error(e);
                }
            }
        } else {
            alert("Speech recognition is not supported in this browser.");
        }
    };

    const clearSttText = () => setSttText('');

    return (
        <div className="accessibility-hub animate-fade-in">
            <header className="page-header">
                <div>
                    <h2>Accessibility Hub</h2>
                    <p>Tools designed to support diverse learners running locally on your AMD device.</p>
                </div>
            </header>

            <div className="hub-grid">
                {/* Text to Speech Card */}
                <div className="card">
                    <div className="card-header">
                        <h3><Volume2 /> Text-to-Speech Reader</h3>
                    </div>
                    <div className="card-body">
                        <p className="description">Enter text below to have it read aloud. This process runs entirely on your device, ensuring privacy and low-latency response.</p>
                        <textarea
                            rows={4}
                            value={ttsText}
                            onChange={(e) => setTtsText(e.target.value)}
                            className={isSimpleReading ? 'simple-reading-mode' : ''}
                        ></textarea>
                        <div className="card-actions">
                            <button className={`btn ${isSpeaking ? 'btn-secondary' : 'btn-primary'}`} onClick={handleTTS}>
                                <Volume2 size={18} /> {isSpeaking ? 'Stop Reading' : 'Read Aloud'}
                            </button>
                            <button className={`btn btn-secondary ${isSimpleReading ? 'active-outline' : ''}`} onClick={() => setIsSimpleReading(!isSimpleReading)}>
                                <Eye size={18} /> {isSimpleReading ? 'Disable Simple Mode' : 'Enable Simple Reading Mode'}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Speech to Text Card */}
                <div className="card">
                    <div className="card-header">
                        <h3><Mic /> Speech-to-Text Notes</h3>
                    </div>
                    <div className="card-body">
                        <p className="description">Dictate notes easily. Audio is processed using local device capabilities where supported.</p>
                        <div className="stt-display">
                            {sttText || <span className="placeholder-text">Your dictated text will appear here...</span>}
                        </div>
                        <div className="card-actions">
                            <button className={`btn ${isListening ? 'btn-danger pulse-recording' : 'btn-primary'}`} onClick={toggleSTT}>
                                <Mic size={18} /> {isListening ? 'Stop Recording' : 'Start Dictation'}
                            </button>
                            {sttText && (
                                <button className="btn btn-secondary" onClick={clearSttText}>Clear</button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AccessibilityHub;
