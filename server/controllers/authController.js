const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const User = require('../models/User')

const makeToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' })

const sendAuth = (res, user, status = 200) =>
  res.status(status).json({
    token: makeToken(user),
    user: { _id: user._id, name: user.name, email: user.email, role: user.role },
  })

exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Please fill all fields' })
    }
    if (role === 'admin') {
      return res.status(400).json({ message: 'Cannot register as admin' })
    }

    const exists = await User.findOne({ email })
    if (exists) {
      return res.status(400).json({ message: 'Email already registered' })
    }

    const hashed = await bcrypt.hash(password, 10)
    const user = await User.create({ name, email, password: hashed, role })
    return sendAuth(res, user, 201)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ message: 'Please enter email and password' })
    }

    const user = await User.findOne({ email })
    if (!user || user.isActive === false) {
      return res.status(400).json({ message: 'Invalid credentials' })
    }

    const ok = await bcrypt.compare(password, user.password)
    if (!ok) {
      return res.status(400).json({ message: 'Invalid credentials' })
    }

    return sendAuth(res, user)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

  // PUT /api/auth/profile
exports.updateProfile = async (req, res) => {
  try {
    const { name, currentPassword, newPassword } = req.body
    const user = await User.findById(req.user._id)
    if (name) user.name = name
    if (newPassword) {
      if (newPassword.length < 6) {
        return res.status(400).json({ message: 'New password must be at least 6 characters' })
      }
      const ok = await bcrypt.compare(currentPassword || '', user.password)
      if (!ok) return res.status(400).json({ message: 'Current password is incorrect' })
      user.password = await bcrypt.hash(newPassword, 10)
    }
    await user.save()
    res.json({ _id: user._id, name: user.name, email: user.email, role: user.role })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}
