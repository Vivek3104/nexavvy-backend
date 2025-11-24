import Joi from 'joi';

export const comingSoonSchema = Joi.object({
  name: Joi.string().min(2).required(),
  email: Joi.string().email().required(),
  mobile: Joi.string().allow("", null),
  notify: Joi.boolean().default(true)
});
