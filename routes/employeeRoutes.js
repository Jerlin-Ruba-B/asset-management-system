const express = require('express')
const router = express.Router()
const {createEmployee,listEmployees,updateEmployee} = require('../controllers/employeeController')

router.post('/create', createEmployee)
router.post('/list', listEmployees)
router.put('/update', updateEmployee)    


module.exports = router