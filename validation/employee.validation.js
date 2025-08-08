const Joi = require('joi');

const createEmployeeValidation = (data) => {
  const schema = Joi.object({
    name: Joi.string().trim().required(),
    age: Joi.number().min(0).required(),
    position: Joi.string().trim().required(),
    salary: Joi.number().min(0).required(),
  });

  return schema.validate(data);
};

const updateEmployeeValidation = (data) => {
  const schema = Joi.object({
    name: Joi.string().trim().optional(),
    age: Joi.number().min(0).optional(),
    position: Joi.string().trim().optional(),
    salary: Joi.number().min(0).optional(),
  });

  return schema.validate(data);
};

module.exports = {
  createEmployeeValidation,
  updateEmployeeValidation,
};
