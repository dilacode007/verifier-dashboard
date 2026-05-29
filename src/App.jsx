import { useMemo, useState } from 'react'
import './App.css'

const initialStudents = [
  {
    id: 'REQ-1027',
    name: 'Sarah Mitchell',
    nic: '950824-11-4532',
    program: 'Computer Science',
    score: 98,
    liveness: 'Live',
    submitted: '2026-03-25 09:14 AM',
    risk: 'Low',
    documents: ['NIC front', 'NIC back', 'Enrollment letter'],
    notes: 'Face match is strong. No duplicate identity signals found.',
  },
  {
    id: 'REQ-1028',
    name: 'James Wilson',
    nic: '980512-06-7823',
    program: 'Business Analytics',
    score: 96,
    liveness: 'Live',
    submitted: '2026-03-25 09:22 AM',
    risk: 'Low',
    documents: ['NIC front', 'NIC back', 'Enrollment letter'],
    notes: 'Identity documents are readable and match submitted details.',
  },
  {
    id: 'REQ-1029',
    name: 'Emily Rodriguez',
    nic: '991203-08-2145',
    program: 'Biomedical Science',
    score: 94,
    liveness: 'Live',
    submitted: '2026-03-25 09:35 AM',
    risk: 'Medium',
    documents: ['NIC front', 'Student photo', 'Enrollment letter'],
    notes: 'Slight lighting mismatch. Manual review recommended before approval.',
  },
  {
    id: 'REQ-1030',
    name: 'Michael Chen',
    nic: '970318-04-9876',
    program: 'Cybersecurity',
    score: 92,
    liveness: 'Live',
    submitted: '2026-03-25 09:48 AM',
    risk: 'Medium',
    documents: ['NIC front', 'NIC back', 'Enrollment letter'],
    notes: 'All required documents are present. Photo quality is acceptable.',
  },
  {
    id: 'REQ-1031',
    name: 'Aisha Patel',
    nic: '000607-03-5421',
    program: 'Data Science',
    score: 89,
    liveness: 'Uncertain',
    submitted: '2026-03-25 10:12 AM',
    risk: 'High',
    documents: ['NIC front', 'Student photo'],
    notes: 'Liveness result is uncertain and one document image is low contrast.',
  },
]

const alerts = [
  {
    type: 'warning',
    title: 'High Volume Alert',
    message: '15 new verification requests in the last hour. Queue is building up.',
    time: '2026-03-25 10:30 AM',
  },
  {
    type: 'info',
    title: 'System Maintenance Scheduled',
    message: 'Scheduled maintenance window: March 26, 2026, 2:00 AM - 4:00 AM.',
    time: '2026-03-25 08:15 AM',
  },
  {
    type: 'danger',
    title: 'Blockchain Network Delay',
    message:
      'Polygon network experiencing delays. Verification proofs may take longer to record.',
    time: '2026-03-24 11:45 PM',
  },
  {
    type: 'info',
    title: 'Policy Update',
    message: 'New data retention policies effective from April 1, 2026. Please review updated guidelines.',
    time: '2026-03-24 09:00 AM',
  },
]

const navItems = [
  { id: 'queue', label: 'Pending Queue', icon: 'clock' },
  { id: 'history', label: 'My History', icon: 'file' },
  { id: 'alerts', label: 'System Alerts', icon: 'alert' },
  { id: 'feedback', label: 'Feedback', icon: 'message' },
]

function Icon({ name }) {
  const paths = {
    shield: (
      <path d="M12 3.3 5.5 6.1v5.1c0 4 2.7 7.7 6.5 8.8 3.8-1.1 6.5-4.8 6.5-8.8V6.1L12 3.3Z" />
    ),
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
    message: (
      <path d="M5 6h14v9H9l-4 4V6Z" />
    ),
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
  }

  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}

function Login({ onLogin }) {
  const [username, setUsername] = useState('john.smith')
  const [password, setPassword] = useState('password')

  function handleSubmit(event) {
    event.preventDefault()
    onLogin(username.trim() || 'Verifier')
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
          <label>
            Username
            <input
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="john.smith"
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="password"
            />
          </label>
          <button className="primary-button" type="submit">
            <Icon name="signout" />
            Sign In
          </button>
          <p className="helper-text">Demo credentials: any username and password</p>
        </form>

        <p className="security-note">Authorized personnel only. All actions are logged and audited.</p>
      </section>
    </main>
  )
}

