import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Volume2, Heart, AlertTriangle, ShieldAlert, GraduationCap, Cpu } from 'lucide-react';
import './Sidebar.css';

const Sidebar: React.FC = () => {
    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <ShieldAlert size={32} className="logo-icon" />
                <h2>EdgeCare</h2>
            </div>
            <nav className="sidebar-nav">
                <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <LayoutDashboard size={20} />
                    <span>Dashboard</span>
                </NavLink>
                <NavLink to="/classroom" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <GraduationCap size={20} />
                    <span>Smart Classroom</span>
                </NavLink>
                <NavLink to="/accessibility" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <Volume2 size={20} />
                    <span>Accessibility Hub</span>
                </NavLink>
                <NavLink to="/wellbeing" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <Heart size={20} />
                    <span>Wellbeing Companion</span>
                </NavLink>
                <NavLink to="/crisis" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <AlertTriangle size={20} />
                    <span>Crisis Dashboard</span>
                </NavLink>
                <NavLink to="/admin" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <ShieldAlert size={20} />
                    <span>Admin Analytics</span>
                </NavLink>
                <NavLink to="/edge" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <Cpu size={20} />
                    <span>Pro-Level Edge</span>
                </NavLink>
            </nav>
            <div className="sidebar-footer">
                <p>AMD Edge Inference</p>
            </div>
        </aside>
    );
};

export default Sidebar;
