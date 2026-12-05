const express = require('express')
const { protect, requireRole } = require('../middleware/auth')
const { getJobs, getMyJobs, getJob, createJob, updateJob, deleteJob } = require('../controllers/jobController')

const router = express.Router()

router.get('/', getJobs)
router.get('/mine', protect, requireRole('employer'), getMyJobs)
router.get('/:id', getJob)
router.post('/', protect, requireRole('employer'), createJob)
router.put('/:id', protect, requireRole('employer'), updateJob)
router.delete('/:id', protect, requireRole('employer'), deleteJob)

module.exports = router