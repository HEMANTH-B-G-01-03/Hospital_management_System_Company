// const express = require('express')
// const {
//   getDoctors,
//   getDoctorById,
//   createDoctor,
//   updateDoctor,
//   deleteDoctor
// } = require('../controllers/doctorController')
// const { protect, authorize } = require('../middleware/auth')

// const router = express.Router()

// router.get('/', getDoctors)
// router.get('/:id', getDoctorById)
// router.post('/', protect, authorize('admin'), createDoctor)
// router.put('/:id', protect, authorize('admin', 'doctor'), updateDoctor)
// router.delete('/:id', protect, authorize('admin'), deleteDoctor)

// module.exports = router





const express = require('express')
const {
  getDoctors,
  getDoctorById,
  createDoctor,
  updateDoctor,
  deleteDoctor
} = require('../controllers/doctorController')
const { protect, authorize } = require('../middleware/auth')

const router = express.Router()

router.get('/', getDoctors)
router.get('/:id', getDoctorById)
router.post('/', protect, authorize('admin'), createDoctor)
router.put('/:id', protect, authorize('admin', 'doctor'), updateDoctor)
router.delete('/:id', protect, authorize('admin'), deleteDoctor)

module.exports = router
