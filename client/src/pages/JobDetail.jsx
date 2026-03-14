import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import Notification from '../components/Notification';
import {
  MapPin, Clock, DollarSign, Briefcase, Building2,
  Globe, Send, ArrowLeft, CheckCircle, Share2, Bookmark, Users
} from 'lucide-react';

export default function JobDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [coverLetter, setCoverLetter] = useState('');
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState(false);
  const [notification, setNotification] = useState(null);
  const [showApplyForm, setShowApplyForm] = useState(false);

  useEffect(() => {
    fetchJob();
    if (user?.role === 'seeker') checkIfApplied();
  }, [id]);

  const fetchJob = async () => {
    try {
      const res = await api.get(`/jobs/${id}`);
      setJob(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const checkIfApplied = async () => {
    try {
      const res = await api.get('/applications/my');
      setApplied(res.data.some(app => app.job?._id === id));
    } catch {}
  };

  const handleApply = async () => {
    if (!user) { navigate('/login'); return; }
    setApplying(true);
    try {
      await api.post('/applications', { jobId: id, coverLetter });
      setApplied(true);
      setShowApplyForm(false);
      setNotification({ message: 'Application submitted successfully!', type: 'success' });
    } catch (err) {
      setNotification({ message: err.response?.data?.message || 'Failed to apply', type: 'error' });
    } finally {
      setApplying(false);
    }
  };

  const formatSalary = (min, max) => {
    if (!min && !max) return null;
    const fmt = (n) => n >= 1000 ? `$${(n / 1000).toFixed(0)}K` : `$${n}`;
    if (min && max) return `${fmt(min)} – ${fmt(max)} /yr`;
    if (min) return `From ${fmt(min)} /yr`;
    return `Up to ${fmt(max)} /yr`;
  };

  if (loading) return <div style={{ paddingTop: 'var(--nav-height)' }}><div className="loading-spinner"><div className="spinner" /></div></div>;

  if (!job) return (
    <div style={{ paddingTop: 'var(--nav-height)', textAlign: 'center', padding: '80px 20px' }}>
      <Briefcase size={48} color="#999" />
      <h2 style={{ margin: '16px 0 8px' }}>Job not found</h2>
      <button className="btn btn-primary" onClick={() => navigate('/jobs')}>Browse Jobs</button>
    </div>
  );

  const salary = formatSalary(job.salaryMin, job.salaryMax);
  const companyLetter = (job.employer?.companyName || job.employer?.name || 'C')[0].toUpperCase();

  return (
    <div style={{ background: 'var(--li-bg)', minHeight: '100vh', paddingTop: 'var(--nav-height)' }}>
      {notification && (
        <Notification message={notification.message} type={notification.type} onClose={() => setNotification(null)} />
      )}

      <div style={{ maxWidth: 'var(--content-max)', margin: '0 auto', padding: '20px 16px 40px' }}>
        <button className="btn btn-ghost btn-sm" onClick={() => navigate('/jobs')} style={{ marginBottom: 16 }}>
          <ArrowLeft size={14} /> Back to results
        </button>

        <div className="job-detail-layout">
          {/* Main Content */}
          <div>
            <div className="job-detail-card">
              {/* Header */}
              <div className="job-detail-header">
                <div className="job-detail-company-row">
                  <div className="job-detail-logo">{companyLetter}</div>
                  <div>
                    <h1>{job.title}</h1>
                    <div style={{ fontSize: 15, color: 'var(--li-text-secondary)' }}>
                      {job.employer?.companyName || job.employer?.name}
                    </div>
                  </div>
                </div>

                <div className="job-detail-meta">
                  <span className="job-detail-meta-item">
                    <MapPin size={14} color="#666" /> {job.location}
                  </span>
                  <span className="job-detail-meta-item">
                    <Briefcase size={14} color="#666" /> {job.jobType}
                  </span>
                  {salary && (
                    <span className="job-detail-meta-item" style={{ color: 'var(--li-green)', fontWeight: 500 }}>
                      <DollarSign size={14} /> {salary}
                    </span>
                  )}
                  <span className="job-detail-meta-item" style={{ color: 'var(--li-text-muted)' }}>
                    <Clock size={14} /> Posted {new Date(job.createdAt).toLocaleDateString()}
                  </span>
                </div>

                <div className="job-detail-actions">
                  {user?.role === 'seeker' && (
                    applied ? (
                      <button className="btn btn-ghost btn-sm" disabled style={{ color: 'var(--li-green)', borderColor: 'var(--li-green)' }}>
                        <CheckCircle size={16} /> Applied
                      </button>
                    ) : (
                      <button className="btn btn-primary" onClick={() => setShowApplyForm(!showApplyForm)} id="apply-btn">
                        <Send size={15} /> Easy Apply
                      </button>
                    )
                  )}
                  {!user && (
                    <button className="btn btn-primary" onClick={() => navigate('/login')}>
                      Sign in to apply
                    </button>
                  )}
                  <button className="btn btn-ghost btn-sm">
                    <Bookmark size={15} /> Save
                  </button>
                  <button className="btn btn-ghost btn-sm">
                    <Share2 size={15} /> Share
                  </button>
                </div>

                {/* Inline Apply Form */}
                {showApplyForm && !applied && (
                  <div style={{
                    marginTop: 16,
                    padding: 16,
                    background: 'var(--li-bg)',
                    borderRadius: 8,
                    border: '1px solid var(--li-border)'
                  }}>
                    <h3 style={{ fontSize: 15, marginBottom: 10 }}>Submit your application</h3>
                    <div className="form-group" style={{ marginBottom: 12 }}>
                      <label style={{ fontSize: 13 }}>Cover letter (optional)</label>
                      <textarea
                        className="form-control"
                        placeholder="Tell the employer why you're a great fit..."
                        value={coverLetter}
                        onChange={e => setCoverLetter(e.target.value)}
                        rows={4}
                        id="cover-letter"
                      />
                    </div>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button className="btn btn-primary btn-sm" onClick={handleApply} disabled={applying} id="submit-application">
                        {applying ? 'Submitting...' : 'Submit application'}
                      </button>
                      <button className="btn btn-ghost btn-sm" onClick={() => setShowApplyForm(false)}>
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Body */}
              <div className="job-detail-body">
                {job.description && (
                  <div className="job-section">
                    <h2>About the job</h2>
                    <div>{job.description}</div>
                  </div>
                )}
                {job.qualifications && (
                  <div className="job-section">
                    <h2>Qualifications</h2>
                    <div>{job.qualifications}</div>
                  </div>
                )}
                {job.responsibilities && (
                  <div className="job-section">
                    <h2>Responsibilities</h2>
                    <div>{job.responsibilities}</div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div>
            {/* About Company */}
            {job.employer && (
              <div className="apply-box">
                <h3><Building2 size={18} /> About the company</h3>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 12 }}>
                  <div className="job-card-logo" style={{ width: 48, height: 48, flexShrink: 0 }}>
                    {companyLetter}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 15 }}>
                      {job.employer.companyName || job.employer.name}
                    </div>
                    {job.employer.location && (
                      <div style={{ fontSize: 12, color: 'var(--li-text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                        <MapPin size={11} /> {job.employer.location}
                      </div>
                    )}
                  </div>
                </div>
                {job.employer.companyDescription && (
                  <p style={{ fontSize: 13, color: 'var(--li-text-secondary)', lineHeight: 1.6, marginBottom: 12 }}>
                    {job.employer.companyDescription}
                  </p>
                )}
                {job.employer.companyWebsite && (
                  <a
                    href={job.employer.companyWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ fontSize: 13, display: 'flex', alignItems: 'center', gap: 4 }}
                  >
                    <Globe size={13} /> Visit website
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
