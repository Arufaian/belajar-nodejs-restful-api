import Joi from "joi";

const createAddressValidation = Joi.object({
  street: Joi.string().max(255).optional(),
  city: Joi.string().max(126).optional(),
  province: Joi.string().max(126).optional(),
  country: Joi.string().max(64),
  postalCode: Joi.string().max(16),
});

const getAddressValidation = Joi.number().min(1).positive().required();

const updateAddressValidation = Joi.object({
  id: Joi.number().min(1).positive().required(),
  street: Joi.string().max(255).optional(),
  city: Joi.string().max(126).optional(),
  province: Joi.string().max(126).optional(),
  country: Joi.string().max(64),
  postalCode: Joi.string().max(16),
});

export {
  createAddressValidation,
  getAddressValidation,
  updateAddressValidation,
};
