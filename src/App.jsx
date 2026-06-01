import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import Toast from './components/Toast';
import MyProfile from './pages/MyProfile';
import MyHistory from './pages/MyHistory';
import SystemAlerts from './pages/SystemAlerts';
import Feedback from './pages/Feedback';
import PendingQueue from './pages/PendingQueue';
import { Lock, RefreshCw, Shield, LogIn } from 'lucide-react';
import './App.css';

// Pre-seeded profiles matching Eert and Gfgfg screenshots
const PROFILES = {
  eert: {
    key: 'eert',
    name: 'Eert',
    role: 'Senior Identity Verifier',
    email: '@eert',
    department: 'Student Affairs',
    membershipDate: 'Member since January 15, 2025',
    avgProcessingTime: '2.3 min',
    certificationLevel: 'Level 3 - Advanced',
    lastLogin: 'Today, 09:00 AM'
  },
  gfgfg: {
    key: 'gfgfg',
    name: 'Gfgfg',
    role: 'Identity Verifier Assistant',
    email: '@gfgfg',
    department: 'Student Affairs',
    membershipDate: 'Member since March 10, 2026',
    avgProcessingTime: '3.5 min',
    certificationLevel: 'Level 1 - Standard',
    lastLogin: 'Today, 10:15 AM'
  }
};

