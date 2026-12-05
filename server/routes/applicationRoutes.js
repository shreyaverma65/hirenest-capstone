const express = require('express')
const { protect, requireRole } = require('../middleware/auth')
const {
  applyToJob, getMyApplications, getJobApplicants, updateStatus,
} = require('../controllers/applicationController')

const router = express.Router()

router.get('/mine', protect, requireRole('candidate'), getMyApplications)
router.get('/job/:jobId', protect, requireRole('employer'), getJobApplicants)
router.post('/:jobId', protect, requireRole('candidate'), applyToJob)
router.put('/:id/status', protect, requireRole('employer'), updateStatus)

module.exports = router