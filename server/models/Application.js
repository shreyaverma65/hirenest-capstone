const mongoose = require('mongoose')

const applicationSchema = new mongoose.Schema({
  jobId:       { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
  candidateId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  coverLetter: { type: String, default: '' },
  resumeLink:  { type: String, default: '' },
  status:      { type: String, enum: ['applied', 'shortlisted', 'interview', 'rejected'], default: 'applied' },
}, { timestamps: true })

// one candidate can apply to a job only once
applicationSchema.index({ jobId: 1, candidateId: 1 }, { unique: true })

module.exports = mongoose.model('Application', applicationSchema)