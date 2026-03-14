import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Briefcase } from 'lucide-react';
import { AmdoxLogo } from '../components/Logo';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'seeker' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setLoading(true);
    try {
      const user = await register(form.name, form.email, form.password, form.role);
      navigate(user.role === 'employer' ? '/employer/dashboard' : '/seeker/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-layout-auth">
      <div className="auth-logo">
        <AmdoxLogo iconSize={52} textSize={22} />
      </div>

      <div className="auth-card">
        <h2>Make the most of your professional life</h2>
        <p className="auth-subtitle" style={{ fontSize: 14 }}>
          {form.role === 'seeker'
            ? 'Create your profile and find your next job'
            : 'Post jobs and find the right talent'}
        </p>

        {error && <div className="error-message">{error}</div>}

        {/* Role Selector */}
        <div className="role-selector">
          <button
            type="button"
            className={`role-option ${form.role === 'seeker' ? 'active' : ''}`}
            onClick={() => setForm({ ...form, role: 'seeker' })}
          >
            <div className="role-icon"><User size={20} /></div>
            <div className="role-label">Job Seeker</div>
          </button>
          <button
            type="button"
            className={`role-option ${form.role === 'employer' ? 'active' : ''}`}
            onClick={() => setForm({ ...form, role: 'employer' })}
          >
            <div className="role-icon"><Briefcase size={20} /></div>
            <div className="role-label">Employer</div>
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group" style={{ marginBottom: 12 }}>
              <label>First name</label>
              <input
                id="register-name"
                type="text"
                className="form-control"
                value={form.name.split(' ')[0] || form.name}
                onChange={e => {
                  const last = form.name.split(' ').slice(1).join(' ');
                  setForm({ ...form, name: last ? `${e.target.value} ${last}` : e.target.value });
                }}
                required
              />
            </div>
            <div className="form-group" style={{ marginBottom: 12 }}>
              <label>Last name</label>
              <input
                id="register-lastname"
                type="text"
                className="form-control"
                value={form.name.split(' ').slice(1).join(' ')}
                onChange={e => {
                  const first = form.name.split(' ')[0] || '';
                  setForm({ ...form, name: `${first} ${e.target.value}`.trim() });
                }}
              />
            </div>
          </div>

          <div className="form-group" style={{ marginBottom: 12 }}>
            <label>Email</label>
            <input
              id="register-email"
              type="email"
              className="form-control"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>

          <div className="form-group" style={{ marginBottom: 20 }}>
            <label>Password (6+ characters)</label>
            <input
              id="register-password"
              type="password"
              className="form-control"
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              required
            />
          </div>

          <p style={{ fontSize: 12, color: 'var(--li-text-muted)', marginBottom: 16, lineHeight: 1.5 }}>
            By clicking Agree & Join, you agree to the JobPortal{' '}
            <a href="#">User Agreement</a>,{' '}
            <a href="#">Privacy Policy</a>, and{' '}
            <a href="#">Cookie Policy</a>.
          </p>

          <button
            type="submit"
            className="btn btn-primary btn-block"
            disabled={loading}
            id="register-submit"
            style={{ fontSize: 16, padding: '12px' }}
          >
            {loading ? 'Creating account...' : 'Agree & Join'}
          </button>
        </form>

        <div className="auth-to-register">
          Already on JobPortal? <Link to="/login">Sign in</Link>
        </div>
      </div>
    </div>
  );
}
