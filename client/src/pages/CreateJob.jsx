import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import Notification from '../components/Notification';
import { ArrowLeft, Briefcase } from 'lucide-react';

const JOB_TYPES = ['Full-time', 'Part-time', 'Contract', 'Remote', 'Internship'];

export default function CreateJob() {
  const navigate = useNavigate();
  const [notification, setNotification] = useState(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    title: '', location: '', jobType: 'Full-time',
    salaryMin: '', salaryMax: '', description: '',
    qualifications: '', responsibilities: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/jobs', form);
      setNotification({ message: 'Job posted successfully!', type: 'success' });
      setTimeout(() => navigate('/employer/dashboard'), 1500);
    } catch (err) {
      setNotification({ message: err.response?.data?.message || 'Failed to post job', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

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
              <Briefcase size={20} /> Post a job
            </h2>
          </div>
          <div style={{ padding: 24 }}>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Job title *</label>
                <input type="text" className="form-control" placeholder="e.g. Senior React Developer"
                  value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required id="job-title" />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Location *</label>
                  <input type="text" className="form-control" placeholder="e.g. New York, NY or Remote"
                    value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} required id="job-location" />
                </div>
                <div className="form-group">
                  <label>Job type</label>
                  <select className="form-control" value={form.jobType}
                    onChange={e => setForm({ ...form, jobType: e.target.value })} id="job-type">
                    {JOB_TYPES.map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Minimum salary (USD/yr)</label>
                  <input type="number" className="form-control" placeholder="e.g. 60000"
                    value={form.salaryMin} onChange={e => setForm({ ...form, salaryMin: e.target.value })} id="salary-min" />
                </div>
                <div className="form-group">
                  <label>Maximum salary (USD/yr)</label>
                  <input type="number" className="form-control" placeholder="e.g. 120000"
                    value={form.salaryMax} onChange={e => setForm({ ...form, salaryMax: e.target.value })} id="salary-max" />
                </div>
              </div>

              <div className="form-group">
                <label>Job description *</label>
                <textarea className="form-control" rows={5}
                  placeholder="Describe the role, what you're looking for, and what the team works on..."
                  value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} required id="job-description" />
              </div>

              <div className="form-group">
                <label>Qualifications</label>
                <textarea className="form-control" rows={4}
                  placeholder="Required experience, education, or certifications..."
                  value={form.qualifications} onChange={e => setForm({ ...form, qualifications: e.target.value })} id="job-qualifications" />
              </div>

              <div className="form-group">
                <label>Responsibilities</label>
                <textarea className="form-control" rows={4}
                  placeholder="Key responsibilities and day-to-day tasks..."
                  value={form.responsibilities} onChange={e => setForm({ ...form, responsibilities: e.target.value })} id="job-responsibilities" />
              </div>

              <div style={{ display: 'flex', gap: 10 }}>
                <button type="submit" className="btn btn-primary" disabled={loading} id="post-job-btn">
                  {loading ? 'Posting...' : 'Post job'}
                </button>
                <button type="button" className="btn btn-ghost" onClick={() => navigate('/employer/dashboard')}>
                  Discard
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
