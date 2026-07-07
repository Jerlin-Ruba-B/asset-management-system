const express = require('express')
const router = express.Router()

const getOverallDetails = require('../controllers/dashboardController')

router.get('/',getOverallDetails)


module.exports = router