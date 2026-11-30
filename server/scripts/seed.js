
require('dotenv').config();

const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const Project = require('../models/Project');
const Task = require('../models/Task');

const DEMO_USER = {
  name: 'TaskBoard Demo',
  email: 'demo@taskboard.com',
  password: 'TaskBoard@123'
};

const getFutureDate = (days) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  date.setHours(12, 0, 0, 0);
  return date;
};

const seedDatabase = async () => {
  try {
    await connectDB();

    let user = await User.findOne({ email: DEMO_USER.email }).select('+password');

    if (!user) {
      user = new User(DEMO_USER);
    } else {
      user.name = DEMO_USER.name;
      user.password = DEMO_USER.password;
    }

    await user.save();

    const existingProjects = await Project.find({
      owner: user._id
    }).select('_id');

    const projectIds = existingProjects.map((project) => project._id);

    await Task.deleteMany({
      project: { $in: projectIds }
    });

    await Project.deleteMany({
      owner: user._id
    });

    const projects = await Project.create([
      {
        title: 'Website Redesign',
        description: 'Redesign the company website with a modern responsive interface.',
        owner: user._id,
        status: 'active'
      },
      {
        title: 'Mobile App Launch',
        description: 'Prepare the mobile application for its first public release.',
        owner: user._id,
        status: 'active'
      }
    ]);

    const [websiteProject, mobileProject] = projects;

    const tasks = [
      {
        title: 'Create homepage wireframes',
        description: 'Prepare desktop and mobile homepage wireframes.',
        project: websiteProject._id,
        createdBy: user._id,
        status: 'done',
        priority: 'high',
        dueDate: getFutureDate(2)
      },
      {
        title: 'Build navigation component',
        description: 'Implement the responsive website navigation.',
        project: websiteProject._id,
        createdBy: user._id,
        status: 'in-progress',
        priority: 'high',
        dueDate: getFutureDate(3)
      },
      {
        title: 'Design product page',
        description: 'Create product listing and product detail layouts.',
        project: websiteProject._id,
        createdBy: user._id,
        status: 'todo',
        priority: 'medium',
        dueDate: getFutureDate(5)
      },
      {
        title: 'Implement contact form',
        description: 'Add form validation and submission handling.',
        project: websiteProject._id,
        createdBy: user._id,
        status: 'todo',
        priority: 'low',
        dueDate: getFutureDate(7)
      },
      {
        title: 'Perform responsive testing',
        description: 'Check layouts across mobile, tablet, and desktop sizes.',
        project: websiteProject._id,
        createdBy: user._id,
        status: 'todo',
        priority: 'medium',
        dueDate: getFutureDate(10)
      },
      {
        title: 'Finalize app navigation',
        description: 'Complete navigation flows between application screens.',
        project: mobileProject._id,
        createdBy: user._id,
        status: 'done',
        priority: 'medium',
        dueDate: getFutureDate(1)
      },
      {
        title: 'Implement login screen',
        description: 'Build the login interface and connect the authentication API.',
        project: mobileProject._id,
        createdBy: user._id,
        status: 'in-progress',
        priority: 'high',
        dueDate: getFutureDate(4)
      },
      {
        title: 'Add user profile screen',
        description: 'Display user information and account settings.',
        project: mobileProject._id,
        createdBy: user._id,
        status: 'todo',
        priority: 'low',
        dueDate: getFutureDate(6)
      },
      {
        title: 'Connect notification service',
        description: 'Integrate notifications into the mobile application.',
        project: mobileProject._id,
        createdBy: user._id,
        status: 'todo',
        priority: 'high',
        dueDate: getFutureDate(8)
      },
      {
        title: 'Prepare release checklist',
        description: 'Document final release checks and deployment requirements.',
        project: mobileProject._id,
        createdBy: user._id,
        status: 'todo',
        priority: 'medium',
        dueDate: getFutureDate(12)
      }
    ];

    await Task.insertMany(tasks);

    process.stdout.write('\nTaskBoard database seeded successfully.\n');
    process.stdout.write('--------------------------------------\n');
    process.stdout.write(`Demo user: ${DEMO_USER.name}\n`);
    process.stdout.write(`Email: ${DEMO_USER.email}\n`);
    process.stdout.write(`Password: ${DEMO_USER.password}\n`);
    process.stdout.write(`Projects created: ${projects.length}\n`);
    process.stdout.write(`Tasks created: ${tasks.length}\n`);
    process.stdout.write('--------------------------------------\n');
  } catch (error) {
    process.stderr.write(`Seed failed: ${error.message}\n`);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
};

seedDatabase();
