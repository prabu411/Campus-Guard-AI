import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import './App.css';

import AccessibilityHub from './features/accessibility/AccessibilityHub';
import WellbeingCompanion from './features/wellbeing/WellbeingCompanion';
import CrisisDashboard from './features/crisis/CrisisDashboard';
import AdminDashboard from './features/admin/AdminDashboard';
import HomeDashboard from './features/home/Dashboard';

import SmartClassroom from './features/classroom/SmartClassroom';
import ProEdge from './features/edge/ProEdge';
import { CrisisProvider } from './context/CrisisContext';

function App() {
  const [theme, setTheme] = useState<'light' | 'dark' | 'high-contrast'>('light');

  // Apply theme to body
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <CrisisProvider>
      <Router>
        <Layout theme={theme} setTheme={setTheme}>
          <Routes>
            <Route path="/" element={<HomeDashboard />} />
            <Route path="/classroom" element={<SmartClassroom />} />
            <Route path="/accessibility" element={<AccessibilityHub />} />
            <Route path="/wellbeing" element={<WellbeingCompanion />} />
            <Route path="/crisis" element={<CrisisDashboard />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/edge" element={<ProEdge />} />
          </Routes>
        </Layout>
      </Router>
    </CrisisProvider>
  );
}

export default App;
