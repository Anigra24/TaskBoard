
const express = require('express');

const authMiddleware = require('../middleware/authMiddleware');

const {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject
} = require('../controllers/projectController');

const {
  createProjectValidator,
  updateProjectValidator,
  projectQueryValidator,
  validateRequest
} = require('../validators/projectValidator');

const router = express.Router();

router.use(authMiddleware);

router.post(
  '/',
  createProjectValidator,
  validateRequest,
  createProject
);

router.get(
  '/',
  projectQueryValidator,
  validateRequest,
  getProjects
);

router.get('/:id', getProjectById);

router.put(
  '/:id',
  updateProjectValidator,
  validateRequest,
  updateProject
);

router.delete('/:id', deleteProject);

module.exports = router;
