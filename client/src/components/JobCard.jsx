import { useNavigate } from 'react-router-dom';
import { MapPin, Clock, DollarSign, Building2 } from 'lucide-react';

export default function JobCard({ job }) {
  const navigate = useNavigate();

  const formatSalary = (min, max) => {
    if (!min && !max) return null;
    const fmt = (n) => n >= 1000 ? `$${(n / 1000).toFixed(0)}K` : `$${n}`;
    if (min && max) return `${fmt(min)} – ${fmt(max)}`;
    if (min) return `From ${fmt(min)}`;
    return `Up to ${fmt(max)}`;
  };

  const salary = formatSalary(job.salaryMin, job.salaryMax);
  const companyLetter = (job.employer?.companyName || job.employer?.name || 'C')[0].toUpperCase();
  const postedDate = new Date(job.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

  return (
    <div className="job-card" onClick={() => navigate(`/jobs/${job._id}`)}>
      {/* Company Logo */}
      <div className="job-card-logo">
        {companyLetter}
      </div>

      <div className="job-card-body">
        <div className="job-card-title">{job.title}</div>
        <div className="job-card-company">
          {job.employer?.companyName || job.employer?.name || 'Company'}
        </div>
        <div className="job-card-meta">
          <span className="job-card-meta-item">
            <MapPin size={12} />
            {job.location}
          </span>
          <span className="job-card-meta-item">
            <Clock size={12} />
            {postedDate}
          </span>
          {salary && (
            <span className="job-card-meta-item" style={{ color: 'var(--li-green)', fontWeight: 500 }}>
              <DollarSign size={12} />
              {salary}
            </span>
          )}
        </div>
        <div className="job-card-tags">
          <span className="li-badge li-badge-blue">{job.jobType}</span>
          <span className="li-badge li-badge-gray">
            <Building2 size={11} style={{ display: 'inline', verticalAlign: 'middle' }} />
            {' '}{job.employer?.companyName || 'Company'}
          </span>
        </div>
      </div>
    </div>
  );
}
