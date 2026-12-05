require('dotenv').config()
const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
const User = require('./models/User')
const Job = require('./models/Job')

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI)
  const emails = ['admin@hirenest.com', 'employer@hirenest.com', 'candidate@hirenest.com']
  await User.deleteMany({ email: { $in: emails } })

  const admin = await User.create({ name: 'Admin', email: emails[0], password: await bcrypt.hash('admin123', 10), role: 'admin' })
  const employer = await User.create({ name: 'Demo Employer', email: emails[1], password: await bcrypt.hash('employer123', 10), role: 'employer' })
  await User.create({ name: 'Demo Candidate', email: emails[2], password: await bcrypt.hash('candidate123', 10), role: 'candidate' })

  await Job.deleteMany({ postedBy: employer._id })
  await Job.create([
    { title: 'Frontend Developer Intern', company: 'TechNova', type: 'internship', location: 'Delhi', remote: true, salary: '₹15,000/month', skills: ['React', 'Tailwind'], description: 'Build responsive pages with React.', postedBy: employer._id },
    { title: 'Backend Developer', company: 'CodeCraft', type: 'job', location: 'Bangalore', remote: false, salary: '₹8 LPA', skills: ['Node', 'MongoDB'], description: 'Build REST APIs with Node and Express.', postedBy: employer._id },
    { title: 'UI/UX Design Intern', company: 'PixelWorks', type: 'internship', location: 'Mumbai', remote: true, salary: '₹10,000/month', skills: ['Figma'], description: 'Design clean interfaces for web apps.', postedBy: employer._id },
  ])

  console.log('Seeded: admin@hirenest.com / admin123, employer@hirenest.com / employer123, candidate@hirenest.com / candidate123')
  process.exit(0)
}
run().catch((e) => { console.log(e.message); process.exit(1) })