const express = require('express');
const { readDB, writeDB, generateId } = require('../config/db');
const { auth, employerOnly } = require('../middleware/auth');

const router = express.Router();

// Helper: populate employer data into a job
function populateJob(job, users) {
  const employer = users.find(u => u._id === job.employer);
  if (employer) {
    const { password, ...e } = employer;
    job.employer = {
      _id: e._id,
      name: e.name,
      companyName: e.companyName,
      companyDescription: e.companyDescription,
      companyWebsite: e.companyWebsite,
      location: e.location,
      email: e.email
    };
  }
  return job;
}

// GET /api/jobs — public, with search & filters
router.get('/', async (req, res) => {
  try {
    const { search, jobType, location, salaryMin, salaryMax } = req.query;
    const db = readDB();

    let jobs = db.jobs.filter(j => j.status === 'open');

    if (search) {
      const q = search.toLowerCase();
      jobs = jobs.filter(j =>
        j.title.toLowerCase().includes(q) ||
        j.description.toLowerCase().includes(q) ||
        j.location.toLowerCase().includes(q)
      );
    }
    if (jobType) {
      jobs = jobs.filter(j => j.jobType === jobType);
    }
    if (location) {
      const loc = location.toLowerCase();
      jobs = jobs.filter(j => j.location.toLowerCase().includes(loc));
    }
    if (salaryMin) {
      jobs = jobs.filter(j => j.salaryMax >= Number(salaryMin));
    }
    if (salaryMax) {
      jobs = jobs.filter(j => j.salaryMin <= Number(salaryMax));
    }

    // Sort by newest first
    jobs.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    // Populate employer
    jobs = jobs.map(j => populateJob({ ...j }, db.users));

    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/jobs/employer/me — employer's own jobs
router.get('/employer/me', auth, employerOnly, async (req, res) => {
  try {
    const db = readDB();
    let jobs = db.jobs
      .filter(j => j.employer === req.user._id)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/jobs/:id
router.get('/:id', async (req, res) => {
  try {
    const db = readDB();
    const job = db.jobs.find(j => j._id === req.params.id);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    const populated = populateJob({ ...job }, db.users);
    res.json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/jobs — create job (employer only)
router.post('/', auth, employerOnly, async (req, res) => {
  try {
    const db = readDB();
    const job = {
      _id: generateId(),
      employer: req.user._id,
      title: req.body.title,
      description: req.body.description,
      qualifications: req.body.qualifications || '',
      responsibilities: req.body.responsibilities || '',
      location: req.body.location,
      jobType: req.body.jobType,
      salaryMin: req.body.salaryMin || 0,
      salaryMax: req.body.salaryMax || 0,
      status: 'open',
      createdAt: new Date().toISOString()
    };

    db.jobs.push(job);
    writeDB(db);
    res.status(201).json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT /api/jobs/:id — edit job (employer only, own jobs)
router.put('/:id', auth, employerOnly, async (req, res) => {
  try {
    const db = readDB();
    const index = db.jobs.findIndex(j => j._id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ message: 'Job not found' });
    }
    if (db.jobs[index].employer !== req.user._id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const allowedFields = ['title', 'description', 'qualifications', 'responsibilities',
      'location', 'jobType', 'salaryMin', 'salaryMax', 'status'];
    allowedFields.forEach(field => {
      if (req.body[field] !== undefined) {
        db.jobs[index][field] = req.body[field];
      }
    });

    writeDB(db);
    res.json(db.jobs[index]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE /api/jobs/:id — delete job (employer only, own jobs)
router.delete('/:id', auth, employerOnly, async (req, res) => {
  try {
    const db = readDB();
    const index = db.jobs.findIndex(j => j._id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ message: 'Job not found' });
    }
    if (db.jobs[index].employer !== req.user._id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    db.jobs.splice(index, 1);
    writeDB(db);
    res.json({ message: 'Job deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
