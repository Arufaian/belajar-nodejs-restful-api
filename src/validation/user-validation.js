import Joi from "joi";

const registerUserValidation = Joi.object({
  username: Joi.string().max(64).required(),
  password: Joi.string().max(64).required(),
  name: Joi.string().max(100).required(),
});

const loginuserValidation = Joi.object({
  username: Joi.string().max(64).required(),
  password: Joi.string().max(64).required(),
});

const getUserValidation = Joi.string().max(64).required();

const updateUserValidation = Joi.object({
  username: Joi.string().max(64).required(),
  password: Joi.string().max(64).optional(),
  name: Joi.string().max(100).optional(),
});

export {
  registerUserValidation,
  loginuserValidation,
  getUserValidation,
  updateUserValidation,
};
