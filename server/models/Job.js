const mongoose = require('mongoose')

const jobSchema = new mongoose.Schema({
  title:       { type: String, required: true, trim: true },
  description: { type: String, required: true },
  company:     { type: String, required: true, trim: true },
  type:        { type: String, enum: ['job', 'internship'], required: true },
  location:    { type: String, required: true, trim: true },
  remote:      { type: Boolean, default: false },
  salary:      { type: String },
  skills:      [String],
  deadline:    { type: Date },
  postedBy:    { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  status:      { type: String, enum: ['open', 'closed'], default: 'open' },
}, { timestamps: true })

module.exports = mongoose.model('Job', jobSchema)