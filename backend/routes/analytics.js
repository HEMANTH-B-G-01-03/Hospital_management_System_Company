
// const express = require('express')
// const { getAnalytics } = require('../controllers/analyticsController')

// const router = express.Router()

// // GET /api/analytics
// // Temporary: authentication bypassed during development
// router.get('/', getAnalytics)

// module.exports = router




const express = require('express')
const { getAnalytics } = require('../controllers/analyticsController')

const router = express.Router()

// GET /api/analytics
// Temporary: authentication bypassed during development
router.get('/', getAnalytics)

module.exports = router
