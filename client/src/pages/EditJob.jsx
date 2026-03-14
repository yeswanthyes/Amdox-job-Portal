import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import Notification from '../components/Notification';
import { ArrowLeft, Briefcase } from 'lucide-react';

const JOB_TYPES = ['Full-time', 'Part-time', 'Contract', 'Remote', 'Internship'];

export default function EditJob() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [notification, setNotification] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [form, setForm] = useState({
    title: '', location: '', jobType: 'Full-time',
    salaryMin: '', salaryMax: '', description: '',
    qualifications: '', responsibilities: '', status: 'open'
  });

  useEffect(() => {
    api.get(`/jobs/${id}`).then(res => {
      const j = res.data;
      setForm({
        title: j.title || '', location: j.location || '', jobType: j.jobType || 'Full-time',
        salaryMin: j.salaryMin || '', salaryMax: j.salaryMax || '',
        description: j.description || '', qualifications: j.qualifications || '',
        responsibilities: j.responsibilities || '', status: j.status || 'open'
      });
    }).catch(() => navigate('/employer/dashboard'))
    .finally(() => setFetching(false));
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.put(`/jobs/${id}`, form);
      setNotification({ message: 'Job updated successfully!', type: 'success' });
      setTimeout(() => navigate('/employer/dashboard'), 1500);
    } catch (err) {
      setNotification({ message: err.response?.data?.message || 'Failed to update', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <div style={{ paddingTop: 'var(--nav-height)' }}><div className="loading-spinner"><div className="spinner" /></div></div>;

  return (
    <div style={{ background: 'var(--li-bg)', minHeight: '100vh' }}>
      {notification && (
        <Notification message={notification.message} type={notification.type} onClose={() => setNotification(null)} />
      )}
      <div style={{ maxWidth: 720, margin: '0 auto', padding: 'calc(var(--nav-height) + 24px) 16px 48px' }}>
        <button className="btn btn-ghost btn-sm" onClick={() => navigate('/employer/dashboard')} style={{ marginBottom: 16 }}>
          <ArrowLeft size={14} /> Back to dashboard
        </button>

        <div className="li-card">
          <div className="section-header">
            <h2 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Briefcase size={20} /> Edit job listing
            </h2>
          </div>
          <div style={{ padding: 24 }}>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Job title *</label>
                <input type="text" className="form-control"
                  value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Location *</label>
                  <input type="text" className="form-control"
                    value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label>Job type</label>
                  <select className="form-control" value={form.jobType}
                    onChange={e => setForm({ ...form, jobType: e.target.value })}>
                    {JOB_TYPES.map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Minimum salary (USD/yr)</label>
                  <input type="number" className="form-control"
                    value={form.salaryMin} onChange={e => setForm({ ...form, salaryMin: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Maximum salary (USD/yr)</label>
                  <input type="number" className="form-control"
                    value={form.salaryMax} onChange={e => setForm({ ...form, salaryMax: e.target.value })} />
                </div>
              </div>

              <div className="form-group">
                <label>Status</label>
                <select className="form-control" value={form.status}
                  onChange={e => setForm({ ...form, status: e.target.value })}>
                  <option value="open">Open</option>
                  <option value="closed">Closed</option>
                </select>
              </div>

              <div className="form-group">
                <label>Job description *</label>
                <textarea className="form-control" rows={5}
                  value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} required />
              </div>

              <div className="form-group">
                <label>Qualifications</label>
                <textarea className="form-control" rows={4}
                  value={form.qualifications} onChange={e => setForm({ ...form, qualifications: e.target.value })} />
              </div>

              <div className="form-group">
                <label>Responsibilities</label>
                <textarea className="form-control" rows={4}
                  value={form.responsibilities} onChange={e => setForm({ ...form, responsibilities: e.target.value })} />
              </div>

              <div style={{ display: 'flex', gap: 10 }}>
                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? 'Saving...' : 'Save changes'}
                </button>
                <button type="button" className="btn btn-ghost" onClick={() => navigate('/employer/dashboard')}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
