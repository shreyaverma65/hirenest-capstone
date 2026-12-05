const User = require('../models/User')

// GET /api/admin/users
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 })
    res.json(users)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// PUT /api/admin/users/:id/toggle  (activate / deactivate)
exports.toggleUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
    if (!user) return res.status(404).json({ message: 'User not found' })
    if (user._id.toString() === req.user._id.toString()) {
      return res.status(400).json({ message: 'You cannot deactivate yourself' })
    }
    user.isActive = !user.isActive
    await user.save()
    res.json({ _id: user._id, isActive: user.isActive })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}