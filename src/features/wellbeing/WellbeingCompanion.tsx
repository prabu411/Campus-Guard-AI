import React, { useState, useEffect } from 'react';
import { Heart, Activity, Coffee, Brain, Send } from 'lucide-react';
import './Wellbeing.css';

interface MoodEntry {
    date: string;
    mood: 'good' | 'neutral' | 'bad';
    note: string;
}

const WellbeingCompanion: React.FC = () => {
    const [mood, setMood] = useState<'good' | 'neutral' | 'bad' | null>(null);
    const [note, setNote] = useState('');
    const [history, setHistory] = useState<MoodEntry[]>([]);
    const [language, setLanguage] = useState<'en' | 'es'>('en');

    // Dynamic Stress Relief Tips
    const [stressTips, setStressTips] = useState<string[]>([]);

    useEffect(() => {
        const savedHistory = localStorage.getItem('edgecare_mood_history');
        if (savedHistory) {
            setHistory(JSON.parse(savedHistory));
        }

        // Fetch dynamically from Admin Config
        const savedTips = localStorage.getItem('edgecare_wellbeing_tips');
        if (savedTips) {
            setStressTips(JSON.parse(savedTips));
        } else {
            setStressTips([
                "Take a 5-minute offline break.",
                "Practice the 4-7-8 breathing technique.",
                "Stretch your neck and shoulders.",
                "Drink a glass of water."
            ]);
        }
    }, []);

    const handleSaveMood = () => {
        if (!mood) return;

        const newEntry: MoodEntry = {
            date: new Date().toISOString(),
            mood,
            note
        };

        const updatedHistory = [newEntry, ...history];
        setHistory(updatedHistory);
        localStorage.setItem('edgecare_mood_history', JSON.stringify(updatedHistory));

        setMood(null);
        setNote('');
        alert(language === 'en' ? "Mood logged successfully!" : "¡Estado de ánimo registrado!");
    };

    const translations = {
        en: {
            title: "Wellbeing Companion",
            desc: "Local sentiment tracking and stress relief tools. Your data stays on your device.",
            checkIn: "Daily Mood Check-in",
            btnGood: "Feeling Good",
            btnNeutral: "Okay / Neutral",
            btnBad: "Stressed / Overwhelmed",
            placeholder: "Optional: Add a private note about how you feel...",
            saveBtn: "Save Securely to Edge",
            historyTitle: "Local Mood History",
            tipsTitle: "Stress Relief Suggestions",
            burnout: "Burnout Early Warning",
            burnoutDesc: "Your recent local logs suggest elevated stress levels. Consider taking a mental health day or using the offline breathing coach.",
            langToggle: "Switch to Spanish (Simulated Edge Translation)"
        },
        es: {
            title: "Compañero de Bienestar",
            desc: "Seguimiento de sentimientos local y alivio del estrés. Sus datos permanecen en su dispositivo.",
            checkIn: "Registro de estado de ánimo diario",
            btnGood: "Me siento bien",
            btnNeutral: "Normal / Neutral",
            btnBad: "Estresado / Abrumado",
            placeholder: "Opcional: Agregue una nota privada sobre cómo se siente...",
            saveBtn: "Guardar de forma segura (Local)",
            historyTitle: "Historial de estado de ánimo local",
            tipsTitle: "Sugerencias para aliviar el estrés",
            burnout: "Alerta temprana de agotamiento",
            burnoutDesc: "Sus registros locales recientes sugieren niveles elevados de estrés. Considere tomarse un día de salud mental o usar el entrenador de respiración fuera de línea.",
            langToggle: "Cambiar a Inglés"
        }
    };

    const t = translations[language];

    // Simple localized logic to check for "burnout"
    const isStressedRecently = history.slice(0, 3).filter(log => log.mood === 'bad').length >= 2;

    return (
        <div className="wellbeing-companion animate-fade-in">
            <header className="page-header">
                <div>
                    <h2>{t.title}</h2>
                    <p>{t.desc}</p>
                </div>
                <button
                    className="btn btn-secondary"
                    onClick={() => setLanguage(lang => lang === 'en' ? 'es' : 'en')}
                >
                    {t.langToggle}
                </button>
            </header>

            <div className="wellbeing-grid">
                {/* Mood Logger */}
                <div className="card">
                    <div className="card-header">
                        <h3><Heart className="mr-2 inline" /> {t.checkIn}</h3>
                    </div>
                    <div className="card-body">
                        <div className="mood-selectors">
                            <button
                                className={`mood-btn ${mood === 'good' ? 'active-good' : ''}`}
                                onClick={() => setMood('good')}
                            >
                                <span className="emoji">😊</span> {t.btnGood}
                            </button>
                            <button
                                className={`mood-btn ${mood === 'neutral' ? 'active-neutral' : ''}`}
                                onClick={() => setMood('neutral')}
                            >
                                <span className="emoji">😐</span> {t.btnNeutral}
                            </button>
                            <button
                                className={`mood-btn ${mood === 'bad' ? 'active-bad' : ''}`}
                                onClick={() => setMood('bad')}
                            >
                                <span className="emoji">😔</span> {t.btnBad}
                            </button>
                        </div>

                        <textarea
                            className="mood-note mt-4"
                            rows={3}
                            placeholder={t.placeholder}
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                        />

                        <button
                            className="btn btn-primary mt-4 w-full"
                            disabled={!mood}
                            onClick={handleSaveMood}
                        >
                            <Send size={18} /> {t.saveBtn}
                        </button>
                    </div>
                </div>

                {/* Dashboard / Tips */}
                <div className="card">
                    <div className="card-header">
                        <h3><Coffee className="mr-2 inline" /> {t.tipsTitle}</h3>
                    </div>
                    <div className="card-body">
                        <ul className="log-list">
                            {stressTips.map((tip, idx) => (
                                <li key={idx} style={{ padding: '0.75rem', backgroundColor: 'var(--bg-surface)', borderRadius: '6px' }}>
                                    {tip}
                                </li>
                            ))}
                        </ul>

                        {isStressedRecently && (
                            <div className="burnout-warning mt-6 animate-fade-in">
                                <h4><Activity size={18} className="inline mr-2" /> {t.burnout}</h4>
                                <p>{t.burnoutDesc}</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* History */}
                <div className="card span-2">
                    <div className="card-header">
                        <h3><Brain className="mr-2 inline" /> {t.historyTitle}</h3>
                    </div>
                    <div className="card-body">
                        {history.length === 0 ? (
                            <p className="description" style={{ textAlign: 'center', padding: '2rem' }}>
                                No local data found. Log your mood to see history.
                            </p>
                        ) : (
                            <div className="history-grid">
                                {history.map((entry, idx) => (
                                    <div key={idx} className={`history-item history-${entry.mood}`}>
                                        <div className="history-date">
                                            {new Date(entry.date).toLocaleDateString()}
                                            <span className="history-time">{new Date(entry.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                        </div>
                                        {entry.note && <div className="history-note">"{entry.note}"</div>}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WellbeingCompanion;
