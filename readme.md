# TaskBoard

TaskBoard is a task management application built using the MERN stack. It helps users organise their work by creating projects, adding tasks to those projects, and keeping track of their progress.

The idea behind the project was to build something practical that brings together user authentication, project management and task tracking in one place.

## Features

- **User Authentication:** Register and log in securely using email and password.
- **Dashboard:** Get an overview of projects and tasks, including task status, overdue tasks and upcoming deadlines.
- **Project Management:** Create, view, update and delete projects.
- **Task Management:** Add tasks to projects, edit their details and remove them when no longer needed.
- **Task Status:** Keep track of tasks using To Do, In Progress and Done statuses.
- **Priority Levels:** Assign Low, Medium or High priority to tasks.
- **Search and Filters:** Find projects and tasks using search and filtering options.
- **Sorting and Pagination:** Organise task lists and navigate through larger sets of records.
- **Responsive Interface:** Use the application across desktop and smaller screen sizes.

## Technologies Used

**Frontend**
- React
- Vite
- React Router
- Axios
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcrypt
- express-validator

## Project Structure

```text
TaskBoard/
│
├── client/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── validators/
│   ├── package.json
│   └── server.js
│
└── README.md
```

## Getting Started

Follow these steps to run TaskBoard on your local machine.

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- MongoDB (local installation or a MongoDB connection string)
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Anigra24/TaskBoard.git
cd TaskBoard
```

### 2. Set up the backend

Navigate to the server directory:

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory and add the following configuration:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/taskboard
JWT_SECRET=your_secure_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

Replace `your_secure_secret` with a strong secret of your own.

Make sure MongoDB is running before starting the backend.

Start the backend:

```bash
npm run dev
```

The API will be available at:

`http://localhost:5000`

### 3. Set up the frontend

Open another terminal and navigate to the client directory:

```bash
cd client
npm install
```

Start the frontend:

```bash
npm run dev
```

Open the application in your browser:

`http://localhost:5173`

## Demo Data

TaskBoard includes a seed script to populate the database with sample data.

To run it, navigate to the server directory and execute:

```bash
npm run seed
```

This creates a demo user along with sample projects and tasks.

**Demo login credentials:**

- Email: `demo@taskboard.com`
- Password: `TaskBoard@123`

The seed script resets the demo user's existing projects and their associated tasks before inserting fresh sample data. It does not delete other users' projects.

## API Overview

All API routes are served through the backend.

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Log in |
| GET | `/api/auth/me` | Get the currently logged-in user |

### Projects

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/projects` | Create a project |
| GET | `/api/projects` | Get the user's projects |
| GET | `/api/projects/:id` | Get a project |
| PUT | `/api/projects/:id` | Update a project |
| DELETE | `/api/projects/:id` | Delete a project |

### Tasks

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/projects/:projectId/tasks` | Create a task in a project |
| GET | `/api/projects/:projectId/tasks` | Get tasks for a project |
| GET | `/api/tasks/:id` | Get a task |
| PUT | `/api/tasks/:id` | Update a task |
| PATCH | `/api/tasks/:id/status` | Update task status |
| DELETE | `/api/tasks/:id` | Delete a task |

### Dashboard

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/dashboard/summary` | Get dashboard statistics |

Protected endpoints require a valid JWT access token in the Authorization header:

```text
Authorization: Bearer <your_token>
```

## Error Handling

The backend includes centralized error handling for common situations such as invalid input, duplicate records, missing resources and authentication failures.

API errors follow a consistent response structure:

```json
{
  "success": false,
  "message": "Error message",
  "errors": []
}
```

## Notes

- Each user can access and manage only their own projects and the tasks belonging to those projects.
- Passwords are hashed before being stored in the database.
- Environment variables and sensitive configuration files are excluded from Git.
- The application uses a local MongoDB database by default, but the connection string can be changed through the environment configuration.

## Screenshots

Screenshots of the application can be added below to show the main screens.

### Login

Screenshots/Login Page.png

### Dashboard

Screenshots/DashBoard.png
Screenshots/DashBoard(2).png
Screenshots/Sidebar.png

### Projects

Screenshots/Project.png
Screenshots/Opened Project.png
Screenshots/Opened Project(2).png

### Project and Task Edit

Screenshots/Edit Project
Screenshots/Edit Task

---

Built as a full-stack project to explore and apply concepts from the MERN stack.