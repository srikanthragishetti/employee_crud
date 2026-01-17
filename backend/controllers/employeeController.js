const Employee = require('../models/Employee');

// Create a new employee
const createEmployee = async (req, res) => {
    try {
        const { name, email, phone, city, age, department } = req.body;
        const employee = new Employee({ name, email, phone, city, age, department });
        await employee.save();
        res.status(201).json(employee);
    } catch (error) {
        console.error(error);
        res.status(400).json({ message: error.message });
    }
}



// Get all employees
const getAllEmployees = async (req, res) => {
    try {
        const employees = await Employee.find();
        res.status(200).json(employees);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
}

// Get a single employee by ID
const singleEmployee = async (req, res) => {
    try {
        const employeeId = req.params.id;
        const employee = await Employee.findById(employeeId);
        
        if (!employee) {
            return res.status(404).json({ message: 'Employee not found' });
        }
        res.status(200).json(employee);
} catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
}

const updateEmployee = async (req, res) => {
    try {
        const employeeId = req.params.id;
        const updates = req.body;
        const options = { new: true };
        const employee = await Employee.findByIdAndUpdate(employeeId, updates, options);
        if (!employee) {
            return res.status(404).json({ message: 'Employee not found' });
        }
        res.status(200).json(employee);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
}

const deleteEmployee = async (req, res) => {
    try {
        const employeeId = req.params.id;
        const employee = await Employee.findByIdAndDelete(employeeId);
        if (!employee) {
            return res.status(404).json({ message: 'Employee not found' });
        }
        res.status(200).json({ message: 'Employee deleted successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
}

module.exports = { createEmployee, getAllEmployees, singleEmployee, updateEmployee, deleteEmployee };