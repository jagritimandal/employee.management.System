const employeeservice =require('../services/employee.service');
const validation =require('../validation/employee.validation');
const employeeController = {
    createEmployee: async (req, res) => {
        try {
            const { error } = validation.createEmployeeValidation(req.body);
            if (error) return res.status(400).send(error.details[0].message);

            const employee = await employeeservice.createEmployee(req.body);
            res.status(201).json(employee);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },
    getAllEmployees: async (req, res) => {
        try {
            const employees = await employeeservice.getAllEmployees();
            res.status(200).json(employees);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },
    getEmployeeById: async (req, res) => {
        try {
            const employee = await employeeservice.getEmployeeById(req.params.id);
            if (!employee) return res.status(404).json({ message: 'Employee not found' });
            res.status(200).json(employee);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },
    updateEmployee: async (req, res) => {
        try {
            const { error } = validation.updateEmployeeValidation(req.body);
            if (error) return res.status(400).send(error.details[0].message);

            const employee = await employeeservice.updateEmployee(req.params.id, req.body);
            if (!employee) return res.status(404).json({ message: 'Employee not found' });
            res.status(200).json(employee);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },
    deleteEmployee: async (req, res) => {
        try {
            const employee = await employeeservice.deleteEmployee(req.params.id);
            if (!employee) return res.status(404).json({ message: 'Employee not found' });
            res.status(204).send();
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
}
module.exports = employeeController;