function Sidebar({ activePage, onNavigate, onLogout, userName }) {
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
        <span className="avatar">{userName.slice(0, 1).toUpperCase()}</span>
        <span>
          <strong>{userName}</strong>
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

function DashboardShell({ activePage, children, onNavigate, onLogout, userName }) {
  return (
    <div className="app-shell">
      <Sidebar
        activePage={activePage}
        onNavigate={onNavigate}
        onLogout={onLogout}
        userName={userName}
      />
      <div className="workspace">
        <div className="workspace-scroll">{children}</div>
        <footer className="footer-warning">
          <span>!</span> Do not store personal images permanently. <a href="#guidelines">Review guidelines</a>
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
  const className = status === 'Live' ? 'success' : 'warning'
  return (
    <span className={`status-badge ${className}`}>
      <Icon name={status === 'Live' ? 'check' : 'clock'} />
      {status}
    </span>
  )
}

function QueuePage({ students, selectedId, onSelect, onDecision }) {
  const selectedStudent = students.find((student) => student.id === selectedId)

  return (
    <div className="queue-layout">
      <PageCard title="Verification Queue" subtitle={`${students.length} pending requests`} className="queue-card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Student Name</th>
                <th>NIC Number</th>
                <th>AI Match Score (%)</th>
                <th>Liveness Status</th>
                <th>Submit Time</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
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
                  <td>
                    <strong>{student.score}%</strong>
                  </td>
                  <td>
                    <StatusBadge status={student.liveness} />
                  </td>
                  <td>{student.submitted}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PageCard>

      <aside className="review-panel">
        {selectedStudent ? (
          <>
            <div className="review-header">
              <span className="avatar large">{selectedStudent.name.slice(0, 1)}</span>
              <div>
                <h2>{selectedStudent.name}</h2>
                <p>{selectedStudent.program}</p>
              </div>
            </div>
            <dl className="detail-list">
              <div>
                <dt>Request ID</dt>
                <dd>{selectedStudent.id}</dd>
              </div>
              <div>
                <dt>NIC Number</dt>
                <dd>{selectedStudent.nic}</dd>
              </div>
              <div>
                <dt>Risk Level</dt>
                <dd>{selectedStudent.risk}</dd>
              </div>
              <div>
                <dt>AI Match Score</dt>
                <dd>{selectedStudent.score}%</dd>
              </div>
            </dl>
            <div className="document-list">
              <h3>Documents Received</h3>
              {selectedStudent.documents.map((document) => (
                <span key={document}>{document}</span>
              ))}
            </div>
            <div className="review-note">
              <h3>Review Notes</h3>
              <p>{selectedStudent.notes}</p>
            </div>
            <div className="decision-actions">
              <button type="button" className="approve" onClick={() => onDecision('Approved', selectedStudent)}>
                Approve
              </button>
              <button type="button" className="reject" onClick={() => onDecision('Rejected', selectedStudent)}>
                Reject
              </button>
            </div>
          </>
        ) : (
          <div className="empty-state">Select a student from the queue to view details</div>
        )}
      </aside>
    </div>
  )
}

function HistoryPage({ history }) {
  return (
    <PageCard title="My History" subtitle="Your recent verification decisions" className="full-card">
      {history.length ? (
        <div className="history-list">
          {history.map((item) => (
            <article className="history-item" key={`${item.id}-${item.decidedAt}`}>
              <div>
                <h2>{item.name}</h2>
                <p>{item.nic}</p>
              </div>
              <span className={`decision-pill ${item.decision.toLowerCase()}`}>{item.decision}</span>
              <time>{item.decidedAt}</time>
            </article>
          ))}
        </div>
      ) : (
        <div className="large-empty">No verification history yet. Approved or rejected students will appear here.</div>
      )}
    </PageCard>
  )
}

function AlertsPage() {
  return (
    <PageCard title="System Alerts" subtitle={`${alerts.length} active alerts`} className="full-card">
      <div className="alerts-list">
        {alerts.map((alert) => (
          <article className={`alert-card ${alert.type}`} key={alert.title}>
            <Icon name={alert.type === 'warning' ? 'alert' : 'clock'} />
            <div>
              <h2>{alert.title}</h2>
              <p>{alert.message}</p>
              <time>{alert.time}</time>
            </div>
          </article>
        ))}
      </div>
    </PageCard>
  )
}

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
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            <option>Bug Report</option>
            <option>Feature Request</option>
            <option>Improvement Suggestion</option>
            <option>Other</option>
          </select>
        </label>
        <label>
          Your Feedback
          <textarea
            value={feedback}
            onChange={(event) => setFeedback(event.target.value)}
            placeholder="Please describe your feedback in detail..."
            required
          />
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
        <p>
          Email: <a href="mailto:support@university.edu">support@university.edu</a>
        </p>
        <p>Phone: +1 (555) 123-4567</p>
      </section>
    </PageCard>
  )
}

