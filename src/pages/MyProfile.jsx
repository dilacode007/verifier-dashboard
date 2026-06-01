import React from 'react';
import { User, Mail, Shield, Calendar, Award, CheckCircle, Clock } from 'lucide-react';

export default function MyProfile({ stats, profile, onSignOut }) {
  return (
    <div className="profile-container">
      {/* Page Header */}
      <div className="page-header">
        <h2 className="page-title">My Profile</h2>
        <p className="page-subtitle">Verifier account information</p>
      </div>

      {/* Main Profile Info Card */}
      <div className="profile-card">
        <div className="profile-avatar-large">
          <User size={48} color="#ffffff" />
        </div>
        <div className="profile-info">
          <h3 className="profile-name">{profile.name}</h3>
          <p className="profile-title">{profile.role}</p>
          <div className="profile-metadata">
            <div className="profile-meta-item">
              <Mail size={16} className="profile-meta-icon" />
              <span>{profile.email}</span>
            </div>
            <div className="profile-meta-item">
              <Shield size={16} className="profile-meta-icon" />
              <span>{profile.department}</span>
            </div>
            <div className="profile-meta-item">
              <Calendar size={16} className="profile-meta-icon" />
              <span>{profile.membershipDate}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Statistics Grid */}
      <div>
        <h4 className="section-title">Performance Statistics</h4>
        <div className="stats-grid">
          <div className="stat-card stat-verified">
            <span className="stat-value">{stats.totalVerified}</span>
            <span className="stat-label">Total Verified</span>
          </div>
          <div className="stat-card stat-approved">
            <span className="stat-value">{stats.approvedToday}</span>
            <span className="stat-label">Approved Today</span>
          </div>
          <div className="stat-card stat-rejected">
            <span className="stat-value">{stats.rejectedToday}</span>
            <span className="stat-label">Rejected Today</span>
          </div>
          <div className="stat-card stat-accuracy">
            <span className="stat-value">{stats.accuracyRate}%</span>
            <span className="stat-label">Accuracy Rate</span>
          </div>
        </div>
      </div>

      {/* Account Details & Achievements Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
        <div>
          <h4 className="section-title">Account Details</h4>
          <div className="details-card">
            <div className="details-grid">
              <div className="detail-row">
                <span className="detail-label">Avg. Processing Time:</span>
                <span className="detail-value">{profile.avgProcessingTime}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Certification Level:</span>
                <span className="detail-value">{profile.certificationLevel}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Last Login:</span>
                <span className="detail-value">{profile.lastLogin}</span>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h4 className="section-title">Achievements</h4>
          <div className="achievements-grid">
            <div className="achievement-card">
              <div className="achievement-icon-wrapper gold">
                <Award size={20} />
              </div>
              <div className="achievement-info">
                <span className="achievement-name">100+ Verifications</span>
                <span className="achievement-desc">Completed 100 student verifications</span>
              </div>
            </div>

            <div className="achievement-card">
              <div className="achievement-icon-wrapper blue">
                <CheckCircle size={20} />
              </div>
              <div className="achievement-info">
                <span className="achievement-name">Accuracy Expert</span>
                <span className="achievement-desc">Maintained 98%+ accuracy for 30 days</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sign Out Button */}
      <button className="btn-sign-out" onClick={onSignOut}>
        <span>Sign Out</span>
      </button>
    </div>
  );
}
