
const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Task title is required.'],
      trim: true,
      minlength: [3, 'Task title must contain at least 3 characters.'],
      maxlength: [150, 'Task title cannot exceed 150 characters.']
    },
    description: {
      type: String,
      trim: true,
      maxlength: [1000, 'Task description cannot exceed 1000 characters.'],
      default: ''
    },
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Project',
      required: [true, 'Project reference is required.']
    },
    status: {
      type: String,
      enum: {
        values: ['todo', 'in-progress', 'done'],
        message: 'Status must be todo, in-progress or done.'
      },
      default: 'todo'
    },
    priority: {
      type: String,
      enum: {
        values: ['low', 'medium', 'high'],
        message: 'Priority must be low, medium or high.'
      },
      default: 'medium'
    },
    dueDate: {
      type: Date,
      default: null,
      validate: {
        validator: function (value) {
          if (!value || !this.isNew) {
            return true;
          }

          const dueDate = new Date(value);
          const today = new Date();

          dueDate.setHours(0, 0, 0, 0);
          today.setHours(0, 0, 0, 0);

          return dueDate >= today;
        },
        message: 'Due date cannot be in the past.'
      }
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Task creator is required.']
    }
  },
  {
    timestamps: true
  }
);

taskSchema.index({ project: 1, status: 1 });
taskSchema.index({ project: 1, priority: 1 });
taskSchema.index({ project: 1, dueDate: 1 });
taskSchema.index({ createdBy: 1, createdAt: -1 });

const Task = mongoose.model('Task', taskSchema);

module.exports = Task;
