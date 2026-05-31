import { useCallback, useEffect, useMemo, useState } from 'react'
import './App.css'

// ─── Constants ───────────────────────────────────────────────────────────────
const API = `http://${window.location.hostname}:5000/api/verifier`

function authHeaders() {
  const token = localStorage.getItem('verifierToken')
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  }
}

const navItems = [
  { id: 'queue', label: 'Pending Queue', icon: 'clock' },
  { id: 'history', label: 'My History', icon: 'file' },
  { id: 'alerts', label: 'System Alerts', icon: 'alert' },
  { id: 'feedback', label: 'Feedback', icon: 'message' },
]

// ─── SVG Icon helper ──────────────────────────────────────────────────────────
function Icon({ name }) {
  const paths = {
    shield: <path d="M12 3.3 5.5 6.1v5.1c0 4 2.7 7.7 6.5 8.8 3.8-1.1 6.5-4.8 6.5-8.8V6.1L12 3.3Z" />,
    clock: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7.5v5l3.4 2" />
      </>
    ),
    file: (
      <>
        <path d="M7 3.5h6l4 4V20H7V3.5Z" />
        <path d="M13 3.5V8h4M9.5 12h5M9.5 15.5h5" />
      </>
    ),
    alert: (
      <>
        <path d="M12 4 3.5 19h17L12 4Z" />
        <path d="M12 9v4M12 16h.01" />
      </>
    ),
    message: <path d="M5 6h14v9H9l-4 4V6Z" />,
    check: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="m8.5 12.2 2.2 2.2 4.8-5" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="3.2" />
        <path d="M5.8 19c.8-3.4 3-5.1 6.2-5.1s5.4 1.7 6.2 5.1" />
      </>
    ),
    send: (
      <>
        <path d="M20 4 9.5 14.5" />
        <path d="m20 4-6.5 16-4-5.5L4 10.5 20 4Z" />
      </>
    ),
    signout: (
      <>
        <path d="M9 5H5v14h4M14 8l4 4-4 4M18 12H9" />
      </>
    ),
    signin: (
      <>
        <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3" />
      </>
    ),
    lock: (
      <>
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </>
    ),
    refresh: (
      <>
        <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
        <path d="M21 3v5h-5" />
      </>
    ),
    image: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <path d="m21 15-5-5L5 21" />
      </>
    ),
  }
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}

