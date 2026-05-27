const Joi = require('joi');

const productSchema = Joi.object({
  name: Joi.string().trim().min(1).max(200).required().messages({
    'string.empty': 'Product name is required',
    'string.min': 'Product name cannot be empty',
    'string.max': 'Product name must be at most 200 characters',
    'any.required': 'Product name is required',
  }),
  price: Joi.number().min(0).required().messages({
    'number.base': 'Price must be a number',
    'number.min': 'Price cannot be negative',
    'any.required': 'Price is required',
  }),
  img: Joi.string().trim().uri().required().messages({
    'string.empty': 'Image URL is required',
    'string.uri': 'Image must be a valid URL',
    'any.required': 'Image URL is required',
  }),
  desc: Joi.string().trim().allow('').max(2000).messages({
    'string.max': 'Description must be at most 2000 characters',
  }),
});

module.exports = { productSchema };
