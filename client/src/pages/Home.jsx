import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Search, MapPin, TrendingUp, Building2, Users, ArrowRight } from 'lucide-react';
import api from '../services/api';

function LinkedInLogo() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 34 34" style={{ width: 80, height: 80, borderRadius: 8 }}>
      <rect width="34" height="34" rx="4" fill="#0A66C2"/>
      <text x="5" y="26" fontFamily="Arial" fontWeight="bold" fontSize="22" fill="white">in</text>
    </svg>
  );
}

const JOB_CATEGORIES = [
  { label: 'Technology', count: '2.4M', icon: '💻' },
  { label: 'Finance', count: '1.1M', icon: '📊' },
  { label: 'Healthcare', count: '890K', icon: '🏥' },
  { label: 'Marketing', count: '750K', icon: '📢' },
  { label: 'Education', count: '620K', icon: '🎓' },
  { label: 'Engineering', count: '1.8M', icon: '⚙️' },
  { label: 'Sales', count: '980K', icon: '📈' },
  { label: 'Design', count: '430K', icon: '🎨' },
];

export default function Home() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('');
  const [recentJobs, setRecentJobs] = useState([]);

  useEffect(() => {
    api.get('/jobs').then(res => setRecentJobs(res.data.slice(0, 4))).catch(() => {});
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (keyword) params.set('search', keyword);
    if (location) params.set('location', location);
    navigate(`/jobs?${params.toString()}`);
  };

  return (
    <div style={{ background: 'var(--li-bg)', minHeight: '100vh' }}>
      {/* Hero */}
      <div className="li-hero">
        <div className="li-hero-inner">
          <div className="li-hero-content">
            <h1>
              <span>Welcome to your</span><br />
              professional community
            </h1>
          </div>
          <div className="li-hero-search">
            <h3>Find your next opportunity</h3>
            <p>Search from thousands of job listings and connect with top employers.</p>
            <form onSubmit={handleSearch}>
              <div className="li-hero-search-group">
                <div className="li-search-input">
                  <Search size={16} color="#666" />
                  <input
                    id="hero-search-keyword"
                    type="text"
                    placeholder="Job title or keyword"
                    value={keyword}
                    onChange={e => setKeyword(e.target.value)}
                  />
                </div>
                <div className="li-search-input" style={{ maxWidth: 140 }}>
                  <MapPin size={16} color="#666" />
                  <input
                    id="hero-search-location"
                    type="text"
                    placeholder="Location"
                    value={location}
                    onChange={e => setLocation(e.target.value)}
                  />
                </div>
              </div>
              <button type="submit" className="btn btn-primary btn-block" id="hero-search-btn">
                Search Jobs
              </button>
            </form>
            {!user && (
              <p style={{ marginTop: 12, fontSize: 12, color: 'var(--li-text-secondary)', textAlign: 'center' }}>
                <Link to="/register">New to JobPortal? Join now</Link>
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="li-home-main">
        {/* Categories */}
        <div style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 16, color: 'var(--li-text-primary)' }}>
            Explore opportunities by category
          </h2>
          <div className="li-categories">
            {JOB_CATEGORIES.map(cat => (
              <Link
                key={cat.label}
                to={`/jobs?search=${cat.label}`}
                className="li-category-card"
              >
                <div style={{ fontSize: 28, marginBottom: 8 }}>{cat.icon}</div>
                <h3>{cat.label}</h3>
                <p>{cat.count} jobs available</p>
              </Link>
            ))}
          </div>
        </div>

        {/* Latest Jobs */}
        {recentJobs.length > 0 && (
          <div style={{ marginBottom: 32 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h2 style={{ fontSize: 22, fontWeight: 700, color: 'var(--li-text-primary)' }}>
                Latest openings
              </h2>
              <Link to="/jobs" className="btn btn-secondary btn-sm">
                See all jobs <ArrowRight size={14} />
              </Link>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 12 }}>
              {recentJobs.map(job => (
                <div
                  key={job._id}
                  className="li-card"
                  style={{ cursor: 'pointer', padding: 16 }}
                  onClick={() => navigate(`/jobs/${job._id}`)}
                >
                  <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 10 }}>
                    <div className="job-card-logo" style={{ width: 40, height: 40, fontSize: 16 }}>
                      {(job.employer?.companyName || job.employer?.name || 'C')[0].toUpperCase()}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--li-blue)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {job.title}
                      </div>
                      <div style={{ fontSize: 13, color: 'var(--li-text-secondary)' }}>
                        {job.employer?.companyName || job.employer?.name || 'Company'}
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    <span className="li-badge li-badge-gray">{job.location}</span>
                    <span className="li-badge li-badge-blue">{job.jobType}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CTA for guests */}
        {!user && (
          <div style={{
            background: 'white',
            border: '1px solid var(--li-border)',
            borderRadius: 12,
            padding: '40px 48px',
            textAlign: 'center',
            marginBottom: 32
          }}>
            <h2 style={{ fontSize: 28, fontWeight: 300, marginBottom: 8 }}>
              Post a job today. <span style={{ fontWeight: 700, color: 'var(--li-blue)' }}>Hire faster.</span>
            </h2>
            <p style={{ color: 'var(--li-text-secondary)', marginBottom: 24 }}>
              Reach the world's largest professional network. Find and hire top talent.
            </p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/register" className="btn btn-primary">
                Get started for free
              </Link>
              <Link to="/jobs" className="btn btn-ghost">
                Browse jobs
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