export default function App() {
  const [activeTab, setActiveTab] = useState('profile'); // Default to profile to show off the stats grid first
  const [currentProfile, setCurrentProfile] = useState(PROFILES.eert);
  const [isSignedOut, setIsSignedOut] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  
  // Stats matching screenshots exactly
  const [stats, setStats] = useState({
    totalVerified: 147,
    approvedToday: 12,
    rejectedToday: 3,
    accuracyRate: 98.5
  });

  // Start with empty history log matching screenshot: "No verification history yet..."
  const [history, setHistory] = useState([]);

  // System Alerts pre-loaded from screenshots
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      type: 'high-volume',
      headline: 'High Volume Alert',
      message: '15 new verification requests in the last hour. Queue is building up.',
      date: '2026-03-25 10:30 AM'
    },
    {
      id: 2,
      type: 'maintenance',
      headline: 'System Maintenance Scheduled',
      message: 'Scheduled maintenance window: March 26, 2026, 2:00 AM - 4:00 AM.',
      date: '2026-03-25 08:15 AM'
    },
    {
      id: 3,
      type: 'network-delay',
      headline: 'Blockchain Network Delay',
      message: 'Polygon network experiencing delays. Verification proofs may take longer to record.',
      date: '2026-03-24 11:45 PM'
    },
    {
      id: 4,
      type: 'policy',
      headline: 'Policy Update',
      message: 'New data retention policies effective from April 1, 2026. Please review updated guidelines.',
      date: '2026-03-24 09:00 AM'
    }
  ]);

  // Seeding pending queue with realistic student documents
  const [pendingList, setPendingList] = useState([
    {
      id: 's1',
      name: 'Marcus Aurelius',
      studentId: 'STU-992-01',
      department: 'Philosophy & Liberal Arts',
      dob: '12/09/2005',
      expires: '06/30/2029',
      urgency: 'High'
    },
    {
      id: 's2',
      name: 'Ada Lovelace',
      studentId: 'STU-482-90',
      department: 'Computer Science & Engineering',
      dob: '12/10/2004',
      expires: '06/30/2028',
      urgency: 'High'
    },
    {
      id: 's3',
      name: 'Nikola Tesla',
      studentId: 'STU-109-54',
      department: 'Electrical Engineering & Power',
      dob: '07/10/2006',
      expires: '06/30/2030',
      urgency: 'Normal'
    },
    {
      id: 's4',
      name: 'Marie Curie',
      studentId: 'STU-332-11',
      department: 'Nuclear Science & Chemistry',
      dob: '11/07/2004',
      expires: '06/30/2028',
      urgency: 'Normal'
    },
    {
      id: 's5',
      name: 'Albert Einstein',
      studentId: 'STU-589-22',
      department: 'Theoretical Physics',
      dob: '03/14/2005',
      expires: '06/30/2029',
      urgency: 'Normal'
    }
  ]);

  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'info') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Switch profiles dynamically (toggling Eert and Gfgfg)
  const toggleProfile = () => {
    const nextProfile = currentProfile.key === 'eert' ? PROFILES.gfgfg : PROFILES.eert;
    setCurrentProfile(nextProfile);
    // Switch to profile view automatically to show the details update!
    setActiveTab('profile');
    addToast(`Switched active verifier profile to ${nextProfile.name}`, 'info');
  };

  // Perform Student Verification (links Pending Queue to History and Stats)
  const handleVerifyStudent = (studentId, decision, note) => {
    const student = pendingList.find(s => s.id === studentId);
    if (!student) return;

    // Remove from queue
    setPendingList(prev => prev.filter(s => s.id !== studentId));

    // Update History log
    const now = new Date();
    const timeString = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')} ${now.getHours() >= 12 ? 'PM' : 'AM'}`;
    
    const logEntry = {
      id: Date.now().toString(),
      name: student.name,
      studentId: student.studentId,
      status: decision,
      note: note,
      time: timeString
    };
    setHistory(prev => [logEntry, ...prev]);

    // Calculate updated Stats
    setStats(prev => {
      const total = prev.totalVerified + 1;
      const approved = decision === 'Approved' ? prev.approvedToday + 1 : prev.approvedToday;
      const rejected = decision === 'Rejected' ? prev.rejectedToday + 1 : prev.rejectedToday;
      
      // Starting accuracy error count simulated:
      // Stats start at 147 Verified, 3 Rejected. Meaning 144/147 = 97.96%.
      // To keep it 98.5% we adjust accuracy as total success rate
      const totalRejections = prev.rejectedToday + (decision === 'Rejected' ? 1 : 0);
      const accuracy = Math.round(((total - totalRejections) / total) * 1000) / 10;

      return {
        totalVerified: total,
        approvedToday: approved,
        rejectedToday: rejected,
        accuracyRate: accuracy
      };
    });

    addToast(
      `${decision === 'Approved' ? 'Approved' : 'Rejected'}: ${student.name}'s identity credentials logged!`,
      decision === 'Approved' ? 'success' : 'danger'
    );
  };

  // Dismiss System Alerts
  const handleDismissAlert = (id, headline) => {
    setAlerts(prev => prev.filter(a => a.id !== id));
    addToast(`Alert "${headline}" dismissed.`, 'info');
  };

  const handleSignOut = () => {
    setUsername('');
    setPassword('');
    setIsSignedOut(true);
    addToast('Verifier profile signed out.', 'danger');
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      addToast('Please enter both username and password.', 'danger');
      return;
    }

    const lowerUser = username.toLowerCase().trim();
    if (lowerUser === 'gfgfg') {
      setCurrentProfile(PROFILES.gfgfg);
      addToast(`Signed in successfully as Gfgfg!`, 'success');
    } else if (lowerUser === 'eert') {
      setCurrentProfile(PROFILES.eert);
      addToast(`Signed in successfully as Eert!`, 'success');
    } else {
      // Create dynamic custom profile
      const formattedName = username
        .split(/[._\s]+/)
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
      
      setCurrentProfile({
        key: 'custom',
        name: formattedName,
        role: 'Authorized Identity Verifier',
        email: `@${lowerUser.replace(/\s+/g, '')}`,
        department: 'Student Affairs',
        membershipDate: 'Member since Today',
        avgProcessingTime: '2.5 min',
        certificationLevel: 'Level 2 - Authorized',
        lastLogin: 'Today, Just Now'
      });
      addToast(`Signed in successfully as ${formattedName}!`, 'success');
    }

    setIsSignedOut(false);
  };

  // Render current tab/page contents
  const renderContent = () => {
    switch (activeTab) {
      case 'pending':
        return <PendingQueue pendingList={pendingList} onVerify={handleVerifyStudent} />;
      case 'history':
        return <MyHistory history={history} />;
      case 'alerts':
        return <SystemAlerts alerts={alerts} onDismissAlert={handleDismissAlert} />;
      case 'feedback':
        return <Feedback onAddToast={addToast} />;
      case 'profile':
      default:
        return <MyProfile stats={stats} profile={currentProfile} onSignOut={handleSignOut} />;
    }
  };

  return (
    <div className="app-container">
      {/* Toast container notifications */}
      <div className="toast-container">
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            message={toast.message}
            type={toast.type}
            onClose={() => removeToast(toast.id)}
          />
        ))}
      </div>

      {/* Main Lock Screen overlay */}
      {isSignedOut ? (
        <div className="lock-screen">
          <div className="login-logo-circle">
            <Shield size={28} color="#021634" />
          </div>
          <h2 className="login-portal-title">Identity Verifier Portal</h2>
          <p className="login-portal-subtitle">University Student Enrollment System</p>

          <div className="login-card">
            <h3 className="login-card-title">Verifier Login</h3>

            <form onSubmit={handleLoginSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="form-group" style={{ textAlign: 'left' }}>
                <label className="form-label" htmlFor="username" style={{ color: '#5a738e', fontSize: '13px' }}>Username</label>
                <input
                  type="text"
                  id="username"
                  className="form-input"
                  placeholder="john.smith"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  style={{ height: '46px', borderColor: '#dcdfe6', borderRadius: '6px' }}
                  required
                />
              </div>

              <div className="form-group" style={{ textAlign: 'left' }}>
                <label className="form-label" htmlFor="password" style={{ color: '#5a738e', fontSize: '13px' }}>Password</label>
                <input
                  type="password"
                  id="password"
                  className="form-input"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{ height: '46px', borderColor: '#dcdfe6', borderRadius: '6px' }}
                  required
                />
              </div>

              <button type="submit" className="btn-submit" style={{ backgroundColor: '#021634', height: '48px', borderRadius: '6px', marginTop: '12px', width: '100%', gap: '8px' }}>
                <LogIn size={16} />
                <span>Sign In</span>
              </button>
            </form>

            <div style={{ borderTop: '1px solid #e5e9f0', marginTop: '12px', paddingBottom: '4px' }}></div>
            <p className="login-demo-text">Demo credentials: Any username and password</p>
          </div>

          <p className="login-footer-text">Authorized personnel only. All actions are logged and audited.</p>
        </div>
      ) : (
        <>
          {/* Active Navigation Sidebar */}
          <Sidebar
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            currentProfile={currentProfile}
            toggleProfile={toggleProfile}
          />

          {/* Core Content Area */}
          <main className="main-content">
            {/* Quick Profile Tab Link */}
            <div style={{ position: 'absolute', right: '48px', top: '40px', display: 'flex', gap: '12px', alignItems: 'center' }}>
              {activeTab !== 'profile' && (
                <button 
                  onClick={() => setActiveTab('profile')} 
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '8px 16px',
                    borderRadius: '8px',
                    backgroundColor: '#ffffff',
                    border: '1px solid var(--border-color)',
                    color: 'var(--text-primary)',
                    fontSize: '13px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    boxShadow: 'var(--shadow-sm)',
                    transition: 'all 0.2s'
                  }}
                  className="quick-profile-btn"
                >
                  My Profile
                </button>
              )}
              {pendingList.length === 0 && (
                <button
                  onClick={() => {
                    // Reset pending list to explore again!
                    setPendingList([
                      { id: 's1', name: 'Marcus Aurelius', studentId: 'STU-992-01', department: 'Philosophy & Liberal Arts', dob: '12/09/2005', expires: '06/30/2029', urgency: 'High' },
                      { id: 's2', name: 'Ada Lovelace', studentId: 'STU-482-90', department: 'Computer Science & Engineering', dob: '12/10/2004', expires: '06/30/2028', urgency: 'High' },
                      { id: 's3', name: 'Nikola Tesla', studentId: 'STU-109-54', department: 'Electrical Engineering & Power', dob: '07/10/2006', expires: '06/30/2030', urgency: 'Normal' },
                      { id: 's4', name: 'Marie Curie', studentId: 'STU-332-11', department: 'Nuclear Science & Chemistry', dob: '11/07/2004', expires: '06/30/2028', urgency: 'Normal' },
                      { id: 's5', name: 'Albert Einstein', studentId: 'STU-589-22', department: 'Theoretical Physics', dob: '03/14/2005', expires: '06/30/2029', urgency: 'Normal' }
                    ]);
                    addToast('Verification queue reset successfully.', 'info');
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '8px 16px',
                    borderRadius: '8px',
                    backgroundColor: '#eff6ff',
                    border: '1px solid #bfdbfe',
                    color: 'var(--color-accent)',
                    fontSize: '13px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  <RefreshCw size={14} />
                  <span>Reload Queue</span>
                </button>
              )}
            </div>

            {renderContent()}
          </main>

          {/* Footer warning policy bar */}
          <Footer />
        </>
      )}
    </div>
  );
}
