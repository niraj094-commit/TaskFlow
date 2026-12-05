# TaskFlow – Full Stack Task Management Application

TaskFlow is a full-stack task management application built using the MERN stack. It helps users organize their daily tasks, track progress, set deadlines, and manage their productivity.

## Features

- User registration and login
- JWT-based authentication
- Protected routes
- Create, view, edit, and delete tasks
- Mark tasks as pending, in-progress, or completed
- Set task priorities
- Assign due dates to tasks
- Overdue task detection
- Search tasks by title or description
- Filter tasks by status
- Dashboard with task statistics
- Task completion progress bar
- User profile page

## Tech Stack

**Frontend**
- React.js
- JavaScript
- HTML
- CSS
- React Router

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

## Project Structure

```text
TaskFlow/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/niraj094-commit/TaskFlow.git
cd TaskFlow
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Configure backend environment variables

Create a `.env` file inside the backend folder and configure your MongoDB connection string, JWT secret, and port according to your backend configuration.

### 4. Start the backend

```bash
npm run dev
```

### 5. Install frontend dependencies

Open another terminal:

```bash
cd TaskFlow/frontend
npm install
```

### 6. Start the frontend

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## Future Improvements

- Task reminders and notifications
- Improved profile management
- Additional dashboard analytics
- Production deployment

## Author

Developed as a personal full-stack development project.