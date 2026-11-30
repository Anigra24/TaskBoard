
const {
  body,
  param,
  query,
  validationResult
} = require('express-validator');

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

const createTaskValidator = [
  param('projectId')
    .isMongoId()
    .withMessage('A valid project ID is required.'),

  body('title')
    .trim()
    .notEmpty()
    .withMessage('Task title is required.')
    .bail()
    .isLength({ min: 3, max: 150 })
    .withMessage('Task title must contain between 3 and 150 characters.'),

  body('description')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Task description cannot exceed 1000 characters.'),

  body('status')
    .optional()
    .isIn(['todo', 'in-progress', 'done'])
    .withMessage('Status must be todo, in-progress or done.'),

  body('priority')
    .optional()
    .isIn(['low', 'medium', 'high'])
    .withMessage('Priority must be low, medium or high.'),

  body('dueDate')
    .optional({ nullable: true })
    .isISO8601({ strict: true })
    .withMessage('Please provide a valid due date.')
];

const getProjectTasksValidator = [
  param('projectId')
    .isMongoId()
    .withMessage('A valid project ID is required.'),

  query('status')
    .optional()
    .isIn(['todo', 'in-progress', 'done'])
    .withMessage('Invalid task status filter.'),

  query('priority')
    .optional()
    .isIn(['low', 'medium', 'high'])
    .withMessage('Invalid task priority filter.'),

  query('search')
    .optional()
    .trim()
    .isLength({ max: 150 })
    .withMessage('Search cannot exceed 150 characters.'),

  query('sortBy')
    .optional()
    .isIn(['dueDate', 'priority', 'createdAt'])
    .withMessage('Sort by dueDate, priority or createdAt.'),

  query('sortOrder')
    .optional()
    .isIn(['asc', 'desc'])
    .withMessage('Sort order must be asc or desc.'),

  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer.'),

  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit must be between 1 and 100.')
];

const taskIdValidator = [
  param('id')
    .isMongoId()
    .withMessage('A valid task ID is required.')
];

const updateTaskValidator = [
  ...taskIdValidator,

  body().custom((value) => {
    const allowedFields = [
      'title',
      'description',
      'status',
      'priority',
      'dueDate'
    ];

    if (!value || typeof value !== 'object' || Array.isArray(value)) {
      throw new Error('A valid request body is required.');
    }

    const fields = Object.keys(value);

    if (fields.length === 0) {
      throw new Error('At least one field must be provided for updating.');
    }

    if (fields.some((field) => !allowedFields.includes(field))) {
      throw new Error('Request contains unsupported fields.');
    }

    return true;
  }),

  body('title')
    .optional()
    .trim()
    .isLength({ min: 3, max: 150 })
    .withMessage('Task title must contain between 3 and 150 characters.'),

  body('description')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Task description cannot exceed 1000 characters.'),

  body('status')
    .optional()
    .isIn(['todo', 'in-progress', 'done'])
    .withMessage('Status must be todo, in-progress or done.'),

  body('priority')
    .optional()
    .isIn(['low', 'medium', 'high'])
    .withMessage('Priority must be low, medium or high.'),

  body('dueDate')
    .optional({ nullable: true })
    .isISO8601({ strict: true })
    .withMessage('Please provide a valid due date.')
];

const updateTaskStatusValidator = [
  ...taskIdValidator,

  body('status')
    .notEmpty()
    .withMessage('Task status is required.')
    .bail()
    .isIn(['todo', 'in-progress', 'done'])
    .withMessage('Status must be todo, in-progress or done.')
];

module.exports = {
  createTaskValidator,
  getProjectTasksValidator,
  taskIdValidator,
  updateTaskValidator,
  updateTaskStatusValidator,
  validateRequest
};
