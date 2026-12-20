// // const mongoose = require('mongoose')
// // const bcrypt = require('bcryptjs')

// // const userSchema = new mongoose.Schema(
// //   {
// //     name: { type: String, required: true, trim: true },
// //     email: { type: String, required: true, unique: true, lowercase: true, trim: true },
// //     password: { type: String, required: true, minlength: 6, select: false },
// //     role: { type: String, enum: ['admin', 'doctor', 'patient'], default: 'patient' },
// //     avatarColor: { type: String, default: '#22E5C8' },
// //     doctorProfile: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor' },
// //     patientProfile: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient' },
// //     notificationPrefs: {
// //       email: { type: Boolean, default: true },
// //       sms: { type: Boolean, default: false },
// //       push: { type: Boolean, default: true }
// //     }
// //   },
// //   { timestamps: true }
// // )

// // userSchema.pre('save', async function hashPassword(next) {
// //   if (!this.isModified('password')) return next()
// //   const salt = await bcrypt.genSalt(10)
// //   this.password = await bcrypt.hash(this.password, salt)
// //   next()
// // })

// // userSchema.methods.comparePassword = function comparePassword(candidate) {
// //   return bcrypt.compare(candidate, this.password)
// // }

// // module.exports = mongoose.model('User', userSchema)




// const mongoose = require('mongoose')
// const bcrypt = require('bcryptjs')

// const userSchema = new mongoose.Schema(
//   {
//     name: { type: String, required: true, trim: true },
//     email: {
//       type: String,
//       required: true,
//       unique: true,
//       lowercase: true,
//       trim: true
//     },
//     password: {
//       type: String,
//       required: true,
//       minlength: 6,
//       select: false
//     },
//     role: {
//       type: String,
//       enum: ['admin', 'doctor', 'patient'],
//       default: 'patient'
//     },
//     avatarColor: { type: String, default: '#22E5C8' },
//     doctorProfile: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor' },
//     patientProfile: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient' },
//     notificationPrefs: {
//       email: { type: Boolean, default: true },
//       sms: { type: Boolean, default: false },
//       push: { type: Boolean, default: true }
//     }
//   },
//   { timestamps: true }
// )

// // Hash password before saving
// userSchema.pre('save', async function () {
//   if (!this.isModified('password')) return

//   const salt = await bcrypt.genSalt(10)
//   this.password = await bcrypt.hash(this.password, salt)
// })

// // Compare entered password with stored hash
// userSchema.methods.comparePassword = async function (candidate) {
//   return bcrypt.compare(candidate, this.password)
// }

// module.exports = mongoose.model('User', userSchema)












// const mongoose = require('mongoose')
// const bcrypt = require('bcryptjs')

// const userSchema = new mongoose.Schema(
//   {
//     name: { type: String, required: true, trim: true },
//     email: { type: String, required: true, unique: true, lowercase: true, trim: true },
//     password: { type: String, required: true, minlength: 6, select: false },
//     role: { type: String, enum: ['admin', 'doctor', 'patient'], default: 'patient' },
//     avatarColor: { type: String, default: '#22E5C8' },
//     doctorProfile: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor' },
//     patientProfile: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient' },
//     notificationPrefs: {
//       email: { type: Boolean, default: true },
//       sms: { type: Boolean, default: false },
//       push: { type: Boolean, default: true }
//     }
//   },
//   { timestamps: true }
// )

// userSchema.pre('save', async function hashPassword(next) {
//   if (!this.isModified('password')) return next()
//   const salt = await bcrypt.genSalt(10)
//   this.password = await bcrypt.hash(this.password, salt)
//   next()
// })

// userSchema.methods.comparePassword = function comparePassword(candidate) {
//   return bcrypt.compare(candidate, this.password)
// }

// module.exports = mongoose.model('User', userSchema)




const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
      select: false
    },
    role: {
      type: String,
      enum: ['admin', 'doctor', 'patient'],
      default: 'patient'
    },
    avatarColor: { type: String, default: '#22E5C8' },
    doctorProfile: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor' },
    patientProfile: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient' },
    notificationPrefs: {
      email: { type: Boolean, default: true },
      sms: { type: Boolean, default: false },
      push: { type: Boolean, default: true }
    }
  },
  { timestamps: true }
)

// Hash password before saving
userSchema.pre('save', async function () {
  if (!this.isModified('password')) return

  const salt = await bcrypt.genSalt(10)
  this.password = await bcrypt.hash(this.password, salt)
})

// Compare entered password with stored hash
userSchema.methods.comparePassword = async function (candidate) {
  return bcrypt.compare(candidate, this.password)
}

module.exports = mongoose.model('User', userSchema)
