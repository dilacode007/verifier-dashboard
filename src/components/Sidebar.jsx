import React from 'react';
import { Clock, History, Bell, MessageSquare, Shield } from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab, currentProfile, toggleProfile }) {
  const menuItems = [
    { id: 'pending', name: 'Pending Queue', icon: Clock },
    { id: 'history', name: 'My History', icon: History },
    { id: 'alerts', name: 'System Alerts', icon: Bell },
    { id: 'feedback', name: 'Feedback', icon: MessageSquare },
  ];

  return (
    <aside className="sidebar">
      <div>
        <div className="sidebar-header">
          <Shield size={24} color="#3b82f6" />
          <h1 className="sidebar-title">Identity Verifier</h1>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
              >
                <IconComponent size={20} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="sidebar-footer">
        <div 
          className="profile-trigger-card" 
          onClick={toggleProfile}
          title="Click to switch between Eert and Gfgfg profiles"
        >
          <div className="avatar-badge-circle">
            {currentProfile.name.charAt(0)}
          </div>
          <div className="profile-trigger-info">
            <span className="profile-trigger-name">{currentProfile.name}</span>
            <span className="profile-trigger-sub">View Profile</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
