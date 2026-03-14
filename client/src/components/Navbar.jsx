import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Search, Home, Briefcase, Users, User, LogOut } from 'lucide-react';
import { useState } from 'react';
import { AmdoxLogo } from './Logo';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleSearch = (e) => {
    if (e.key === 'Enter' && search.trim()) {
      navigate(`/jobs?search=${encodeURIComponent(search)}`);
    }
  };

  const dashboardPath = user?.role === 'employer' ? '/employer/dashboard' : '/seeker/dashboard';

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* Logo */}
        <div className="navbar-logo">
          <Link to="/" aria-label="Amdox Job Portal Home" style={{ textDecoration: 'none' }}>
            <AmdoxLogo iconSize={32} textSize={18} />
          </Link>
        </div>

        {/* Search */}
        <div className="navbar-search">
          <Search size={16} color="#666" />
          <input
            type="text"
            placeholder="Search"
            value={search}
            onChange={e => setSearch(e.target.value)}
            onKeyDown={handleSearch}
            id="navbar-search"
          />
        </div>

        {/* Nav Links */}
        <div className="navbar-nav">
          <Link to="/" className="navbar-nav-item">
            <Home size={22} />
            <span>Home</span>
          </Link>
          <Link to="/jobs" className="navbar-nav-item">
            <Briefcase size={22} />
            <span>Jobs</span>
          </Link>

          {user ? (
            <>
              <Link to={dashboardPath} className="navbar-nav-item">
                <Users size={22} />
                <span>Dashboard</span>
              </Link>
              <Link to="/profile" className="navbar-nav-item">
                <User size={22} />
                <span>Me</span>
              </Link>
              <div className="navbar-divider" />
              <button className="navbar-nav-item-btn" onClick={handleLogout} style={{cursor:'pointer'}}>
                <LogOut size={22} />
                <span>Sign Out</span>
              </button>
              {user.role === 'employer' && (
                <Link to="/employer/create-job" className="navbar-nav-item" style={{marginLeft:'4px'}}>
                  <span style={{
                    padding: '6px 16px',
                    border: '1.5px solid #0A66C2',
                    borderRadius: '9999px',
                    color: '#0A66C2',
                    fontWeight: 600,
                    fontSize: 14
                  }}>
                    Post a job
                  </span>
                </Link>
              )}
            </>
          ) : (
            <>
              <div className="navbar-divider" />
              <Link to="/login" className="navbar-nav-item">
                <span style={{ fontWeight: 600, fontSize: 15 }}>Sign in</span>
              </Link>
              <Link to="/register" style={{
                display: 'flex',
                alignItems: 'center',
                margin: '0 12px',
                padding: '8px 24px',
                border: '1.5px solid #0A66C2',
                borderRadius: '9999px',
                color: '#0A66C2',
                fontWeight: 600,
                fontSize: 15,
                textDecoration: 'none',
                whiteSpace: 'nowrap',
                transition: '0.15s ease',
              }}
              onMouseEnter={e => { e.target.style.background = '#EBF3FB'; }}
              onMouseLeave={e => { e.target.style.background = 'transparent'; }}
              >
                Join now
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
