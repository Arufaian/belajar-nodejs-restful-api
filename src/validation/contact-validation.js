import Joi from "joi";

const createContactValidation = Joi.object({
  firstName: Joi.string().max(64).required(),
  lastName: Joi.string().max(64).optional(),
  phone: Joi.string().max(24).required(),
  email: Joi.string().email().max(124).required(),
});

const getContactValidation = Joi.number().required().greater(0);

const updateContactValidation = Joi.object({
  id: Joi.number().positive().required(),
  firstName: Joi.string().max(64).required(),
  lastName: Joi.string().max(64).optional(),
  phone: Joi.string().max(24).required(),
  email: Joi.string().email().max(124).required(),
});

const searchContactValidation = Joi.object({
  name: Joi.string().optional(),
  email: Joi.string().optional().email(),
  phone: Joi.string().optional(),
  page: Joi.number().min(1).positive().default(1),
  size: Joi.number().min(1).positive().default(10).max(100),
});

export {
  createContactValidation,
  getContactValidation,
  updateContactValidation,
  searchContactValidation,
};
