import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { AmdoxLogo } from '../components/Logo';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      navigate(user.role === 'employer' ? '/employer/dashboard' : '/seeker/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-layout-auth">
      {/* Logo */}
      <div className="auth-logo">
        <AmdoxLogo iconSize={52} textSize={22} />
      </div>

      <div className="auth-card">
        <h2>Sign in</h2>
        <p className="auth-subtitle">Stay updated on your professional world</p>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email or phone</label>
            <input
              id="login-email"
              type="email"
              className="form-control"
              placeholder=""
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              required
              autoFocus
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              id="login-password"
              type="password"
              className="form-control"
              placeholder=""
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              required
            />
          </div>
          <a href="#" style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 20, color: 'var(--li-blue)' }}>
            Forgot password?
          </a>
          <button
            type="submit"
            className="btn btn-primary btn-block"
            disabled={loading}
            id="login-submit"
            style={{ fontSize: 16, padding: '12px' }}
          >
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        <div className="auth-to-register">
          New to JobPortal? <Link to="/register">Join now</Link>
        </div>
      </div>
    </div>
  );
}
