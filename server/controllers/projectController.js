
const Project = require('../models/Project');
const Task = require('../models/Task');

const escapeRegex = (value) => {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
};

const checkProjectOwnership = async (projectId, userId) => {
  const project = await Project.findById(projectId);

  if (!project) {
    return { project: null, error: 'not-found' };
  }

  if (project.owner.toString() !== userId.toString()) {
    return { project: null, error: 'forbidden' };
  }

  return { project, error: null };
};

const createProject = async (req, res, next) => {
  try {
    const { title, description, status } = req.body;

    const project = await Project.create({
      title,
      description,
      status,
      owner: req.user._id
    });

    return res.status(201).json({
      success: true,
      message: 'Project created successfully.',
      project
    });
  } catch (error) {
    next(error);
  }
};

const getProjects = async (req, res, next) => {
  try {
    const { status, search } = req.query;

    const filter = {
      owner: req.user._id
    };

    if (status) {
      filter.status = status;
    }

    if (search) {
      const searchRegex = new RegExp(escapeRegex(search), 'i');

      filter.$or = [
        { title: searchRegex },
        { description: searchRegex }
      ];
    }

    const projects = await Project.find(filter).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: 'Projects retrieved successfully.',
      count: projects.length,
      projects
    });
  } catch (error) {
    next(error);
  }
};

const getProjectById = async (req, res, next) => {
  try {
    const result = await checkProjectOwnership(
      req.params.id,
      req.user._id
    );

    if (result.error === 'not-found') {
      return res.status(404).json({
        success: false,
        message: 'Project not found.',
        errors: []
      });
    }

    if (result.error === 'forbidden') {
      return res.status(403).json({
        success: false,
        message: 'You do not have permission to access this project.',
        errors: []
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Project retrieved successfully.',
      project: result.project
    });
  } catch (error) {
    next(error);
  }
};

const updateProject = async (req, res, next) => {
  try {
    const result = await checkProjectOwnership(
      req.params.id,
      req.user._id
    );

    if (result.error === 'not-found') {
      return res.status(404).json({
        success: false,
        message: 'Project not found.',
        errors: []
      });
    }

    if (result.error === 'forbidden') {
      return res.status(403).json({
        success: false,
        message: 'You do not have permission to update this project.',
        errors: []
      });
    }

    const project = result.project;
    const allowedFields = ['title', 'description', 'status'];

    allowedFields.forEach((field) => {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        project[field] = req.body[field];
      }
    });

    await project.save();

    return res.status(200).json({
      success: true,
      message: 'Project updated successfully.',
      project
    });
  } catch (error) {
    next(error);
  }
};

const deleteProject = async (req, res, next) => {
  try {
    const result = await checkProjectOwnership(
      req.params.id,
      req.user._id
    );

    if (result.error === 'not-found') {
      return res.status(404).json({
        success: false,
        message: 'Project not found.',
        errors: []
      });
    }

    if (result.error === 'forbidden') {
      return res.status(403).json({
        success: false,
        message: 'You do not have permission to delete this project.',
        errors: []
      });
    }

    await Task.deleteMany({ project: result.project._id });
    await result.project.deleteOne();

    return res.status(200).json({
      success: true,
      message: 'Project and its associated tasks deleted successfully.'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject
};
