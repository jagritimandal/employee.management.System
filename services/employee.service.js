const Employee = require('../models/employee.model');

const employeeService = {
    createEmployee: async (data) => {
        const employee = new Employee(data);
        return await employee.save();
    },
    getAllEmployees: async () => {
        return await Employee.find();
    },
    getEmployeeById: async (id) => {
        return await Employee.findById(id);
    },
    updateEmployee: async (id, data) => {
        return await Employee.findByIdAndUpdate(id, data, { new: true });
    },
    deleteEmployee: async (id) => {
        return await Employee.findByIdAndDelete(id);
    }
}

module.exports = employeeService;
