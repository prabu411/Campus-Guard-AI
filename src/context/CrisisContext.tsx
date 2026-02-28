import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

export type AlertType = 'none' | 'heatwave' | 'flood' | 'general';

interface CrisisContextType {
    activeAlert: AlertType;
    broadcastMessage: string;
    setActiveAlert: (type: AlertType) => void;
    setBroadcastMessage: (msg: string) => void;
}

const CrisisContext = createContext<CrisisContextType | undefined>(undefined);

export const CrisisProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [activeAlert, setActiveAlert] = useState<AlertType>('none');
    const [broadcastMessage, setBroadcastMessage] = useState('');

    return (
        <CrisisContext.Provider value={{ activeAlert, broadcastMessage, setActiveAlert, setBroadcastMessage }}>
            {children}
        </CrisisContext.Provider>
    );
};

export const useCrisisAlerts = () => {
    const context = useContext(CrisisContext);
    if (!context) {
        throw new Error('useCrisisAlerts must be used within a CrisisProvider');
    }
    return context;
};
