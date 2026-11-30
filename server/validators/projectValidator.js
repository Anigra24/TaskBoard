
const { body, query, validationResult } = require('express-validator');

const createProjectValidator = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Project title is required.')
    .bail()
    .isLength({ min: 3, max: 100 })
    .withMessage('Project title must contain between 3 and 100 characters.'),

  body('description')
    .optional()
    .isString()
    .withMessage('Description must be a string.')
    .bail()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Description cannot exceed 500 characters.'),

  body('status')
    .optional()
    .isIn(['active', 'archived'])
    .withMessage('Status must be either active or archived.')
];

const updateProjectValidator = [
  body()
    .custom((value) => {
      const allowedFields = ['title', 'description', 'status'];
      const hasAllowedField = allowedFields.some((field) =>
        Object.prototype.hasOwnProperty.call(value, field)
      );

      if (!hasAllowedField) {
        throw new Error('Provide at least one project field to update.');
      }

      return true;
    }),

  body('title')
    .optional()
    .trim()
    .isLength({ min: 3, max: 100 })
    .withMessage('Project title must contain between 3 and 100 characters.'),

  body('description')
    .optional()
    .isString()
    .withMessage('Description must be a string.')
    .bail()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Description cannot exceed 500 characters.'),

  body('status')
    .optional()
    .isIn(['active', 'archived'])
    .withMessage('Status must be either active or archived.')
];

const projectQueryValidator = [
  query('status')
    .optional()
    .isIn(['active', 'archived'])
    .withMessage('Status must be either active or archived.'),

  query('search')
    .optional()
    .isString()
    .withMessage('Search must be a string.')
    .bail()
    .trim()
    .isLength({ max: 100 })
    .withMessage('Search cannot exceed 100 characters.')
];

const validateRequest = (req, res, next) => {
  const result = validationResult(req);

  if (!result.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Request validation failed.',
      errors: result.array().map((error) => ({
        field: error.path,
        message: error.msg
      }))
    });
  }

  next();
};

module.exports = {
  createProjectValidator,
  updateProjectValidator,
  projectQueryValidator,
  validateRequest
};
