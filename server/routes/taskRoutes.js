
const express = require('express');

const authMiddleware = require('../middleware/authMiddleware');

const {
  createTask,
  getProjectTasks,
  getTaskById,
  updateTask,
  updateTaskStatus,
  deleteTask
} = require('../controllers/taskController');

const {
  createTaskValidator,
  getProjectTasksValidator,
  taskIdValidator,
  updateTaskValidator,
  updateTaskStatusValidator,
  validateRequest
} = require('../validators/taskValidator');

const router = express.Router();

router.use(authMiddleware);

router.post(
  '/projects/:projectId/tasks',
  createTaskValidator,
  validateRequest,
  createTask
);

router.get(
  '/projects/:projectId/tasks',
  getProjectTasksValidator,
  validateRequest,
  getProjectTasks
);

router.get(
  '/tasks/:id',
  taskIdValidator,
  validateRequest,
  getTaskById
);

router.put(
  '/tasks/:id',
  updateTaskValidator,
  validateRequest,
  updateTask
);

router.patch(
  '/tasks/:id/status',
  updateTaskStatusValidator,
  validateRequest,
  updateTaskStatus
);

router.delete(
  '/tasks/:id',
  taskIdValidator,
  validateRequest,
  deleteTask
);

module.exports = router;
