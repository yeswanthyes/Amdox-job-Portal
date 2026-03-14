import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import {
  Briefcase, Clock, CheckCircle, XCircle, Eye,
  FileText, Search, TrendingUp, User
} from 'lucide-react';

export default function SeekerDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchApplications(); }, []);

  const fetchApplications = async () => {
    try {
      const res = await api.get('/applications/my');
      setApplications(res.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const statusCounts = {
    total: applications.length,
    pending: applications.filter(a => a.status === 'pending').length,
    shortlisted: applications.filter(a => a.status === 'shortlisted').length,
    rejected: applications.filter(a => a.status === 'rejected').length,
  };

  const firstName = user?.name?.split(' ')[0] || 'there';

  if (loading) return <div style={{ paddingTop: 'var(--nav-height)' }}><div className="loading-spinner"><div className="spinner" /></div></div>;

  return (
    <div style={{ background: 'var(--li-bg)', minHeight: '100vh' }}>
      <div style={{ maxWidth: 'var(--content-max)', margin: '0 auto', padding: 'calc(var(--nav-height) + 20px) 16px 40px' }}>
        <div className="page-layout-three" style={{ display: 'grid', gridTemplateColumns: '225px 1fr 280px', gap: 20 }}>

          {/* Left: Profile sidebar */}
          <div>
            <div className="profile-sidebar-card">
              <div className="profile-sidebar-banner" />
              <div className="profile-sidebar-avatar">
                {user?.name?.[0]?.toUpperCase() || 'U'}
              </div>
              <div className="profile-sidebar-info">
                <h3>{user?.name}</h3>
                <p>{user?.email}</p>
                <p style={{ color: 'var(--li-text-muted)', marginTop: 2 }}>Job Seeker</p>
              </div>
              <div className="profile-sidebar-stats">
                <div className="profile-sidebar-stat">
                  <span className="stat-label">Applications</span>
                  <span className="stat-value">{statusCounts.total}</span>
                </div>
                <div className="profile-sidebar-stat">
                  <span className="stat-label">Shortlisted</span>
                  <span className="stat-value" style={{ color: 'var(--li-green)' }}>{statusCounts.shortlisted}</span>
                </div>
              </div>
              <div className="profile-sidebar-cta">
                <Link to="/profile">
                  <User size={14} color="#666" />
                  View full profile
                </Link>
              </div>
            </div>
          </div>

          {/* Center: Applications */}
          <div>
            {/* Greeting */}
            <div className="li-card" style={{ padding: '16px', marginBottom: 8 }}>
              <h2 style={{ fontSize: 18, marginBottom: 4 }}>Good day, {firstName}! 👋</h2>
              <p style={{ fontSize: 14, color: 'var(--li-text-secondary)' }}>Here's your activity summary</p>
            </div>

            {/* Stats */}
            <div className="stats-row">
              <div className="stat-card">
                <div className="stat-card-value">{statusCounts.total}</div>
                <div className="stat-card-label"><FileText size={12} /> Total applied</div>
              </div>
              <div className="stat-card">
                <div className="stat-card-value" style={{ color: '#8B6900' }}>{statusCounts.pending}</div>
                <div className="stat-card-label"><Clock size={12} /> Pending</div>
              </div>
              <div className="stat-card">
                <div className="stat-card-value" style={{ color: 'var(--li-green)' }}>{statusCounts.shortlisted}</div>
                <div className="stat-card-label"><CheckCircle size={12} /> Shortlisted</div>
              </div>
              <div className="stat-card">
                <div className="stat-card-value" style={{ color: 'var(--li-red)' }}>{statusCounts.rejected}</div>
                <div className="stat-card-label"><XCircle size={12} /> Rejected</div>
              </div>
            </div>

            {/* Applications Table */}
            <div className="li-card">
              <div className="section-header">
                <h2>My Applications</h2>
                <Link to="/jobs" className="btn btn-secondary btn-sm">
                  <Search size={14} /> Find jobs
                </Link>
              </div>

              {applications.length > 0 ? (
                <div className="li-table-container">
                  <table className="li-table">
                    <thead>
                      <tr>
                        <th>Job</th>
                        <th>Company</th>
                        <th>Type</th>
                        <th>Status</th>
                        <th>Applied</th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      {applications.map(app => (
                        <tr key={app._id}>
                          <td>
                            <span style={{ fontWeight: 500, color: 'var(--li-text-primary)', cursor: 'pointer' }}
                              onClick={() => app.job && navigate(`/jobs/${app.job._id}`)}>
                              {app.job?.title || 'N/A'}
                            </span>
                          </td>
                          <td>{app.employer?.companyName || '—'}</td>
                          <td>
                            {app.job?.jobType && (
                              <span className="li-badge li-badge-gray">{app.job.jobType}</span>
                            )}
                          </td>
                          <td>
                            <span className={`status-badge status-${app.status}`}>
                              {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                            </span>
                          </td>
                          <td>{new Date(app.createdAt).toLocaleDateString()}</td>
                          <td>
                            {app.job && (
                              <button className="btn btn-ghost btn-xs" onClick={() => navigate(`/jobs/${app.job._id}`)}>
                                <Eye size={13} />
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="empty-state">
                  <Briefcase size={40} />
                  <h3>No applications yet</h3>
                  <p>Search and apply for jobs to see them here</p>
                  <Link to="/jobs" className="btn btn-primary">Browse jobs</Link>
                </div>
              )}
            </div>
          </div>

          {/* Right sidebar */}
          <div>
            <div className="right-sidebar-card" style={{ marginBottom: 8 }}>
              <h3>Complete your profile</h3>
              <div style={{ padding: '14px 16px' }}>
                <p style={{ fontSize: 13, color: 'var(--li-text-secondary)', marginBottom: 12 }}>
                  A complete profile helps employers find you.
                </p>
                <Link to="/profile" className="btn btn-secondary btn-block btn-sm">
                  Update profile
                </Link>
              </div>
            </div>
            <div className="right-sidebar-card">
              <h3>Recommended</h3>
              <div className="right-sidebar-card-item">
                <h4>Upload your resume</h4>
                <p>Increase your chances of being noticed</p>
              </div>
              <div className="right-sidebar-card-item">
                <h4>Add your skills</h4>
                <p>Skills help employers find you</p>
              </div>
              <div className="right-sidebar-card-item" style={{ borderBottom: 'none' }}>
                <Link to="/profile" style={{ fontSize: 13, fontWeight: 600 }}>View all tips →</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
