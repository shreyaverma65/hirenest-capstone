const Job = require('../models/Job')

// stops special characters in a search from breaking the regex
const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

// GET /api/jobs?q=&type=&location=&remote=&page=
exports.getJobs = async (req, res) => {
  try {
    const { q, type, location, remote, page = 1 } = req.query
    const filter = { status: 'open' }

    if (q) {
      const rx = new RegExp(escapeRegex(q), 'i')
      filter.$or = [{ title: rx }, { company: rx }]
    }
    if (type) filter.type = type
    if (location) filter.location = new RegExp(escapeRegex(location), 'i')
    if (remote === 'true') filter.remote = true

    const limit = 9
    const total = await Job.countDocuments(filter)
    const jobs = await Job.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
    res.json({ jobs, page: Number(page), pages: Math.ceil(total / limit), total })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// GET /api/jobs/mine  (employer's own jobs)
exports.getMyJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ postedBy: req.user._id }).sort({ createdAt: -1 })
    res.json(jobs)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// GET /api/jobs/:id
exports.getJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)
    if (!job) return res.status(404).json({ message: 'Job not found' })
    res.json(job)
  } catch (err) {
    res.status(404).json({ message: 'Job not found' })
  }
}

// POST /api/jobs  (employer only)
exports.createJob = async (req, res) => {
  try {
    const { title, description, company, type, location } = req.body
    if (!title || !description || !company || !type || !location) {
      return res.status(400).json({ message: 'Please fill all required fields' })
    }
    const job = await Job.create({ ...req.body, postedBy: req.user._id })
    res.status(201).json(job)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// PUT /api/jobs/:id  (owner only)
exports.updateJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)
    if (!job) return res.status(404).json({ message: 'Job not found' })
    if (job.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not your job' })
    }
    delete req.body.postedBy // nobody can reassign ownership
    Object.assign(job, req.body)
    await job.save()
    res.json(job)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// DELETE /api/jobs/:id  (owner only)
exports.deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)
    if (!job) return res.status(404).json({ message: 'Job not found' })
    if (job.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not your job' })
    }
    await job.deleteOne()
    res.json({ message: 'Job deleted' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}