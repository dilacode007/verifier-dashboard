import React, { useState } from 'react';
import { User, Check, X, ShieldAlert, Award, FileText, CheckCircle2, RefreshCw } from 'lucide-react';

export default function PendingQueue({ pendingList, onVerify, loading, onRefresh }) {
  const [selectedId, setSelectedId] = useState(null);
  const [rejectReason, setRejectReason] = useState('');
  const [showRejectModal, setShowRejectModal] = useState(false);

  const selectedStudent = pendingList.find(s => s.id === selectedId) || (pendingList.length > 0 ? pendingList[0] : null);

  // Auto select another student when queue changes
  React.useEffect(() => {
    if (pendingList.length > 0 && (!selectedId || !pendingList.some(s => s.id === selectedId))) {
      setSelectedId(pendingList[0].id);
    }
  }, [pendingList, selectedId]);

  const handleApprove = () => {
    if (!selectedStudent) return;
    onVerify(selectedStudent.id, 'Approved', 'Valid student identity card. Match confirmed.');
  };

  const handleReject = () => {
    if (!selectedStudent) return;
    setShowRejectModal(true);
  };

  const submitReject = () => {
    if (!selectedStudent) return;
    const reason = rejectReason.trim() || 'Document authentication failed.';
    onVerify(selectedStudent.id, 'Rejected', reason);
    setRejectReason('');
    setShowRejectModal(false);
  };

  if (loading && pendingList.length === 0) {
    return (
      <div className="empty-history" style={{ padding: '100px 40px' }}>
        <h3 style={{ fontSize: '18px', fontWeight: '800', color: 'var(--text-primary)' }}>Loading Queue...</h3>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', animation: 'slideUp 0.4s ease-out' }}>
      {/* Page Header */}
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 className="page-title">Pending Queue</h2>
          <p className="page-subtitle">Verify student identities and authenticate university credentials</p>
        </div>
        <button
          onClick={onRefresh}
          disabled={loading}
          style={{
            display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px',
            borderRadius: '8px', backgroundColor: '#eff6ff', border: '1px solid #bfdbfe',
            color: 'var(--color-accent)', fontSize: '13px', fontWeight: '600',
            cursor: 'pointer', transition: 'all 0.2s'
          }}
        >
          <RefreshCw size={14} />
          <span>{loading ? 'Refreshing...' : 'Refresh Queue'}</span>
        </button>
      </div>

      {pendingList.length === 0 ? (
        <div className="empty-history" style={{ padding: '100px 40px' }}>
          <CheckCircle2 size={56} color="#16a34a" style={{ strokeWidth: 1.5 }} />
          <h3 style={{ fontSize: '18px', fontWeight: '800', color: 'var(--text-primary)' }}>Queue Fully Processed</h3>
          <p className="empty-history-text" style={{ maxWidth: '400px', margin: '0 auto' }}>
            Outstanding student verification requests have been cleared. Fresh registration documents will sync automatically as they arrive.
          </p>
        </div>
      ) : (
        <div className="queue-grid">
          {/* List panel */}
          <div className="queue-card">
            <div className="queue-header">
              <h3 className="queue-title">Incoming Verification Requests</h3>
              <span className="queue-badge">{pendingList.length} Pending</span>
            </div>

            <div className="queue-list">
              {pendingList.map((student) => {
                const isHighUrgency = student.score != null && student.score < 60;
                return (
                  <div
                    key={student.id}
                    className={`student-item ${selectedStudent && selectedStudent.id === student.id ? 'selected' : ''}`}
                    onClick={() => setSelectedId(student.id)}
                  >
                    <div className="student-item-info">
                      <div className="student-avatar" style={{ backgroundColor: isHighUrgency ? '#ef4444' : '#0f4c81' }}>
                        {student.name.charAt(0)}
                      </div>
                      <div className="student-details">
                        <span className="student-name">{student.name}</span>
                        <span className="student-id">{student.nic}</span>
                      </div>
                    </div>
                    {student.score != null && (
                      <span className={`student-urgency ${isHighUrgency ? 'high' : 'normal'}`}>
                        {student.score}% Match
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Editor panel */}
          {selectedStudent && (
            <div className="editor-card">
              <div className="editor-header">
                <h3 className="editor-title">Verify Credentials</h3>
                <p className="editor-subtitle">Review document details to confirm identity matching</p>
              </div>

              {/* Document View */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  {/* ID Image */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '8px', backgroundColor: '#f8fafc' }}>
                    <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-secondary)' }}>ID Document / NIC</span>
                    {selectedStudent.idImageUrl ? (
                      <a href={selectedStudent.idImageUrl} target="_blank" rel="noreferrer">
                        <img src={selectedStudent.idImageUrl} alt="ID Document" style={{ width: '100%', height: '180px', objectFit: 'contain', borderRadius: '4px', backgroundColor: '#fff' }} />
                      </a>
                    ) : (
                      <div style={{ height: '180px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff', borderRadius: '4px' }}>
                        <User size={32} color="#94a3b8" />
                      </div>
                    )}
                  </div>

                  {/* Selfie Image */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '8px', backgroundColor: '#f8fafc' }}>
                    <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-secondary)' }}>Live Selfie</span>
                    {selectedStudent.selfieImageUrl ? (
                      <a href={selectedStudent.selfieImageUrl} target="_blank" rel="noreferrer">
                        <img src={selectedStudent.selfieImageUrl} alt="Live Selfie" style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '4px', backgroundColor: '#fff' }} />
                      </a>
                    ) : (
                      <div style={{ height: '180px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff', borderRadius: '4px' }}>
                        <User size={32} color="#94a3b8" />
                      </div>
                    )}
                  </div>
                </div>

                {/* Details Section */}
                <div className="id-card-sim" style={{ margin: 0, minHeight: 'auto' }}>
                  <div className="id-card-header">
                    <span className="id-card-university">UNIVERSITY IDENTITY PORTAL</span>
                    <Award size={14} color="var(--color-accent)" />
                  </div>
                  <div className="id-card-body" style={{ padding: '16px' }}>
                    <div className="id-card-fields" style={{ marginLeft: 0 }}>
                      <div className="id-card-field">
                        <span className="id-card-label">Full Name</span>
                        <span className="id-card-value">{selectedStudent.name}</span>
                      </div>
                      <div className="id-card-field">
                        <span className="id-card-label">NIC Number</span>
                        <span className="id-card-value" style={{ fontFamily: 'monospace' }}>{selectedStudent.nic}</span>
                      </div>
                      <div className="id-card-field">
                        <span className="id-card-label">Programme</span>
                        <span className="id-card-value">{selectedStudent.program}</span>
                      </div>
                      <div className="id-card-field" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                        <div>
                          <span className="id-card-label">Submitted On</span>
                          <span className="id-card-value">{selectedStudent.submitted}</span>
                        </div>
                        <div>
                          <span className="id-card-label">Email</span>
                          <span className="id-card-value" style={{ wordBreak: 'break-all' }}>{selectedStudent.email}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action warnings info box */}
              <div style={{
                backgroundColor: '#f8fafc',
                border: '1px solid var(--border-color)',
                borderRadius: '8px',
                padding: '16px',
                fontSize: '13px',
                color: 'var(--text-secondary)',
                display: 'flex',
                gap: '10px'
              }}>
                <FileText size={16} color="var(--color-accent)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>
                  <strong>Checklist:</strong> Review name match, confirm profile photo matches records, verify document validity dates, and validate department certification scope.
                </span>
              </div>

              {/* Approve/Reject Buttons */}
              <div className="editor-actions">
                <button className="btn-reject" onClick={handleReject}>
                  <X size={16} />
                  <span>Reject</span>
                </button>
                <button className="btn-approve" onClick={handleApprove}>
                  <Check size={16} />
                  <span>Approve</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Reject Modal */}
      {showRejectModal && selectedStudent && (
        <div className="lock-screen" style={{ backgroundColor: 'rgba(2, 22, 52, 0.7)', backdropFilter: 'blur(5px)' }}>
          <div className="lock-card" style={{ maxWidth: '440px', backgroundColor: '#ffffff', color: 'var(--text-primary)', border: '1px solid var(--border-color)' }}>
            <div className="lock-logo-wrapper" style={{ backgroundColor: '#fef2f2', color: '#dc2626', borderColor: '#fecaca' }}>
              <ShieldAlert size={32} />
            </div>
            <h3 className="lock-title" style={{ color: 'var(--text-primary)', fontSize: '20px' }}>Reject Verification</h3>
            <p className="lock-subtitle" style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>
              Specify the failure reason for <strong>{selectedStudent.name}</strong>. This log will be recorded.
            </p>

            <div className="form-group" style={{ width: '100%', marginBottom: '20px', textAlign: 'left' }}>
              <label className="form-label" htmlFor="reject-reason">Failure Reason</label>
              <textarea
                id="reject-reason"
                className="form-textarea"
                placeholder="e.g., Expiry date passed, blur photo details, incorrect enrollment format..."
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                style={{ minHeight: '100px' }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', width: '100%' }}>
              <button 
                className="btn-submit" 
                style={{ backgroundColor: '#cbd5e1', color: '#475569', boxShadow: 'none' }}
                onClick={() => { setShowRejectModal(false); setRejectReason(''); }}
              >
                Cancel
              </button>
              <button 
                className="btn-submit" 
                style={{ backgroundColor: 'var(--color-danger)', boxShadow: 'none' }}
                onClick={submitReject}
              >
                Confirm Reject
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