// ─── Login ────────────────────────────────────────────────────────────────────
function Login({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await fetch(`${API}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || 'Login failed. Please check your credentials.')
        return
      }
      localStorage.setItem('verifierToken', data.token)
      localStorage.setItem('verifierUser', JSON.stringify(data.verifier))
      onLogin(data.verifier)
    } catch {
      setError('Unable to reach the server. Make sure the backend is running.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="login-screen">
      <section className="login-panel" aria-label="Verifier login">
        <div className="login-brand">
          <span className="brand-mark">
            <Icon name="shield" />
          </span>
          <h1>Identity Verifier Portal</h1>
          <p>University Student Enrollment System</p>
        </div>

        <form className="login-card" onSubmit={handleSubmit}>
          <h2>Verifier Login</h2>
          {error && (
            <p style={{ color: '#dc2626', background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 8, padding: '0.6rem 0.9rem', fontSize: '0.85rem', marginBottom: '0.5rem' }}>
              {error}
            </p>
          )}
          <label style={{ gap: '6px' }}>
            Email Address
            <div className="input-wrapper" style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <div style={{ position: 'absolute', left: '16px', color: '#94a3b8', display: 'flex' }}>
                <Icon name="user" />
              </div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="verifier@ms.sab.ac.lk"
                required
                style={{ paddingLeft: '48px', background: '#eef2f6', border: '1px solid #dbe4ed', borderRadius: '8px', minHeight: '52px', fontWeight: '500' }}
              />
            </div>
          </label>
          <label style={{ gap: '6px' }}>
            Password
            <div className="input-wrapper" style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <div style={{ position: 'absolute', left: '16px', color: '#94a3b8', display: 'flex' }}>
                <Icon name="lock" />
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                style={{ paddingLeft: '48px', background: '#eef2f6', border: '1px solid #dbe4ed', borderRadius: '8px', minHeight: '52px', fontWeight: '500' }}
              />
            </div>
          </label>
          <button className="primary-button" type="submit" disabled={loading} style={{ marginTop: '10px', minHeight: '56px', fontSize: '1.1rem' }}>
            <Icon name="signin" />
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        <p className="security-note">Authorized personnel only. All actions are logged and audited.</p>
      </section>
    </main>
  )
}

// ─── Sidebar ──────────────────────────────────────────────────────────────────
function Sidebar({ activePage, onNavigate, onLogout, verifier }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-title">Identity Verifier</div>
      <nav className="nav-list" aria-label="Main navigation">
        {navItems.map((item) => (
          <button
            className={`nav-item ${activePage === item.id ? 'active' : ''}`}
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
          >
            <Icon name={item.icon} />
            {item.label}
          </button>
        ))}
      </nav>
      <button className="profile-link" type="button" onClick={() => onNavigate('profile')}>
        <span className="avatar">{(verifier?.name || 'V').slice(0, 1).toUpperCase()}</span>
        <span>
          <strong>{verifier?.name || 'Verifier'}</strong>
          <small>View Profile</small>
        </span>
      </button>
      <button className="mobile-logout" type="button" onClick={onLogout}>
        <Icon name="signout" />
        Sign Out
      </button>
    </aside>
  )
}

// ─── Shell ────────────────────────────────────────────────────────────────────
function DashboardShell({ activePage, children, onNavigate, onLogout, verifier }) {
  return (
    <div className="app-shell">
      <Sidebar activePage={activePage} onNavigate={onNavigate} onLogout={onLogout} verifier={verifier} />
      <div className="workspace">
        <div className="workspace-scroll">{children}</div>
        <footer className="footer-warning">
          <span>!</span> Do not store personal images permanently.{' '}
          <a href="#guidelines">Review guidelines</a>
        </footer>
      </div>
    </div>
  )
}

function PageCard({ title, subtitle, children, className = '' }) {
  return (
    <section className={`page-card ${className}`}>
      <header className="page-card-header">
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </header>
      {children}
    </section>
  )
}

function StatusBadge({ status }) {
  const map = { Approved: 'success', Rejected: 'danger', Pending: 'warning' }
  const iconMap = { Approved: 'check', Rejected: 'alert', Pending: 'clock' }
  return (
    <span className={`status-badge ${map[status] || 'warning'}`}>
      <Icon name={iconMap[status] || 'clock'} />
      {status}
    </span>
  )
}

// ─── Queue Page ───────────────────────────────────────────────────────────────
function QueuePage({ queue, loading, selectedId, onSelect, onDecision, onRefresh }) {
  const selectedStudent = queue.find((s) => s.id === selectedId)
  const [notes, setNotes] = useState('')
  const [deciding, setDeciding] = useState(false)

  async function handleDecision(decision) {
    if (!selectedStudent) return
    setDeciding(true)
    await onDecision(decision, selectedStudent, notes)
    setNotes('')
    setDeciding(false)
  }

  return (
    <div className="queue-layout">
      <PageCard
        title="Verification Queue"
        subtitle={loading ? 'Loading…' : `${queue.length} pending request${queue.length !== 1 ? 's' : ''}`}
        className="queue-card"
      >
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '0.75rem' }}>
          <button className="primary-button" style={{ fontSize: '0.8rem', padding: '0.4rem 0.9rem' }} onClick={onRefresh} disabled={loading}>
            <Icon name="refresh" /> Refresh
          </button>
        </div>
        {loading ? (
          <div className="large-empty">Loading verification queue…</div>
        ) : queue.length === 0 ? (
          <div className="large-empty">✅ No pending verification requests. Queue is clear!</div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>NIC Number</th>
                  <th>Programme</th>
                  <th>Submitted</th>
                </tr>
              </thead>
              <tbody>
                {queue.map((student) => (
                  <tr
                    className={selectedId === student.id ? 'selected' : ''}
                    key={student.id}
                    onClick={() => onSelect(student.id)}
                  >
                    <td>
                      <button type="button" onClick={() => onSelect(student.id)}>
                        {student.name}
                      </button>
                    </td>
                    <td>{student.nic}</td>
                    <td>{student.program}</td>
                    <td>{student.submitted}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </PageCard>

      <aside className="review-panel">
        {selectedStudent ? (
          <>
            <div className="review-header">
              <span className="avatar large">{selectedStudent.name.slice(0, 1)}</span>
              <div>
                <h2>{selectedStudent.name}</h2>
                <p>{selectedStudent.program}</p>
                <p style={{ fontSize: '0.8rem', color: '#6b7280' }}>{selectedStudent.email}</p>
              </div>
            </div>
            <dl className="detail-list">
              <div>
                <dt>Request ID</dt>
                <dd style={{ fontSize: '0.75rem', wordBreak: 'break-all' }}>{selectedStudent.id}</dd>
              </div>
              <div>
                <dt>NIC Number</dt>
                <dd>{selectedStudent.nic}</dd>
              </div>
              <div>
                <dt>Submitted</dt>
                <dd>{selectedStudent.submitted}</dd>
              </div>
              {selectedStudent.score != null && (
                <div>
                  <dt>AI Match Score</dt>
                  <dd>{selectedStudent.score}%</dd>
                </div>
              )}
            </dl>

            {/* Verification images */}
            {(selectedStudent.idImageUrl || selectedStudent.selfieImageUrl) && (
              <div className="document-list">
                <h3>Submitted Documents</h3>
                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                  {selectedStudent.idImageUrl && (
                    <a href={selectedStudent.idImageUrl} target="_blank" rel="noreferrer"
                      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.3rem', fontSize: '0.75rem', color: '#4f46e5' }}>
                      <img src={selectedStudent.idImageUrl} alt="ID Document"
                        style={{ width: 110, height: 75, objectFit: 'cover', borderRadius: 8, border: '1px solid #e5e7eb' }} />
                      NIC / ID Card
                    </a>
                  )}
                  {selectedStudent.selfieImageUrl && (
                    <a href={selectedStudent.selfieImageUrl} target="_blank" rel="noreferrer"
                      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.3rem', fontSize: '0.75rem', color: '#4f46e5' }}>
                      <img src={selectedStudent.selfieImageUrl} alt="Selfie"
                        style={{ width: 75, height: 75, objectFit: 'cover', borderRadius: '50%', border: '1px solid #e5e7eb' }} />
                      Live Selfie
                    </a>
                  )}
                </div>
              </div>
            )}

            <div className="review-note">
              <h3>Verifier Notes (optional)</h3>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add any notes about this verification decision…"
                rows={3}
                style={{ width: '100%', resize: 'vertical', borderRadius: 8, border: '1px solid #d1d5db', padding: '0.5rem', fontSize: '0.85rem' }}
              />
            </div>

            <div className="decision-actions">
              <button type="button" className="approve" disabled={deciding} onClick={() => handleDecision('Approved')}>
                {deciding ? '…' : 'Approve'}
              </button>
              <button type="button" className="reject" disabled={deciding} onClick={() => handleDecision('Rejected')}>
                {deciding ? '…' : 'Reject'}
              </button>
            </div>
          </>
        ) : (
          <div className="empty-state">Select a student from the queue to view details and images</div>
        )}
      </aside>
    </div>
  )
}

// ─── History Page ─────────────────────────────────────────────────────────────
function HistoryPage({ history, loading }) {
  if (loading) return <div className="large-empty">Loading history…</div>
  return (
    <PageCard title="My History" subtitle="Your recent verification decisions" className="full-card">
      {history.length ? (
        <div className="history-list">
          {history.map((item) => (
            <article className="history-item" key={`${item.id}-${item.decidedAt}`}>
              <div>
                <h2>{item.name}</h2>
                <p>{item.nic} · {item.program}</p>
                {item.notes && <p style={{ fontSize: '0.78rem', color: '#6b7280', marginTop: '0.25rem' }}>Note: {item.notes}</p>}
              </div>
              <StatusBadge status={item.decision} />
              <time>{item.decidedAt}</time>
            </article>
          ))}
        </div>
      ) : (
        <div className="large-empty">No verification history yet. Decisions will appear here after you approve or reject requests.</div>
      )}
    </PageCard>
  )
}

// ─── Alerts Page ──────────────────────────────────────────────────────────────
const staticAlerts = [
  { type: 'info', title: 'System Connected', message: 'Verifier dashboard is successfully connected to the live backend database.', time: new Date().toLocaleString() },
  { type: 'warning', title: 'Image Review Reminder', message: 'Always verify both the ID document and live selfie match before approving.', time: '' },
  { type: 'info', title: 'Audit Logging Active', message: 'All approval and rejection decisions are automatically logged to the audit trail.', time: '' },
]

function AlertsPage() {
  return (
    <PageCard title="System Alerts" subtitle={`${staticAlerts.length} notices`} className="full-card">
      <div className="alerts-list">
        {staticAlerts.map((alert) => (
          <article className={`alert-card ${alert.type}`} key={alert.title}>
            <Icon name={alert.type === 'warning' ? 'alert' : 'clock'} />
            <div>
              <h2>{alert.title}</h2>
              <p>{alert.message}</p>
              {alert.time && <time>{alert.time}</time>}
            </div>
          </article>
        ))}
      </div>
    </PageCard>
  )
}

// ─── Feedback Page ────────────────────────────────────────────────────────────
function FeedbackPage() {
  const [category, setCategory] = useState('Bug Report')
  const [feedback, setFeedback] = useState('')
  const [sent, setSent] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setSent(true)
    setFeedback('')
  }

  return (
    <PageCard title="Feedback" subtitle="Share your suggestions or report issues" className="full-card">
      <form className="feedback-form" onSubmit={handleSubmit}>
        <label>
          Category
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option>Bug Report</option>
            <option>Feature Request</option>
            <option>Improvement Suggestion</option>
            <option>Other</option>
          </select>
        </label>
        <label>
          Your Feedback
          <textarea value={feedback} onChange={(e) => setFeedback(e.target.value)} placeholder="Please describe your feedback in detail…" required />
        </label>
        <button className="primary-button wide" type="submit">
          <Icon name="send" />
          Submit Feedback
        </button>
        {sent && <p className="success-message">Feedback submitted to the verifier support team.</p>}
      </form>
      <section className="contact-box">
        <h2>Contact Information</h2>
        <p>For urgent issues, contact IT Support:</p>
        <p>Email: <a href="mailto:support@sab.ac.lk">support@sab.ac.lk</a></p>
      </section>
    </PageCard>
  )
}

// ─── Profile Page ─────────────────────────────────────────────────────────────
function ProfilePage({ verifier, stats, historyCount, onLogout }) {
  return (
    <PageCard title="My Profile" subtitle="Verifier account information" className="profile-card">
      <section className="profile-hero">
        <span className="avatar extra-large">{(verifier?.name || 'V').slice(0, 1).toUpperCase()}</span>
        <div>
          <h2>{verifier?.name || 'Verifier'}</h2>
          <p>{verifier?.role === 'verifier' ? 'Identity Verifier' : verifier?.role}</p>
          <p>{verifier?.email}</p>
          <p>{verifier?.department || 'Student Affairs'}</p>
          <p>Employee ID: {verifier?.employeeId || '—'}</p>
        </div>
      </section>

      <h3 className="section-label">Performance Statistics</h3>
      <div className="stats-grid">
        <div className="stat-card blue">
          <strong>{stats.total}</strong>
          <span>Total Verified</span>
        </div>
        <div className="stat-card green">
          <strong>{stats.approved}</strong>
          <span>Approved</span>
        </div>
        <div className="stat-card red">
          <strong>{stats.rejected}</strong>
          <span>Rejected</span>
        </div>
        <div className="stat-card purple">
          <strong>{historyCount}</strong>
          <span>This Session</span>
        </div>
      </div>

      <h3 className="section-label">Account Details</h3>
      <dl className="account-box">
        <div>
          <dt>Department:</dt>
          <dd>{verifier?.department || '—'}</dd>
        </div>
        <div>
          <dt>Employee ID:</dt>
          <dd>{verifier?.employeeId || '—'}</dd>
        </div>
        <div>
          <dt>Last Login:</dt>
          <dd>{verifier?.lastLogin ? new Date(verifier.lastLogin).toLocaleString() : 'Just now'}</dd>
        </div>
      </dl>

      <button className="danger-button" type="button" onClick={onLogout}>
        <Icon name="signout" />
        Sign Out
      </button>
    </PageCard>
  )
}

// ─── Root App ─────────────────────────────────────────────────────────────────
function App() {
  const [verifier, setVerifier] = useState(() => {
    try { return JSON.parse(localStorage.getItem('verifierUser')) } catch { return null }
  })
  const [isLoggedIn, setIsLoggedIn] = useState(() => !!localStorage.getItem('verifierToken'))
  const [activePage, setActivePage] = useState('queue')

  // Queue state
  const [queue, setQueue] = useState([])
  const [queueLoading, setQueueLoading] = useState(false)
  const [selectedId, setSelectedId] = useState('')

  // History state
  const [history, setHistory] = useState([])
  const [historyLoading, setHistoryLoading] = useState(false)

  // Stats state
  const [stats, setStats] = useState({ total: 0, approved: 0, rejected: 0 })

  const pageTitle = useMemo(
    () => navItems.find((item) => item.id === activePage)?.label ?? 'My Profile',
    [activePage],
  )

  const fetchQueue = useCallback(async () => {
    setQueueLoading(true)
    try {
      const res = await fetch(`${API}/queue`, { headers: authHeaders() })
      if (res.status === 401) { handleLogout(); return }
      const data = await res.json()
      const q = data.queue || []
      setQueue(q)
      if (q.length > 0 && !selectedId) setSelectedId(q[0].id)
    } catch (err) {
      console.error('Failed to load queue:', err)
    } finally {
      setQueueLoading(false)
    }
  }, [selectedId])

  const fetchHistory = useCallback(async () => {
    setHistoryLoading(true)
    try {
      const res = await fetch(`${API}/history`, { headers: authHeaders() })
      if (res.status === 401) { handleLogout(); return }
      const data = await res.json()
      setHistory(data.history || [])
    } catch (err) {
      console.error('Failed to load history:', err)
    } finally {
      setHistoryLoading(false)
    }
  }, [])

  const fetchStats = useCallback(async () => {
    try {
      const res = await fetch(`${API}/stats`, { headers: authHeaders() })
      if (!res.ok) return
      const data = await res.json()
      setStats({ total: data.total || 0, approved: data.approved || 0, rejected: data.rejected || 0 })
    } catch { /* silent */ }
  }, [])

  useEffect(() => {
    if (!isLoggedIn) return
    fetchQueue()
    fetchHistory()
    fetchStats()
  }, [isLoggedIn])

  function handleLogin(verifierData) {
    setVerifier(verifierData)
    setIsLoggedIn(true)
    window.scrollTo({ top: 0, left: 0 })
  }

  function handleLogout() {
    localStorage.removeItem('verifierToken')
    localStorage.removeItem('verifierUser')
    setIsLoggedIn(false)
    setVerifier(null)
    setActivePage('queue')
    setQueue([])
    setHistory([])
    setSelectedId('')
    window.scrollTo({ top: 0, left: 0 })
  }

  function handleNavigate(page) {
    setActivePage(page)
    if (page === 'queue') fetchQueue()
    if (page === 'history') fetchHistory()
    if (page === 'profile') fetchStats()
    window.scrollTo({ top: 0, left: 0 })
  }

  async function handleDecision(decision, student, notes) {
    try {
      const res = await fetch(`${API}/queue/${student.id}/decide`, {
        method: 'PUT',
        headers: authHeaders(),
        body: JSON.stringify({ decision, notes }),
      })
      if (!res.ok) {
        const err = await res.json()
        alert(`Error: ${err.error || 'Decision failed'}`)
        return
      }
      // Optimistically remove from queue
      setQueue((prev) => prev.filter((s) => s.id !== student.id))
      const next = queue.find((s) => s.id !== student.id)
      setSelectedId(next?.id ?? '')

      // Add to local history immediately
      const now = new Date().toLocaleString()
      setHistory((prev) => [{ ...student, decision, decidedAt: now, notes }, ...prev])

      setActivePage('history')
      window.scrollTo({ top: 0, left: 0 })

      // Refresh stats in background
      fetchStats()
    } catch {
      alert('Network error. Please try again.')
    }
  }

  if (!isLoggedIn) return <Login onLogin={handleLogin} />

  return (
    <DashboardShell activePage={activePage} onNavigate={handleNavigate} onLogout={handleLogout} verifier={verifier}>
      <div className="mobile-page-title">{pageTitle}</div>
      {activePage === 'queue' && (
        <QueuePage
          queue={queue}
          loading={queueLoading}
          selectedId={selectedId}
          onSelect={setSelectedId}
          onDecision={handleDecision}
          onRefresh={fetchQueue}
        />
      )}
      {activePage === 'history' && <HistoryPage history={history} loading={historyLoading} />}
      {activePage === 'alerts' && <AlertsPage />}
      {activePage === 'feedback' && <FeedbackPage />}
      {activePage === 'profile' && (
        <ProfilePage verifier={verifier} stats={stats} historyCount={history.length} onLogout={handleLogout} />
      )}
    </DashboardShell>
  )
}

export default App
