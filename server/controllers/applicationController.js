const Application = require('../models/Application')
const Job = require('../models/Job')

// POST /api/applications/:jobId  (candidate)
exports.applyToJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId)
    if (!job || job.status !== 'open') {
      return res.status(404).json({ message: 'Job not available' })
    }
    if (job.deadline && job.deadline < new Date()) {
      return res.status(400).json({ message: 'Application deadline has passed' })
    }
    const { coverLetter = '', resumeLink = '' } = req.body
    const application = await Application.create({
      jobId: job._id,
      candidateId: req.user._id,
      coverLetter,
      resumeLink,
    })
    res.status(201).json(application)
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: 'You have already applied to this job' })
    }
    res.status(500).json({ message: err.message })
  }
}

// GET /api/applications/mine  (candidate)
exports.getMyApplications = async (req, res) => {
  try {
    const apps = await Application.find({ candidateId: req.user._id })
      .populate('jobId', 'title company type location')
      .sort({ createdAt: -1 })
    res.json(apps)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// GET /api/applications/job/:jobId  (employer who owns the job)
exports.getJobApplicants = async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId)
    if (!job) return res.status(404).json({ message: 'Job not found' })
    if (job.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not your job' })
    }
    const apps = await Application.find({ jobId: job._id })
      .populate('candidateId', 'name email')
      .sort({ createdAt: -1 })
    res.json({ job, applications: apps })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// PUT /api/applications/:id/status  (employer who owns the job)
exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body
    if (!['applied', 'shortlisted', 'interview', 'rejected'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' })
    }
    const application = await Application.findById(req.params.id).populate('jobId')
    if (!application) return res.status(404).json({ message: 'Application not found' })
    if (application.jobId.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not your job' })
    }
    application.status = status
    await application.save()
    res.json({ _id: application._id, status: application.status })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}