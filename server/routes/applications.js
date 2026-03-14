const express = require('express');
const { readDB, writeDB, generateId } = require('../config/db');
const { auth, seekerOnly, employerOnly } = require('../middleware/auth');

const router = express.Router();

// POST /api/applications — apply for a job (seeker only)
router.post('/', auth, seekerOnly, async (req, res) => {
  try {
    const { jobId, coverLetter } = req.body;
    const db = readDB();

    const job = db.jobs.find(j => j._id === jobId);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }
    if (job.status !== 'open') {
      return res.status(400).json({ message: 'This job is no longer accepting applications' });
    }

    // Check for duplicate
    const existing = db.applications.find(a => a.job === jobId && a.applicant === req.user._id);
    if (existing) {
      return res.status(400).json({ message: 'You have already applied for this job' });
    }

    const application = {
      _id: generateId(),
      job: jobId,
      applicant: req.user._id,
      employer: job.employer,
      coverLetter: coverLetter || '',
      status: 'pending',
      createdAt: new Date().toISOString()
    };

    db.applications.push(application);
    writeDB(db);

    // Return populated
    const populatedApp = { ...application };
    const jobData = db.jobs.find(j => j._id === application.job);
    populatedApp.job = jobData ? { _id: jobData._id, title: jobData.title, location: jobData.location, jobType: jobData.jobType } : null;
    const applicantData = db.users.find(u => u._id === application.applicant);
    if (applicantData) {
      const { password, ...a } = applicantData;
      populatedApp.applicant = { name: a.name, email: a.email };
    }

    res.status(201).json(populatedApp);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/applications/my — seeker's applications
router.get('/my', auth, seekerOnly, async (req, res) => {
  try {
    const db = readDB();
    let apps = db.applications
      .filter(a => a.applicant === req.user._id)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    // Populate
    apps = apps.map(app => {
      const populated = { ...app };
      const job = db.jobs.find(j => j._id === app.job);
      populated.job = job ? {
        _id: job._id, title: job.title, location: job.location,
        jobType: job.jobType, salaryMin: job.salaryMin, salaryMax: job.salaryMax, status: job.status
      } : null;
      const employer = db.users.find(u => u._id === app.employer);
      populated.employer = employer ? { companyName: employer.companyName } : null;
      return populated;
    });

    res.json(apps);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/applications/job/:jobId — employer views applications for a job
router.get('/job/:jobId', auth, employerOnly, async (req, res) => {
  try {
    const db = readDB();
    const job = db.jobs.find(j => j._id === req.params.jobId);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }
    if (job.employer !== req.user._id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    let apps = db.applications
      .filter(a => a.job === req.params.jobId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    // Populate applicant
    apps = apps.map(app => {
      const populated = { ...app };
      const applicant = db.users.find(u => u._id === app.applicant);
      if (applicant) {
        const { password, ...a } = applicant;
        populated.applicant = {
          _id: a._id, name: a.name, email: a.email, phone: a.phone,
          location: a.location, skills: a.skills, experience: a.experience, resume: a.resume
        };
      }
      return populated;
    });

    res.json(apps);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT /api/applications/:id/status — employer updates application status
router.put('/:id/status', auth, employerOnly, async (req, res) => {
  try {
    const db = readDB();
    const index = db.applications.findIndex(a => a._id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ message: 'Application not found' });
    }
    if (db.applications[index].employer !== req.user._id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    db.applications[index].status = req.body.status;
    writeDB(db);

    // Return populated
    const app = { ...db.applications[index] };
    const applicant = db.users.find(u => u._id === app.applicant);
    if (applicant) {
      const { password, ...a } = applicant;
      app.applicant = {
        _id: a._id, name: a.name, email: a.email, phone: a.phone,
        location: a.location, skills: a.skills, experience: a.experience, resume: a.resume
      };
    }
    const job = db.jobs.find(j => j._id === app.job);
    app.job = job ? { _id: job._id, title: job.title } : null;

    res.json(app);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
