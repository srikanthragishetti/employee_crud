const express = require('express');
const router = express.Router();
const {createEmployee,getAllEmployees,singleEmployee,updateEmployee,deleteEmployee } = require('../controllers/employeeController');
const Employee = require('../models/Employee');

router.post('/employees', createEmployee);
router.get('/all-employees', getAllEmployees);
router.get('/employee/:id', singleEmployee);
router.put('/updateemployee/:id', updateEmployee);
router.delete('/deleteemployee/:id', deleteEmployee);
module.exports = router;