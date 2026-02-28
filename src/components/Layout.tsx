import React, { type ReactNode } from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import './Layout.css';

interface LayoutProps {
    children: ReactNode;
    theme: 'light' | 'dark' | 'high-contrast';
    setTheme: (theme: 'light' | 'dark' | 'high-contrast') => void;
}

const Layout: React.FC<LayoutProps> = ({ children, theme, setTheme }) => {
    return (
        <div className="app-layout">
            <Sidebar />
            <div className="main-wrapper">
                <Topbar theme={theme} setTheme={setTheme} />
                <main className="main-content">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default Layout;
