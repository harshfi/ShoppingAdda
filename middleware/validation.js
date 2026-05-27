const validateProduct = (req, res, next) => {
  const { productSchema } = require('../schemas/productSchema');
  const { error } = productSchema.validate(req.body, { abortEarly: false });
  if (error) {
    const messages = error.details.map((d) => d.message).join(', ');
    return res.status(400).render('partials/error.ejs', { error: messages });
  }
  next();
};

const validateReview = (req, res, next) => {
  const { reviewSchema } = require('../schemas/reviewSchema');
  const { error } = reviewSchema.validate(req.body, { abortEarly: false });
  if (error) {
    const messages = error.details.map((d) => d.message).join(', ');
    return res.status(400).render('partials/error.ejs', { error: messages });
  }
  next();
};

module.exports = { validateProduct, validateReview };
