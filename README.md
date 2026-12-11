# TaskFlow – Full Stack Task Management Application

TaskFlow is a full-stack task management application built using the MERN stack. It helps users organize their daily tasks, manage deadlines, track productivity, and monitor task completion through an interactive dashboard.

## Live Demo

**Live Application:** [https://taskflow-niraj.netlify.app/]

**GitHub Repository:** https://github.com/niraj094-commit/TaskFlow

## Features

### Authentication
- User registration and login
- JWT-based authentication
- Protected frontend routes
- Secure password hashing using bcrypt
- Change password functionality

### Task Management
- Create, view, edit, and delete tasks
- Mark tasks as pending, in-progress, or completed
- Set task priorities (Low, Medium, High)
- Assign due dates to tasks
- Automatically identify overdue tasks

### Dashboard
- Summary cards showing total, pending, in-progress, and completed tasks
- Task completion progress bar
- Search tasks by title or description
- Filter tasks by status

### User Profile
- View registered user information
- Edit name and email
- Change account password

### User Experience
- Responsive interface
- Toast notifications for success and error messages
- Shared navigation bar

## Tech Stack

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3
- React Router
- React Toastify

**Backend**
- Node.js
- Express.js
- REST APIs
- JWT Authentication
- bcryptjs

**Database**
- MongoDB
- Mongoose

**Deployment**
- Netlify – Frontend
- Render – Backend
- MongoDB Atlas – Database

## Project Architecture

```text
TaskFlow/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── taskController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── taskRoutes.js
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
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/niraj094-commit/TaskFlow.git
cd TaskFlow
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=8000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend setup

Open another terminal:

```bash
cd TaskFlow/frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:8000/api
```

Start the frontend:

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get current profile |
| PATCH | `/api/auth/me` | Update profile |
| PATCH | `/api/auth/change-password` | Change password |

### Tasks

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create task |
| GET | `/api/tasks` | Get logged-in user's tasks |
| PUT | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |

Protected endpoints require a valid JWT Bearer token.

## Security

- Passwords are hashed using bcryptjs.
- JWT authentication protects private APIs.
- Each user can access only their own tasks.
- Passwords are excluded from profile API responses.
- Environment variables are used for sensitive credentials.

## Future Improvements

- Task reminders and notifications
- Calendar-based task management
- Task analytics and productivity insights
- Profile picture uploads
- Dark mode

## Author

Developed as a personal full-stack development project.