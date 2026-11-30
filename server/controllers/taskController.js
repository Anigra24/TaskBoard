
const mongoose = require('mongoose');
const Project = require('../models/Project');
const Task = require('../models/Task');

const getProjectAccess = async (projectId, userId) => {
  const project = await Project.findById(projectId);

  if (!project) {
    return {
      error: {
        statusCode: 404,
        message: 'Project not found.'
      }
    };
  }

  if (project.owner.toString() !== userId.toString()) {
    return {
      error: {
        statusCode: 403,
        message: 'You do not have permission to access this project.'
      }
    };
  }

  return { project };
};

const getTaskAccess = async (taskId, userId) => {
  const task = await Task.findById(taskId);

  if (!task) {
    return {
      error: {
        statusCode: 404,
        message: 'Task not found.'
      }
    };
  }

  const project = await Project.findById(task.project);

  if (!project) {
    return {
      error: {
        statusCode: 404,
        message: 'The project associated with this task was not found.'
      }
    };
  }

  if (project.owner.toString() !== userId.toString()) {
    return {
      error: {
        statusCode: 403,
        message: 'You do not have permission to access this task.'
      }
    };
  }

  return { task, project };
};

const escapeRegex = (value) => {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
};

const createTask = async (req, res, next) => {
  try {
    const access = await getProjectAccess(req.params.projectId, req.user._id);

    if (access.error) {
      return res.status(access.error.statusCode).json({
        success: false,
        message: access.error.message,
        errors: []
      });
    }

    const { title, description, status, priority, dueDate } = req.body;

    if (dueDate) {
      const requestedDate = new Date(dueDate);
      const today = new Date();

      requestedDate.setHours(0, 0, 0, 0);
      today.setHours(0, 0, 0, 0);

      if (requestedDate < today) {
        return res.status(400).json({
          success: false,
          message: 'Due date cannot be in the past.',
          errors: [
            {
              field: 'dueDate',
              message: 'Due date cannot be in the past.'
            }
          ]
        });
      }
    }

    const task = await Task.create({
      title,
      description,
      status,
      priority,
      dueDate: dueDate || null,
      project: access.project._id,
      createdBy: req.user._id
    });

    return res.status(201).json({
      success: true,
      message: 'Task created successfully.',
      task
    });
  } catch (error) {
    next(error);
  }
};

const getProjectTasks = async (req, res, next) => {
  try {
    const access = await getProjectAccess(req.params.projectId, req.user._id);

    if (access.error) {
      return res.status(access.error.statusCode).json({
        success: false,
        message: access.error.message,
        errors: []
      });
    }

    const {
      status,
      priority,
      search,
      sortBy = 'createdAt',
      sortOrder = 'desc',
      page = 1,
      limit = 10
    } = req.query;

    const currentPage = Number(page);
    const pageSize = Number(limit);
    const skip = (currentPage - 1) * pageSize;

    const filter = {
      project: access.project._id
    };

    if (status) {
      filter.status = status;
    }

    if (priority) {
      filter.priority = priority;
    }

    if (search) {
      const searchExpression = new RegExp(escapeRegex(search), 'i');

      filter.$or = [
        { title: searchExpression },
        { description: searchExpression }
      ];
    }

    const direction = sortOrder === 'asc' ? 1 : -1;

    let tasks;

    if (sortBy === 'priority') {
      const priorityOrder = {
        low: 1,
        medium: 2,
        high: 3
      };

      tasks = await Task.aggregate([
        { $match: filter },
        {
          $addFields: {
            priorityOrder: {
              $switch: {
                branches: [
                  {
                    case: { $eq: ['$priority', 'low'] },
                    then: priorityOrder.low
                  },
                  {
                    case: { $eq: ['$priority', 'medium'] },
                    then: priorityOrder.medium
                  },
                  {
                    case: { $eq: ['$priority', 'high'] },
                    then: priorityOrder.high
                  }
                ],
                default: 2
              }
            }
          }
        },
        { $sort: { priorityOrder: direction, createdAt: -1 } },
        { $skip: skip },
        { $limit: pageSize },
        { $project: { priorityOrder: 0 } }
      ]);

      tasks = await Task.populate(tasks, {
        path: 'createdBy',
        select: 'name email'
      });
    } else {
      const sort = {
        [sortBy]: direction
      };

      tasks = await Task.find(filter)
        .sort(sort)
        .skip(skip)
        .limit(pageSize)
        .populate('createdBy', 'name email');
    }

    const totalTasks = await Task.countDocuments(filter);

    return res.status(200).json({
      success: true,
      message: 'Tasks retrieved successfully.',
      count: tasks.length,
      pagination: {
        totalTasks,
        currentPage,
        totalPages: Math.ceil(totalTasks / pageSize),
        pageSize
      },
      tasks
    });
  } catch (error) {
    next(error);
  }
};

const getTaskById = async (req, res, next) => {
  try {
    const access = await getTaskAccess(req.params.id, req.user._id);

    if (access.error) {
      return res.status(access.error.statusCode).json({
        success: false,
        message: access.error.message,
        errors: []
      });
    }

    const task = await Task.findById(req.params.id)
      .populate('createdBy', 'name email')
      .populate('project', 'title status');

    return res.status(200).json({
      success: true,
      message: 'Task retrieved successfully.',
      task
    });
  } catch (error) {
    next(error);
  }
};

const updateTask = async (req, res, next) => {
  try {
    const access = await getTaskAccess(req.params.id, req.user._id);

    if (access.error) {
      return res.status(access.error.statusCode).json({
        success: false,
        message: access.error.message,
        errors: []
      });
    }

    const updates = {};

    [
      'title',
      'description',
      'status',
      'priority',
      'dueDate'
    ].forEach((field) => {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updates[field] = req.body[field];
      }
    });

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      updates,
      {
        new: true,
        runValidators: true
      }
    ).populate('createdBy', 'name email');

    return res.status(200).json({
      success: true,
      message: 'Task updated successfully.',
      task
    });
  } catch (error) {
    next(error);
  }
};

const updateTaskStatus = async (req, res, next) => {
  try {
    const access = await getTaskAccess(req.params.id, req.user._id);

    if (access.error) {
      return res.status(access.error.statusCode).json({
        success: false,
        message: access.error.message,
        errors: []
      });
    }

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      {
        new: true,
        runValidators: true
      }
    );

    return res.status(200).json({
      success: true,
      message: 'Task status updated successfully.',
      task
    });
  } catch (error) {
    next(error);
  }
};

const deleteTask = async (req, res, next) => {
  try {
    const access = await getTaskAccess(req.params.id, req.user._id);

    if (access.error) {
      return res.status(access.error.statusCode).json({
        success: false,
        message: access.error.message,
        errors: []
      });
    }

    await Task.findByIdAndDelete(req.params.id);

    return res.status(200).json({
      success: true,
      message: 'Task deleted successfully.'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createTask,
  getProjectTasks,
  getTaskById,
  updateTask,
  updateTaskStatus,
  deleteTask
};
