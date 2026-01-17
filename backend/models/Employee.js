const mongoose = require('mongoose');
//const Schema = mongoose.Schema;

const EmployeeSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: Number, default:false,required: true },
    city: { type: String, required: true },
    age: { type: Number, required: true },
    department: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Employee', EmployeeSchema);