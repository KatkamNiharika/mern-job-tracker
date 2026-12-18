# MERN Job Tracker

A full-stack Job Application Tracking System built using the MERN stack. It helps users organize and monitor their job applications through a simple dashboard.

Users can register, log in, add applications, update application statuses, search and filter applications, and view dashboard statistics.

## Features

- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication and authorization.
- Add, view, edit, and delete job applications.
- Track statuses: Applied, Interview, Selected, Rejected.
- Search applications by company or role.
- Filter applications by status and job type.
- Dashboard statistics showing total applications and status counts.
- User-specific data protection.
- Input validation and centralized error handling.
- Security middleware using Helmet, CORS, and rate limiting.

## Technologies Used

| Layer | Technologies |
|---|---|
| Database | MongoDB, Mongoose |
| Backend | Node.js, Express 5 |
| Authentication | JWT, bcryptjs |
| Validation | express-validator |
| Frontend | React, Vite |
| Routing | React Router |
| API Communication | Axios |
| Security | Helmet, CORS, express-rate-limit |
| Development Tools | Nodemon, Git, GitHub, Code0 |

## Project Architecture

```text
MERN-Job-Tracker/
│
├── client/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       └── utils/
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   └── server.js
│
├── screenshots/
├── package.json
└── README.md
```

### Request Flow

1. The user interacts with the React frontend.
2. Axios sends an HTTP request to the Express backend.
3. Authentication middleware verifies the JWT token.
4. Routes perform validation and call the appropriate controller.
5. Controllers interact with MongoDB through Mongoose models.
6. The backend sends a JSON response to the frontend.

## API Endpoints

| Method | Endpoint | Authentication | Description |
|---|---|---|---|
| POST | `/api/auth/register` | No | Register a new user |
| POST | `/api/auth/login` | No | Login |
| GET | `/api/auth/profile` | Yes | Get current user |
| POST | `/api/jobs` | Yes | Create a job application |
| GET | `/api/jobs` | Yes | List and filter applications |
| GET | `/api/jobs/stats` | Yes | Get dashboard statistics |
| GET | `/api/jobs/:id` | Yes | Get a specific application |
| PUT | `/api/jobs/:id` | Yes | Update an application |
| DELETE | `/api/jobs/:id` | Yes | Delete an application |

## Screenshots

### Login Page
![Login Page](screenshots/login.png)

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Dashboard Statistics
![Dashboard Statistics](screenshots/dashboard-stats.png)

### Add Job Application
![Add Application](screenshots/add%20application.png)

### Edit Job Application
![Edit Application](screenshots/edit%20application.png)

## Installation and Setup

### Requirements

- Node.js 20 or later
- npm
- MongoDB Community Server or MongoDB Atlas

### 1. Clone the repository

```bash
git clone <your-github-repository-url>
cd MERN-Job-Tracker
```

### 2. Install dependencies

```bash
npm run install:all
```

### 3. Configure environment variables

Create a `.env` file inside the `server` folder.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/jobtracker
JWT_SECRET=your_long_random_secret
CLIENT_URL=http://localhost:5173
```

Generate a secure JWT secret using:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

### 4. Run the application

Start the backend:

```bash
npm run server
```

Start the frontend in another terminal:

```bash
npm run client
```

Open the application:

```text
http://localhost:5173
```

## Testing

Run the automated API smoke tests:

```bash
npm run test:smoke
```

### Test Results

**20 tests passed, 0 failed.**

The tests cover:

- User registration and login.
- Duplicate registration.
- Invalid input validation.
- Password verification.
- JWT authentication.
- Unauthorized access prevention.
- Job creation and retrieval.
- Search and filtering.
- Dashboard statistics.
- Job updates and deletion.
- User data isolation.

## Known Limitations

- JWT tokens are stored in localStorage.
- No refresh token implementation.
- No password reset or email verification.
- No pagination for job applications.
- Automated testing currently uses an API smoke-test script rather than a complete unit and integration testing suite.

## AI Development Experience — Code0

I used the Code0 VS Code extension during development to assist with understanding the project architecture and improving my development workflow.

### Activities

**1. Repository Analysis**

- Task: Asked Code0 to analyse the project workspace.
- How it helped: Helped identify the project structure, technologies, and possible improvements.
- What I verified: [Add how you checked the findings.]
- Outcome: [Describe the actual result.]

**2. Backend Architecture Review**

- Task: Asked Code0 to explain the responsibilities of config, controllers, middleware, models, and routes.
- How it helped: Improved my understanding of backend architecture and request flow.
- What I verified: [Describe what you checked in your project.]
- Outcome: [Describe what you learned or changed.]

**3. [Actual Code0 Activity]**

- Task: [Describe the task.]
- How it helped: [Describe the assistance.]
- What I verified: [Describe your verification.]
- Outcome: [Describe the result.]

**4. [Actual Code0 Activity]**

- Task: [Describe the task.]
- How it helped: [Describe the assistance.]
- What I verified: [Describe your verification.]
- Outcome: [Describe the result.]

**5. [Actual Code0 Activity]**

- Task: [Describe the task.]
- How it helped: [Describe the assistance.]
- What I verified: [Describe your verification.]
- Outcome: [Describe the result.]

*Note: The activities above should reflect actual work performed using Code0. Replace all placeholders before submission.*

## Future Improvements

- Add pagination.
- Implement password reset and email verification.
- Use secure HTTP-only cookies for authentication.
- Add application reminders and interview scheduling.
- Improve automated test coverage.

## Author

Developed as part of a Software Developer Internship Practical Assessment.