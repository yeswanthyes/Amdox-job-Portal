import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import Notification from '../components/Notification';
import {
  Briefcase, Users, Plus, Edit3, Trash2, ChevronDown,
  ChevronUp, FileText, MapPin, Building2, User
} from 'lucide-react';

export default function EmployerDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedJob, setExpandedJob] = useState(null);
  const [applications, setApplications] = useState({});
  const [notification, setNotification] = useState(null);

  useEffect(() => { fetchJobs(); }, []);

  const fetchJobs = async () => {
    try {
      const res = await api.get('/jobs/employer/me');
      setJobs(res.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const toggleApplications = async (jobId) => {
    if (expandedJob === jobId) { setExpandedJob(null); return; }
    setExpandedJob(jobId);
    if (!applications[jobId]) {
      try {
        const res = await api.get(`/applications/job/${jobId}`);
        setApplications(prev => ({ ...prev, [jobId]: res.data }));
      } catch (err) { console.error(err); }
    }
  };

  const updateAppStatus = async (appId, status, jobId) => {
    try {
      await api.put(`/applications/${appId}/status`, { status });
      const res = await api.get(`/applications/job/${jobId}`);
      setApplications(prev => ({ ...prev, [jobId]: res.data }));
      setNotification({ message: `Application marked as ${status}`, type: 'success' });
    } catch {
      setNotification({ message: 'Failed to update', type: 'error' });
    }
  };

  const deleteJob = async (jobId) => {
    if (!window.confirm('Delete this job listing?')) return;
    try {
      await api.delete(`/jobs/${jobId}`);
      setJobs(jobs.filter(j => j._id !== jobId));
      setNotification({ message: 'Job deleted', type: 'success' });
    } catch {
      setNotification({ message: 'Failed to delete job', type: 'error' });
    }
  };

  const totalApps = Object.values(applications).flat().length;

  if (loading) return <div style={{ paddingTop: 'var(--nav-height)' }}><div className="loading-spinner"><div className="spinner" /></div></div>;

  return (
    <div style={{ background: 'var(--li-bg)', minHeight: '100vh' }}>
      {notification && (
        <Notification message={notification.message} type={notification.type} onClose={() => setNotification(null)} />
      )}

      <div style={{ maxWidth: 'var(--content-max)', margin: '0 auto', padding: 'calc(var(--nav-height) + 20px) 16px 40px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '225px 1fr', gap: 20 }}>

          {/* Left Sidebar */}
          <div>
            <div className="profile-sidebar-card">
              <div className="profile-sidebar-banner" />
              <div className="profile-sidebar-avatar" style={{ fontSize: 22 }}>
                <Building2 size={24} color="var(--li-blue)" />
              </div>
              <div className="profile-sidebar-info">
                <h3>{user?.name}</h3>
                <p style={{ color: 'var(--li-blue)', fontWeight: 500, fontSize: 12 }}>{user?.companyName || 'Employer'}</p>
              </div>
              <div className="profile-sidebar-stats">
                <div className="profile-sidebar-stat">
                  <span className="stat-label">Job Listings</span>
                  <span className="stat-value">{jobs.length}</span>
                </div>
                <div className="profile-sidebar-stat">
                  <span className="stat-label">Active</span>
                  <span className="stat-value" style={{ color: 'var(--li-green)' }}>
                    {jobs.filter(j => j.status === 'open').length}
                  </span>
                </div>
              </div>
              <div className="profile-sidebar-cta">
                <Link to="/profile">
                  <User size={14} color="#666" />
                  Edit company profile
                </Link>
                <Link to="/employer/create-job">
                  <Plus size={14} color="#0A66C2" style={{ color: 'var(--li-blue)' }} />
                  <span style={{ color: 'var(--li-blue)', fontWeight: 600 }}>Post a job</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div>
            {/* Stats */}
            <div className="stats-row">
              <div className="stat-card">
                <div className="stat-card-value">{jobs.length}</div>
                <div className="stat-card-label"><Briefcase size={12} /> Total listings</div>
              </div>
              <div className="stat-card">
                <div className="stat-card-value" style={{ color: 'var(--li-green)' }}>
                  {jobs.filter(j => j.status === 'open').length}
                </div>
                <div className="stat-card-label"><FileText size={12} /> Active jobs</div>
              </div>
              <div className="stat-card">
                <div className="stat-card-value" style={{ color: 'var(--li-blue)' }}>{totalApps}</div>
                <div className="stat-card-label"><Users size={12} /> Applications</div>
              </div>
            </div>

            {/* Job Listings */}
            <div className="li-card">
              <div className="section-header">
                <h2>Your Job Listings</h2>
                <Link to="/employer/create-job" className="btn btn-primary btn-sm">
                  <Plus size={14} /> Post a job
                </Link>
              </div>

              {jobs.length > 0 ? (
                <div>
                  {jobs.map(job => (
                    <div key={job._id} className="employer-job-row">
                      <div className="employer-job-row-header">
                        <div>
                          <h3 onClick={() => navigate(`/jobs/${job._id}`)}>{job.title}</h3>
                          <div className="employer-job-meta">
                            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                              <MapPin size={12} /> {job.location}
                            </span>
                            <span>{job.jobType}</span>
                            <span className={`status-badge status-${job.status}`}>
                              {job.status.charAt(0).toUpperCase() + job.status.slice(1)}
                            </span>
                            <span style={{ color: 'var(--li-text-muted)' }}>
                              Posted {new Date(job.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                        <div className="employer-job-actions">
                          <button
                            className="btn btn-secondary btn-sm"
                            onClick={() => toggleApplications(job._id)}
                          >
                            <Users size={13} />
                            Applicants
                            {expandedJob === job._id ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                          </button>
                          <button
                            className="btn btn-ghost btn-sm"
                            onClick={() => navigate(`/employer/edit-job/${job._id}`)}
                          >
                            <Edit3 size={13} />
                          </button>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => deleteJob(job._id)}
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>

                      {/* Expandable Applications */}
                      {expandedJob === job._id && (
                        <div style={{ marginTop: 12, borderTop: '1px solid var(--li-divider)', paddingTop: 12 }}>
                          {applications[job._id]?.length > 0 ? (
                            <div className="li-table-container">
                              <table className="li-table">
                                <thead>
                                  <tr>
                                    <th>Applicant</th>
                                    <th>Email</th>
                                    <th>Skills</th>
                                    <th>Status</th>
                                    <th>Applied</th>
                                    <th>Actions</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {applications[job._id].map(app => (
                                    <tr key={app._id}>
                                      <td style={{ fontWeight: 600, color: 'var(--li-text-primary)' }}>
                                        {app.applicant?.name || 'N/A'}
                                      </td>
                                      <td>{app.applicant?.email || '—'}</td>
                                      <td style={{ maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                        {app.applicant?.skills?.join(', ') || '—'}
                                      </td>
                                      <td>
                                        <span className={`status-badge status-${app.status}`}>
                                          {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                                        </span>
                                      </td>
                                      <td>{new Date(app.createdAt).toLocaleDateString()}</td>
                                      <td>
                                        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                                          {app.status !== 'shortlisted' && (
                                            <button className="btn btn-success btn-xs"
                                              onClick={() => updateAppStatus(app._id, 'shortlisted', job._id)}>
                                              Shortlist
                                            </button>
                                          )}
                                          {app.status !== 'rejected' && (
                                            <button className="btn btn-danger btn-xs"
                                              onClick={() => updateAppStatus(app._id, 'rejected', job._id)}>
                                              Reject
                                            </button>
                                          )}
                                          {app.status === 'pending' && (
                                            <button className="btn btn-ghost btn-xs"
                                              onClick={() => updateAppStatus(app._id, 'reviewed', job._id)}>
                                              Reviewed
                                            </button>
                                          )}
                                        </div>
                                      </td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          ) : (
                            <p style={{ fontSize: 13, color: 'var(--li-text-muted)', padding: '8px 0' }}>
                              No applications yet for this position.
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <Briefcase size={40} />
                  <h3>No job listings yet</h3>
                  <p>Post your first job to start receiving applications</p>
                  <Link to="/employer/create-job" className="btn btn-primary">
                    <Plus size={15} /> Post a job
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
