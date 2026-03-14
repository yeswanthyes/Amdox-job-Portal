import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, MapPin, SlidersHorizontal, Briefcase } from 'lucide-react';
import api from '../services/api';
import JobCard from '../components/JobCard';

const JOB_TYPES = ['Full-time', 'Part-time', 'Contract', 'Remote', 'Internship'];

export default function JobListings() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState(searchParams.get('search') || '');
  const [location, setLocation] = useState(searchParams.get('location') || '');
  const [jobType, setJobType] = useState('');
  const [salaryMin, setSalaryMin] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    fetchJobs();
  }, []);

  useEffect(() => {
    const s = searchParams.get('search');
    const l = searchParams.get('location');
    if (s || l) {
      setKeyword(s || '');
      setLocation(l || '');
      fetchJobs({ search: s, location: l });
    }
  }, [searchParams.toString()]);

  const fetchJobs = async (overrides) => {
    setLoading(true);
    try {
      const params = {};
      const k = overrides?.search ?? keyword;
      const loc = overrides?.location ?? location;
      if (k) params.search = k;
      if (loc) params.location = loc;
      if (jobType) params.jobType = jobType;
      if (salaryMin) params.salaryMin = salaryMin;
      const res = await api.get('/jobs', { params });
      setJobs(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchJobs();
  };

  const filteredJobs = activeTab === 'all' ? jobs : jobs.filter(j => j.jobType === activeTab);

  return (
    <div style={{ background: 'var(--li-bg)', minHeight: '100vh' }}>
      <div style={{ maxWidth: 'var(--content-max)', margin: '0 auto', padding: 'calc(var(--nav-height) + 20px) 16px 40px' }}>

        {/* Search Filters */}
        <div className="search-filters-bar">
          <form onSubmit={handleSearch} style={{ display: 'flex', gap: 10, flex: 1, flexWrap: 'wrap', alignItems: 'center' }}>
            <div className="li-search-input" style={{ flex: '2', minWidth: 180 }}>
              <Search size={16} color="#666" />
              <input
                id="jobs-search"
                type="text"
                placeholder="Job title, keyword, or company"
                value={keyword}
                onChange={e => setKeyword(e.target.value)}
              />
            </div>
            <div className="li-search-input" style={{ flex: '1', minWidth: 140 }}>
              <MapPin size={16} color="#666" />
              <input
                id="jobs-location"
                type="text"
                placeholder="City or remote"
                value={location}
                onChange={e => setLocation(e.target.value)}
              />
            </div>
            <select
              className="filter-select"
              value={jobType}
              onChange={e => { setJobType(e.target.value); }}
              id="filter-job-type"
            >
              <option value="">Job type</option>
              {JOB_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
            <select
              className="filter-select"
              value={salaryMin}
              onChange={e => setSalaryMin(e.target.value)}
              id="filter-salary"
            >
              <option value="">Any salary</option>
              <option value="30000">$30K+</option>
              <option value="50000">$50K+</option>
              <option value="80000">$80K+</option>
              <option value="100000">$100K+</option>
              <option value="150000">$150K+</option>
            </select>
            <button type="submit" className="btn btn-primary btn-sm">
              <Search size={14} /> Search
            </button>
          </form>
        </div>

        {/* Result Count */}
        {!loading && (
          <p style={{ fontSize: 13, color: 'var(--li-text-secondary)', marginBottom: 12 }}>
            <strong>{filteredJobs.length}</strong> {filteredJobs.length === 1 ? 'result' : 'results'}
            {keyword ? ` for "${keyword}"` : ''}
            {location ? ` in "${location}"` : ''}
          </p>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 16, alignItems: 'start' }}>
          {/* Job List */}
          <div>
            {loading ? (
              <div className="loading-spinner"><div className="spinner" /></div>
            ) : filteredJobs.length > 0 ? (
              <div className="jobs-feed">
                {filteredJobs.map(job => <JobCard key={job._id} job={job} />)}
              </div>
            ) : (
              <div className="li-card">
                <div className="empty-state">
                  <Briefcase size={48} />
                  <h3>No matching jobs found</h3>
                  <p>Try different keywords, location, or filters.</p>
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar */}
          <div style={{ position: 'sticky', top: 'calc(var(--nav-height) + 20px)' }}>
            {/* Job Alerts */}
            <div className="right-sidebar-card" style={{ marginBottom: 8 }}>
              <h3>Job Alerts</h3>
              <div style={{ padding: '14px 16px' }}>
                <p style={{ fontSize: 13, color: 'var(--li-text-secondary)', marginBottom: 12 }}>
                  Get notified about new {keyword || 'matching'} jobs.
                </p>
                <button className="btn btn-secondary btn-block btn-sm">
                  Set alert
                </button>
              </div>
            </div>

            {/* Filter by Type */}
            <div className="right-sidebar-card">
              <h3>Job type</h3>
              {JOB_TYPES.map(type => (
                <div
                  key={type}
                  className="right-sidebar-card-item"
                  onClick={() => { setJobType(jobType === type ? '' : type); }}
                  style={{ display: 'flex', alignItems: 'center', gap: 8 }}
                >
                  <input
                    type="checkbox"
                    checked={jobType === type}
                    readOnly
                    style={{ accentColor: 'var(--li-blue)', width: 16, height: 16, cursor: 'pointer' }}
                  />
                  <span style={{ fontSize: 13 }}>{type}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