function ProfilePage({ history, onLogout, userName }) {
  const approvedToday = history.filter((item) => item.decision === 'Approved').length
  const rejectedToday = history.filter((item) => item.decision === 'Rejected').length

  return (
    <PageCard title="My Profile" subtitle="Verifier account information" className="profile-card">
      <section className="profile-hero">
        <span className="avatar extra-large">{userName.slice(0, 1).toUpperCase()}</span>
        <div>
          <h2>{userName}</h2>
          <p>Senior Identity Verifier</p>
          <p>@{userName.toLowerCase().replaceAll(' ', '.')}</p>
          <p>Student Affairs</p>
          <p>Member since January 15, 2025</p>
        </div>
      </section>

      <h3 className="section-label">Performance Statistics</h3>
      <div className="stats-grid">
        <div className="stat-card blue">
          <strong>{147 + history.length}</strong>
          <span>Total Verified</span>
        </div>
        <div className="stat-card green">
          <strong>{12 + approvedToday}</strong>
          <span>Approved Today</span>
        </div>
        <div className="stat-card red">
          <strong>{3 + rejectedToday}</strong>
          <span>Rejected Today</span>
        </div>
        <div className="stat-card purple">
          <strong>98.5%</strong>
          <span>Accuracy Rate</span>
        </div>
      </div>

      <h3 className="section-label">Account Details</h3>
      <dl className="account-box">
        <div>
          <dt>Avg. Processing Time:</dt>
          <dd>2.3 min</dd>
        </div>
        <div>
          <dt>Certification Level:</dt>
          <dd>Level 3 - Advanced</dd>
        </div>
        <div>
          <dt>Last Login:</dt>
          <dd>Today, 09:00 AM</dd>
        </div>
      </dl>

      <h3 className="section-label">Achievements</h3>
      <div className="achievement-list">
        <div>
          <strong>100+ Verifications</strong>
          <span>Completed 100 student certifications</span>
        </div>
        <div>
          <strong>Accuracy Expert</strong>
          <span>Maintained 98%+ accuracy for 30 days</span>
        </div>
      </div>

      <button className="danger-button" type="button" onClick={onLogout}>
        <Icon name="signout" />
        Sign Out
      </button>
    </PageCard>
  )
}

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userName, setUserName] = useState('Dsff')
  const [activePage, setActivePage] = useState('queue')
  const [students, setStudents] = useState(initialStudents)
  const [selectedId, setSelectedId] = useState(initialStudents[0].id)
  const [history, setHistory] = useState([])

  const pageTitle = useMemo(
    () => navItems.find((item) => item.id === activePage)?.label ?? 'My Profile',
    [activePage],
  )

  function handleLogin(name) {
    setUserName(name)
    setIsLoggedIn(true)
    window.scrollTo({ top: 0, left: 0 })
  }

  function handleLogout() {
    setIsLoggedIn(false)
    setActivePage('queue')
    window.scrollTo({ top: 0, left: 0 })
  }

  function handleNavigate(page) {
    setActivePage(page)
    window.scrollTo({ top: 0, left: 0 })
  }

  function handleDecision(decision, student) {
    setHistory((items) => [
      {
        ...student,
        decision,
        decidedAt: new Date().toLocaleString([], {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
        }),
      },
      ...items,
    ])
    setStudents((items) => items.filter((item) => item.id !== student.id))
    const nextStudent = students.find((item) => item.id !== student.id)
    setSelectedId(nextStudent?.id ?? '')
    setActivePage('history')
    window.scrollTo({ top: 0, left: 0 })
  }

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />
  }

  return (
    <DashboardShell
      activePage={activePage}
      onNavigate={handleNavigate}
      onLogout={handleLogout}
      userName={userName}
    >
      <div className="mobile-page-title">{pageTitle}</div>
      {activePage === 'queue' && (
        <QueuePage
          students={students}
          selectedId={selectedId}
          onSelect={setSelectedId}
          onDecision={handleDecision}
        />
      )}
      {activePage === 'history' && <HistoryPage history={history} />}
      {activePage === 'alerts' && <AlertsPage />}
      {activePage === 'feedback' && <FeedbackPage />}
      {activePage === 'profile' && (
        <ProfilePage history={history} onLogout={handleLogout} userName={userName} />
      )}
    </DashboardShell>
  )
}

export default App
