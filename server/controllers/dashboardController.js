
const Project = require('../models/Project');
const Task = require('../models/Task');

const getDashboardSummary = async (req, res, next) => {
  try {
    const userId = req.user._id;

    const projects = await Project.find({ owner: userId }).select('_id title status');

    const projectIds = projects.map((project) => project._id);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const [taskStatusCounts, overdueTasks, upcomingTasks] = await Promise.all([
      Task.aggregate([
        {
          $match: {
            project: { $in: projectIds }
          }
        },
        {
          $group: {
            _id: '$status',
            count: { $sum: 1 }
          }
        }
      ]),

      Task.find({
        project: { $in: projectIds },
        dueDate: { $ne: null, $lt: today },
        status: { $ne: 'done' }
      })
        .sort({ dueDate: 1 })
        .select('title status priority dueDate project')
        .populate('project', 'title'),

      Task.find({
        project: { $in: projectIds },
        dueDate: { $gte: tomorrow },
        status: { $ne: 'done' }
      })
        .sort({ dueDate: 1 })
        .limit(5)
        .select('title status priority dueDate project')
        .populate('project', 'title')
    ]);

    const taskCounts = {
      todo: 0,
      'in-progress': 0,
      done: 0
    };

    taskStatusCounts.forEach((item) => {
      taskCounts[item._id] = item.count;
    });

    const totalTasks = Object.values(taskCounts).reduce(
      (total, count) => total + count,
      0
    );

    const activeProjects = projects.filter(
      (project) => project.status === 'active'
    ).length;

    const archivedProjects = projects.length - activeProjects;

    return res.status(200).json({
      success: true,
      message: 'Dashboard summary retrieved successfully.',
      summary: {
        projects: {
          total: projects.length,
          active: activeProjects,
          archived: archivedProjects
        },
        tasks: {
          total: totalTasks,
          todo: taskCounts.todo,
          inProgress: taskCounts['in-progress'],
          done: taskCounts.done,
          overdue: overdueTasks.length
        },
        overdueTasks,
        upcomingTasks
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDashboardSummary
};
