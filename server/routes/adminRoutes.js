const express = require('express')
const { protect, requireRole } = require('../middleware/auth')
const { getUsers, toggleUser } = require('../controllers/adminController')

const router = express.Router()
router.use(protect, requireRole('admin'))

router.get('/users', getUsers)
router.put('/users/:id/toggle', toggleUser)

module.exports = router