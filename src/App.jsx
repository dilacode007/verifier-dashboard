import React, { useState, useEffect, useCallback, useMemo } from 'react';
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

// ─── Constants ───────────────────────────────────────────────────────────────
const API = `http://${window.location.hostname}:5000/api/verifier`;

function authHeaders() {
  const token = localStorage.getItem('verifierToken');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

export default function App() {
  const [activeTab, setActiveTab] = useState('pending');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [currentProfile, setCurrentProfile] = useState(() => {
    try { return JSON.parse(localStorage.getItem('verifierUser')) } catch { return null }
  });
  const [isSignedOut, setIsSignedOut] = useState(() => !localStorage.getItem('verifierToken'));
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  
  // API State
  const [pendingList, setPendingList] = useState([]);
  const [pendingLoading, setPendingLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [stats, setStats] = useState({
    totalVerified: 0,
    approvedToday: 0,
    rejectedToday: 0,
    accuracyRate: 100
  });

  const [toasts, setToasts] = useState([]);
  
  // Static Alerts for demo purposes
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      type: 'high-volume',
      headline: 'System Connected',
      message: 'Verifier dashboard is successfully connected to the live backend database.',
      date: new Date().toLocaleString()
    },
    {
      id: 2,
      type: 'maintenance',
      headline: 'Image Review Reminder',
      message: 'Always verify both the ID document and live selfie match before approving.',
      date: ''
    }
  ]);

  const addToast = (message, type = 'info') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const fetchQueue = useCallback(async () => {
    setPendingLoading(true);
    try {
      const res = await fetch(`${API}/queue`, { headers: authHeaders() });
      if (res.status === 401) { handleSignOut(); return; }
      const data = await res.json();
      setPendingList(data.queue || []);
    } catch (err) {
      console.error('Failed to load queue:', err);
    } finally {
      setPendingLoading(false);
    }
  }, []);

  const fetchHistory = useCallback(async () => {
    setHistoryLoading(true);
    try {
      const res = await fetch(`${API}/history`, { headers: authHeaders() });
      if (res.status === 401) { handleSignOut(); return; }
      const data = await res.json();
      setHistory(data.history || []);
    } catch (err) {
      console.error('Failed to load history:', err);
    } finally {
      setHistoryLoading(false);
    }
  }, []);

  const fetchStats = useCallback(async () => {
    try {
      const res = await fetch(`${API}/stats`, { headers: authHeaders() });
      if (!res.ok) return;
      const data = await res.json();
      const total = data.total || 0;
      const rejections = data.rejected || 0;
      const accuracy = total > 0 ? Math.round(((total - rejections) / total) * 1000) / 10 : 100;

      setStats({ 
        totalVerified: total, 
        approvedToday: data.approved || 0, 
        rejectedToday: rejections,
        accuracyRate: accuracy
      });
    } catch { /* silent */ }
  }, []);

  useEffect(() => {
    if (!isSignedOut) {
      fetchQueue();
      fetchHistory();
      fetchStats();
    }
  }, [isSignedOut, fetchQueue, fetchHistory, fetchStats]);

  // Handle Tab navigation mapping to data refreshing
  useEffect(() => {
    if (isSignedOut) return;
    if (activeTab === 'pending') fetchQueue();
    if (activeTab === 'history') fetchHistory();
    if (activeTab === 'profile') fetchStats();
  }, [activeTab, isSignedOut, fetchQueue, fetchHistory, fetchStats]);

  // Perform Student Verification
  const handleVerifyStudent = async (studentId, decision, note) => {
    const student = pendingList.find(s => s.id === studentId);
    if (!student) return;

    try {
      const res = await fetch(`${API}/queue/${student.id}/decide`, {
        method: 'PUT',
        headers: authHeaders(),
        body: JSON.stringify({ decision, notes: note }),
      });
      if (!res.ok) {
        const err = await res.json();
        addToast(`Error: ${err.error || 'Decision failed'}`, 'danger');
        return;
      }
      
      // Optimistically remove from queue
      setPendingList((prev) => prev.filter((s) => s.id !== student.id));

      // Add to local history immediately
      const now = new Date().toLocaleString();
      setHistory((prev) => [{ ...student, decision, decidedAt: now, notes: note }, ...prev]);

      addToast(
        `${decision === 'Approved' ? 'Approved' : 'Rejected'}: ${student.name}'s identity credentials logged!`,
        decision === 'Approved' ? 'success' : 'danger'
      );

      // Refresh stats in background
      fetchStats();
    } catch {
      addToast('Network error. Please try again.', 'danger');
    }
  };

  const handleDismissAlert = (id, headline) => {
    setAlerts(prev => prev.filter(a => a.id !== id));
    addToast(`Alert "${headline}" dismissed.`, 'info');
  };

  const handleSignOut = () => {
    localStorage.removeItem('verifierToken');
    localStorage.removeItem('verifierUser');
    setIsSignedOut(true);
    setCurrentProfile(null);
    setPendingList([]);
    setHistory([]);
    setUsername('');
    setPassword('');
    addToast('Verifier profile signed out.', 'info');
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      addToast('Please enter both email and password.', 'danger');
      return;
    }
    
    setLoginLoading(true);
    try {
      const res = await fetch(`${API}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: username.trim(), password }),
      });
      const data = await res.json();
      if (!res.ok) {
        addToast(data.error || 'Login failed. Please check your credentials.', 'danger');
        return;
      }
      
      // Map API profile to component format
      const profile = {
        key: data.verifier.id || 'verifier',
        name: data.verifier.name || 'Verifier',
        role: data.verifier.role === 'verifier' ? 'Identity Verifier' : (data.verifier.role || 'Staff'),
        email: data.verifier.email,
        department: data.verifier.department || 'Student Affairs',
        membershipDate: `Member since ${new Date().toLocaleDateString()}`,
        avgProcessingTime: '2.5 min',
        certificationLevel: 'Level 2 - Authorized',
        lastLogin: data.verifier.lastLogin ? new Date(data.verifier.lastLogin).toLocaleString() : 'Just now'
      };

      localStorage.setItem('verifierToken', data.token);
      localStorage.setItem('verifierUser', JSON.stringify(profile));
      
      setCurrentProfile(profile);
      setIsSignedOut(false);
      setActiveTab('pending');
      addToast(`Signed in successfully as ${profile.name}!`, 'success');
    } catch {
      addToast('Unable to reach the server. Make sure the backend is running.', 'danger');
    } finally {
      setLoginLoading(false);
    }
  };

  const toggleProfile = () => {
    setActiveTab('profile');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'pending':
        return <PendingQueue pendingList={pendingList} loading={pendingLoading} onVerify={handleVerifyStudent} onRefresh={fetchQueue} />;
      case 'history':
        return <MyHistory history={history} loading={historyLoading} />;
      case 'alerts':
        return <SystemAlerts alerts={alerts} onDismissAlert={handleDismissAlert} />;
      case 'feedback':
        return <Feedback onAddToast={addToast} />;
      case 'profile':
      default:
        return <MyProfile stats={stats} profile={currentProfile} onSignOut={handleSignOut} onProfileUpdate={(p) => {
          const updated = { ...currentProfile, ...p };
          setCurrentProfile(updated);
          localStorage.setItem('verifierUser', JSON.stringify(updated));
        }} />;
    }
  };

  return (
    <div className={`app-container ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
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
                <label className="form-label" htmlFor="username" style={{ color: '#5a738e', fontSize: '13px' }}>Email</label>
                <input
                  type="email"
                  id="username"
                  className="form-input"
                  placeholder="verifier@ms.sab.ac.lk"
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

              <button type="submit" disabled={loginLoading} className="btn-submit" style={{ backgroundColor: '#021634', height: '48px', borderRadius: '6px', marginTop: '12px', width: '100%', gap: '8px' }}>
                <LogIn size={16} />
                <span>{loginLoading ? 'Signing In...' : 'Sign In'}</span>
              </button>
            </form>

            <div style={{ borderTop: '1px solid #e5e9f0', marginTop: '12px', paddingBottom: '4px' }}></div>
            <p className="login-demo-text">Authorized personnel only. All actions are logged and audited.</p>
          </div>
        </div>
      ) : (
        <>
          <Sidebar
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            currentProfile={currentProfile}
            toggleProfile={toggleProfile}
            onSignOut={handleSignOut}
            isCollapsed={sidebarCollapsed}
            toggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
          />

          <main className="main-content">
            {/* Quick Profile Tab Link */}
            <div className="quick-actions-bar">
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

          <Footer />
        </>
      )}
    </div>
  );
}
