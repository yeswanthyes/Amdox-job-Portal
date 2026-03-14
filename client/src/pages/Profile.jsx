import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import Notification from '../components/Notification';
import {
  Edit3, Save, Upload, MapPin, Phone, Globe, CheckCircle,
  Camera, Pencil, Plus, X, Mail, Link2, Briefcase, GraduationCap,
  Star, Eye, Users, TrendingUp, ExternalLink, FileText
} from 'lucide-react';

const API_BASE = 'http://localhost:5000';

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [profileData, setProfileData] = useState(null);
  const [editSection, setEditSection] = useState(null); // 'intro' | 'about' | 'contact' | 'skills' | 'experience' | 'education'
  const [notification, setNotification] = useState(null);
  const [saving, setSaving] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [uploadingBanner, setUploadingBanner] = useState(false);
  const [uploadingResume, setUploadingResume] = useState(false);
  const avatarRef = useRef();
  const bannerRef = useRef();
  const resumeRef = useRef();

  const [introForm, setIntroForm] = useState({});
  const [aboutForm, setAboutForm] = useState('');
  const [contactForm, setContactForm] = useState({});
  const [skillsForm, setSkillsForm] = useState('');

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await api.get('/users/profile');
      setProfileData(res.data);
      setIntroForm({
        name: res.data.name || '',
        headline: res.data.headline || '',
        location: res.data.location || '',
        openToWork: res.data.openToWork || false,
        companyName: res.data.companyName || '',
        companyDescription: res.data.companyDescription || '',
        companyWebsite: res.data.companyWebsite || '',
      });
      setAboutForm(res.data.about || '');
      setContactForm({
        phone: res.data.phone || '',
        contactEmail: res.data.contactEmail || res.data.email || '',
        contactLinkedin: res.data.contactLinkedin || '',
        contactWebsite: res.data.contactWebsite || '',
      });
      setSkillsForm(Array.isArray(res.data.skills) ? res.data.skills.join(', ') : '');
    } catch (err) { console.error(err); }
  };

  const saveSection = async (data) => {
    setSaving(true);
    try {
      const res = await api.put('/users/profile', data);
      setProfileData(res.data);
      updateUser(res.data);
      setEditSection(null);
      setNotification({ message: 'Profile updated!', type: 'success' });
    } catch (err) {
      setNotification({ message: 'Failed to save changes', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  const handleAvatarUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploadingAvatar(true);
    try {
      const fd = new FormData();
      fd.append('avatar', file);
      const res = await api.post('/users/avatar', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      setProfileData(prev => ({ ...prev, avatar: res.data.avatar }));
      updateUser({ avatar: res.data.avatar });
      setNotification({ message: 'Profile photo updated!', type: 'success' });
    } catch {
      setNotification({ message: 'Failed to upload photo', type: 'error' });
    } finally {
      setUploadingAvatar(false);
    }
  };

  const handleBannerUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploadingBanner(true);
    try {
      const fd = new FormData();
      fd.append('banner', file);
      const res = await api.post('/users/banner', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      setProfileData(prev => ({ ...prev, banner: res.data.banner }));
      setNotification({ message: 'Background photo updated!', type: 'success' });
    } catch {
      setNotification({ message: 'Failed to upload banner', type: 'error' });
    } finally {
      setUploadingBanner(false);
    }
  };

  const handleResumeUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploadingResume(true);
    try {
      const fd = new FormData();
      fd.append('resume', file);
      const res = await api.post('/users/resume', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      setProfileData(prev => ({ ...prev, resume: res.data.resume }));
      setNotification({ message: 'Resume uploaded!', type: 'success' });
    } catch {
      setNotification({ message: 'Resume upload failed', type: 'error' });
    } finally {
      setUploadingResume(false);
    }
  };

  if (!profileData) return (
    <div style={{ paddingTop: 'var(--nav-height)' }}>
      <div className="loading-spinner"><div className="spinner" /></div>
    </div>
  );

  const initials = profileData.name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'U';
  const avatarUrl = profileData.avatar ? `${API_BASE}/uploads/${profileData.avatar}` : null;
  const bannerUrl = profileData.banner ? `${API_BASE}/uploads/${profileData.banner}` : null;
  const isSeeker = profileData.role === 'seeker';

  return (
    <div style={{ background: 'var(--li-bg)', minHeight: '100vh' }}>
      {notification && (
        <Notification message={notification.message} type={notification.type} onClose={() => setNotification(null)} />
      )}

      {/* Hidden file inputs */}
      <input ref={avatarRef} type="file" accept="image/*" onChange={handleAvatarUpload} style={{ display: 'none' }} />
      <input ref={bannerRef} type="file" accept="image/*" onChange={handleBannerUpload} style={{ display: 'none' }} />
      <input ref={resumeRef} type="file" accept=".pdf,.doc,.docx" onChange={handleResumeUpload} style={{ display: 'none' }} />

      <div className="profile-page-layout">

        {/* ===== TOP CARD ===== */}
        <div style={{ background: 'white', border: '1px solid var(--li-border)', borderRadius: 12, overflow: 'hidden', marginBottom: 12 }}>

          {/* Banner */}
          <div style={{ position: 'relative', height: 200 }}>
            {bannerUrl ? (
              <img src={bannerUrl} alt="Banner" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <div style={{ height: '100%', background: 'linear-gradient(135deg, #1B2D45 0%, #0A66C2 100%)' }} />
            )}
            {/* Edit Banner Button */}
            <button
              onClick={() => bannerRef.current?.click()}
              style={{
                position: 'absolute', top: 12, right: 12,
                background: 'rgba(0,0,0,0.55)', color: 'white',
                border: 'none', borderRadius: 8, padding: '6px 12px',
                cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 500
              }}
              title="Edit background photo"
            >
              {uploadingBanner ? '...' : <><Camera size={14} /> Edit background</>}
            </button>
          </div>

          {/* Avatar + name row */}
          <div style={{ padding: '0 24px 24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 16 }}>
              {/* Avatar */}
              <div style={{ position: 'relative', marginTop: -60 }}>
                <div style={{
                  width: 120, height: 120, borderRadius: '50%',
                  border: '4px solid white', overflow: 'hidden',
                  background: 'var(--li-blue-light)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 40, fontWeight: 700, color: 'var(--li-blue)',
                  cursor: 'pointer', position: 'relative'
                }}
                  onClick={() => avatarRef.current?.click()}
                  title="Change profile photo"
                >
                  {avatarUrl
                    ? <img src={avatarUrl} alt="Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    : initials
                  }
                  {/* Camera overlay */}
                  <div style={{
                    position: 'absolute', bottom: 0, left: 0, right: 0,
                    background: 'rgba(0,0,0,0.45)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    padding: 6, borderBottomLeftRadius: '50%', borderBottomRightRadius: '50%'
                  }}>
                    {uploadingAvatar ? <span style={{ fontSize: 11, color: 'white' }}>...</span> : <Camera size={16} color="white" />}
                  </div>
                </div>
                {/* Open to Work ring */}
                {isSeeker && profileData.openToWork && (
                  <div style={{
                    position: 'absolute', bottom: -8, left: '50%', transform: 'translateX(-50%)',
                    background: '#057642', color: 'white', borderRadius: 10,
                    padding: '2px 8px', fontSize: 10, fontWeight: 700, whiteSpace: 'nowrap',
                    border: '2px solid white'
                  }}>
                    #OPEN TO WORK
                  </div>
                )}
              </div>

              {/* Top actions */}
              <div style={{ display: 'flex', gap: 8, paddingBottom: 4 }}>
                {isSeeker && (
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => {
                      const newVal = !profileData.openToWork;
                      setProfileData(prev => ({ ...prev, openToWork: newVal }));
                      saveSection({ openToWork: newVal });
                    }}
                    style={profileData.openToWork ? { background: '#E8F5EE', borderColor: '#057642', color: '#057642' } : {}}
                  >
                    {profileData.openToWork ? <CheckCircle size={14} /> : <Briefcase size={14} />}
                    {profileData.openToWork ? 'Open to work ✓' : 'Open to work'}
                  </button>
                )}
                <button className="btn btn-ghost btn-sm" onClick={() => setEditSection('intro')}>
                  <Pencil size={14} /> Edit intro
                </button>
              </div>
            </div>

            {/* Name / Headline / Location */}
            {editSection === 'intro' ? (
              <div style={{ border: '1px solid var(--li-border)', borderRadius: 8, padding: 16, marginBottom: 12, background: '#fafafa' }}>
                <h3 style={{ marginBottom: 12, fontSize: 15 }}>Edit intro</h3>
                <div className="form-row" style={{ marginBottom: 12 }}>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label>Full name</label>
                    <input className="form-control" value={introForm.name}
                      onChange={e => setIntroForm({ ...introForm, name: e.target.value })} />
                  </div>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label>Headline</label>
                    <input className="form-control" placeholder="e.g. Software Engineer at Amdox"
                      value={introForm.headline}
                      onChange={e => setIntroForm({ ...introForm, headline: e.target.value })} />
                  </div>
                </div>
                <div className="form-group" style={{ marginBottom: 12 }}>
                  <label>Location</label>
                  <input className="form-control" placeholder="City, Country"
                    value={introForm.location}
                    onChange={e => setIntroForm({ ...introForm, location: e.target.value })} />
                </div>
                {!isSeeker && (
                  <>
                    <div className="form-row" style={{ marginBottom: 12 }}>
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label>Company name</label>
                        <input className="form-control" value={introForm.companyName}
                          onChange={e => setIntroForm({ ...introForm, companyName: e.target.value })} />
                      </div>
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label>Company website</label>
                        <input className="form-control" placeholder="https://..." value={introForm.companyWebsite}
                          onChange={e => setIntroForm({ ...introForm, companyWebsite: e.target.value })} />
                      </div>
                    </div>
                    <div className="form-group" style={{ marginBottom: 12 }}>
                      <label>Company description</label>
                      <textarea className="form-control" rows={2} value={introForm.companyDescription}
                        onChange={e => setIntroForm({ ...introForm, companyDescription: e.target.value })} />
                    </div>
                  </>
                )}
                <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
                  <button className="btn btn-primary btn-sm" disabled={saving}
                    onClick={() => saveSection(introForm)}>
                    {saving ? 'Saving...' : 'Save'}
                  </button>
                  <button className="btn btn-ghost btn-sm" onClick={() => setEditSection(null)}>Cancel</button>
                </div>
              </div>
            ) : (
              <>
                <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 2 }}>{profileData.name}</h1>
                {profileData.headline && (
                  <p style={{ fontSize: 15, color: 'var(--li-text-secondary)', marginBottom: 4 }}>{profileData.headline}</p>
                )}
                {profileData.companyName && !isSeeker && (
                  <p style={{ fontSize: 14, color: 'var(--li-text-secondary)', marginBottom: 4 }}>
                    <Briefcase size={13} style={{ verticalAlign: 'middle' }} /> {profileData.companyName}
                  </p>
                )}
                {profileData.location && (
                  <p style={{ fontSize: 14, color: 'var(--li-blue)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 4 }}>
                    <MapPin size={13} /> {profileData.location}
                  </p>
                )}
                {/* Stats row */}
                <div style={{ display: 'flex', gap: 16, marginTop: 8, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: 13, color: 'var(--li-blue)', cursor: 'pointer', fontWeight: 500 }}>
                    <Eye size={13} style={{ verticalAlign: 'middle' }} /> Profile viewers
                  </span>
                  <span style={{ fontSize: 13, color: 'var(--li-blue)', cursor: 'pointer', fontWeight: 500 }}>
                    <TrendingUp size={13} style={{ verticalAlign: 'middle' }} /> Recent activity
                  </span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* ===== ANALYTICS CARD (seeker) ===== */}
        {isSeeker && (
          <div style={{ background: 'white', border: '1px solid var(--li-border)', borderRadius: 12, padding: '16px 24px', marginBottom: 12 }}>
            <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12 }}>Analytics</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
              {[
                { icon: <Eye size={20} />, label: 'Profile views', value: Math.floor(Math.random() * 50) + 10 },
                { icon: <TrendingUp size={20} />, label: 'Post impressions', value: 0 },
                { icon: <Users size={20} />, label: 'Search appearances', value: Math.floor(Math.random() * 10) + 1 },
              ].map(s => (
                <div key={s.label} style={{
                  padding: 12, border: '1px solid var(--li-border)', borderRadius: 8,
                  cursor: 'pointer', transition: 'box-shadow 0.15s'
                }}>
                  <div style={{ color: 'var(--li-text-secondary)', marginBottom: 6 }}>{s.icon}</div>
                  <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--li-text-primary)' }}>{s.value}</div>
                  <div style={{ fontSize: 12, color: 'var(--li-text-secondary)' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===== ABOUT CARD ===== */}
        <div style={{ background: 'white', border: '1px solid var(--li-border)', borderRadius: 12, padding: '20px 24px', marginBottom: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <h2 style={{ fontSize: 18, fontWeight: 700 }}>About</h2>
            <button className="btn btn-ghost btn-sm" onClick={() => setEditSection(editSection === 'about' ? null : 'about')}>
              <Pencil size={14} />
            </button>
          </div>
          {editSection === 'about' ? (
            <div>
              <textarea className="form-control" rows={5}
                placeholder="Tell your professional story — your experience, skills, and goals..."
                value={aboutForm} onChange={e => setAboutForm(e.target.value)} />
              <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                <button className="btn btn-primary btn-sm" disabled={saving}
                  onClick={() => saveSection({ about: aboutForm })}>
                  {saving ? 'Saving...' : 'Save'}
                </button>
                <button className="btn btn-ghost btn-sm" onClick={() => setEditSection(null)}>Cancel</button>
              </div>
            </div>
          ) : (
            <p style={{ fontSize: 14, color: profileData.about ? 'var(--li-text-secondary)' : 'var(--li-text-muted)', lineHeight: 1.7, whiteSpace: 'pre-wrap' }}>
              {profileData.about || 'Add a summary about yourself to help recruiters and colleagues understand your background, skills, and professional goals.'}
            </p>
          )}
        </div>

        {/* ===== EXPERIENCE / SKILLS (seeker) ===== */}
        {isSeeker && (
          <div style={{ background: 'white', border: '1px solid var(--li-border)', borderRadius: 12, padding: '20px 24px', marginBottom: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <h2 style={{ fontSize: 18, fontWeight: 700 }}>Experience</h2>
              <div style={{ display: 'flex', gap: 6 }}>
                <button className="btn btn-ghost btn-sm" onClick={() => setEditSection(editSection === 'experience' ? null : 'experience')}>
                  <Pencil size={14} />
                </button>
              </div>
            </div>
            {editSection === 'experience' ? (
              <div>
                <textarea className="form-control" rows={4}
                  placeholder="Describe your work experience, job titles, and responsibilities..."
                  value={introForm.experience || profileData.experience || ''}
                  onChange={e => setIntroForm({ ...introForm, experience: e.target.value })} />
                <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                  <button className="btn btn-primary btn-sm" disabled={saving}
                    onClick={() => saveSection({ experience: introForm.experience || '' })}>
                    {saving ? 'Saving...' : 'Save'}
                  </button>
                  <button className="btn btn-ghost btn-sm" onClick={() => setEditSection(null)}>Cancel</button>
                </div>
              </div>
            ) : profileData.experience ? (
              <div style={{ display: 'flex', gap: 12 }}>
                <div style={{ width: 40, height: 40, background: 'var(--li-blue-light)', borderRadius: 6,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Briefcase size={18} color="var(--li-blue)" />
                </div>
                <p style={{ fontSize: 14, color: 'var(--li-text-secondary)', lineHeight: 1.7, whiteSpace: 'pre-wrap' }}>
                  {profileData.experience}
                </p>
              </div>
            ) : (
              <p style={{ fontSize: 14, color: 'var(--li-text-muted)' }}>
                Add your work history to stand out to employers.{' '}
                <span style={{ color: 'var(--li-blue)', cursor: 'pointer', fontWeight: 600 }}
                  onClick={() => setEditSection('experience')}>Add experience</span>
              </p>
            )}
          </div>
        )}

        {/* ===== SKILLS CARD (seeker) ===== */}
        {isSeeker && (
          <div style={{ background: 'white', border: '1px solid var(--li-border)', borderRadius: 12, padding: '20px 24px', marginBottom: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <h2 style={{ fontSize: 18, fontWeight: 700 }}>Skills</h2>
              <button className="btn btn-ghost btn-sm" onClick={() => setEditSection(editSection === 'skills' ? null : 'skills')}>
                <Pencil size={14} />
              </button>
            </div>
            {editSection === 'skills' ? (
              <div>
                <label style={{ fontSize: 13, color: 'var(--li-text-secondary)', display: 'block', marginBottom: 6 }}>
                  Separate skills with commas
                </label>
                <input className="form-control" placeholder="React, Node.js, Python, SQL..."
                  value={skillsForm} onChange={e => setSkillsForm(e.target.value)} />
                <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                  <button className="btn btn-primary btn-sm" disabled={saving}
                    onClick={() => saveSection({ skills: skillsForm.split(',').map(s => s.trim()).filter(Boolean) })}>
                    {saving ? 'Saving...' : 'Save'}
                  </button>
                  <button className="btn btn-ghost btn-sm" onClick={() => setEditSection(null)}>Cancel</button>
                </div>
              </div>
            ) : profileData.skills?.length > 0 ? (
              <div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {profileData.skills.map(skill => (
                    <span key={skill} style={{
                      padding: '6px 14px', background: 'var(--li-blue-light)', color: 'var(--li-blue)',
                      borderRadius: 20, fontSize: 13, fontWeight: 500, border: '1px solid rgba(10,102,194,0.2)'
                    }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              <p style={{ fontSize: 14, color: 'var(--li-text-muted)' }}>
                No skills added yet.{' '}
                <span style={{ color: 'var(--li-blue)', cursor: 'pointer', fontWeight: 600 }}
                  onClick={() => setEditSection('skills')}>Add skills</span>
              </p>
            )}
          </div>
        )}

        {/* ===== RESUME CARD (seeker) ===== */}
        {isSeeker && (
          <div style={{ background: 'white', border: '1px solid var(--li-border)', borderRadius: 12, padding: '20px 24px', marginBottom: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <h2 style={{ fontSize: 18, fontWeight: 700 }}>Resume</h2>
              <button className="btn btn-ghost btn-sm" onClick={() => resumeRef.current?.click()}>
                <Upload size={14} /> {profileData.resume ? 'Replace' : 'Upload'}
              </button>
            </div>
            {profileData.resume ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 12, background: 'var(--li-bg)', borderRadius: 8 }}>
                <div style={{ width: 40, height: 40, background: '#FFF0F0', borderRadius: 6,
                  display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <FileText size={20} color="#CC1016" />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{profileData.resume}</div>
                  <div style={{ fontSize: 12, color: 'var(--li-text-muted)' }}>Resume / CV</div>
                </div>
                <a href={`${API_BASE}/uploads/${profileData.resume}`} target="_blank" rel="noopener noreferrer"
                  className="btn btn-ghost btn-xs">
                  <ExternalLink size={13} />
                </a>
              </div>
            ) : (
              <p style={{ fontSize: 14, color: 'var(--li-text-muted)' }}>No resume uploaded yet.</p>
            )}
          </div>
        )}

        {/* ===== CONTACT INFO CARD ===== */}
        <div style={{ background: 'white', border: '1px solid var(--li-border)', borderRadius: 12, padding: '20px 24px', marginBottom: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <h2 style={{ fontSize: 18, fontWeight: 700 }}>Contact info</h2>
            <button className="btn btn-ghost btn-sm" onClick={() => setEditSection(editSection === 'contact' ? null : 'contact')}>
              <Pencil size={14} />
            </button>
          </div>
          {editSection === 'contact' ? (
            <div>
              <div className="form-row" style={{ marginBottom: 12 }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label>Email</label>
                  <input className="form-control" type="email" value={contactForm.contactEmail}
                    onChange={e => setContactForm({ ...contactForm, contactEmail: e.target.value })} />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label>Phone</label>
                  <input className="form-control" value={contactForm.phone}
                    onChange={e => setContactForm({ ...contactForm, phone: e.target.value })} />
                </div>
              </div>
              <div className="form-row" style={{ marginBottom: 12 }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label>Website</label>
                  <input className="form-control" placeholder="https://yoursite.com" value={contactForm.contactWebsite}
                    onChange={e => setContactForm({ ...contactForm, contactWebsite: e.target.value })} />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label>LinkedIn Profile</label>
                  <input className="form-control" placeholder="linkedin.com/in/yourname" value={contactForm.contactLinkedin}
                    onChange={e => setContactForm({ ...contactForm, contactLinkedin: e.target.value })} />
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button className="btn btn-primary btn-sm" disabled={saving}
                  onClick={() => saveSection(contactForm)}>
                  {saving ? 'Saving...' : 'Save'}
                </button>
                <button className="btn btn-ghost btn-sm" onClick={() => setEditSection(null)}>Cancel</button>
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { icon: <Mail size={16} />, label: 'Email', value: profileData.contactEmail || profileData.email },
                { icon: <Phone size={16} />, label: 'Phone', value: profileData.phone },
                { icon: <Globe size={16} />, label: 'Website', value: profileData.contactWebsite, link: true },
                { icon: <Link2 size={16} />, label: 'LinkedIn', value: profileData.contactLinkedin, link: true },
              ].map(item => item.value ? (
                <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ color: 'var(--li-text-muted)', flexShrink: 0 }}>{item.icon}</div>
                  <div>
                    <div style={{ fontSize: 12, color: 'var(--li-text-muted)' }}>{item.label}</div>
                    {item.link ? (
                      <a href={item.value.startsWith('http') ? item.value : `https://${item.value}`}
                        target="_blank" rel="noopener noreferrer" style={{ fontSize: 14, fontWeight: 500 }}>
                        {item.value}
                      </a>
                    ) : (
                      <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--li-text-primary)' }}>{item.value}</div>
                    )}
                  </div>
                </div>
              ) : null)}
              {!profileData.phone && !profileData.contactWebsite && !profileData.contactLinkedin && (
                <p style={{ fontSize: 14, color: 'var(--li-text-muted)' }}>
                  Add contact info to make it easy for people to reach you.
                </p>
              )}
            </div>
          )}
        </div>

        {/* ===== COMPANY CARD (employer) ===== */}
        {!isSeeker && profileData.companyName && (
          <div style={{ background: 'white', border: '1px solid var(--li-border)', borderRadius: 12, padding: '20px 24px', marginBottom: 12 }}>
            <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 12 }}>Company</h2>
            <div style={{ display: 'flex', gap: 12 }}>
              <div style={{ width: 56, height: 56, background: 'var(--li-blue-light)', borderRadius: 8,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, fontWeight: 700,
                color: 'var(--li-blue)', flexShrink: 0 }}>
                {profileData.companyName[0].toUpperCase()}
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4 }}>{profileData.companyName}</div>
                {profileData.companyDescription && (
                  <p style={{ fontSize: 14, color: 'var(--li-text-secondary)', marginBottom: 8 }}>
                    {profileData.companyDescription}
                  </p>
                )}
                {profileData.companyWebsite && (
                  <a href={profileData.companyWebsite} target="_blank" rel="noopener noreferrer"
                    style={{ fontSize: 13, display: 'flex', alignItems: 'center', gap: 4 }}>
                    <Globe size={13} /> {profileData.companyWebsite}
                  </a>
                )}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
