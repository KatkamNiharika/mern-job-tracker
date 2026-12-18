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
git clone https://github.com/KatkamNiharika/mern-job-tracker.git
cd mern-job-tracker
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

I used the Code0 VS Code extension during development to understand the project architecture, review backend security, analyze authorization testing, and evaluate frontend-backend integration.

### Activities

**1. Repository Analysis**

- Task: Asked Code0 to analyse the existing project workspace without modifying files.
- How it helped: Helped identify the project structure, technologies, and possible improvements.
- What I verified: Compared its findings with the actual project folders and files.
- Outcome: Improved my understanding of the existing project organization and development requirements.

**2. Backend Architecture Review**

- Task: Asked Code0 to explain the responsibilities of config, controllers, middleware, models, and routes.
- How it helped: Explained backend architecture and how requests and JWT authentication flow through the application.
- What I verified: Checked the project folders and compared the explanation with the backend structure.
- Outcome: Improved my understanding of backend separation of responsibilities and request handling.

**3. Backend Security Review**

- Task: Used the Code0 Security Reviewer agent to perform a read-only security review of the complete backend.
- How it helped: Identified potential security improvements related to JWT storage, brute-force protection, password length validation, and authorization.
- What I verified: Reviewed authentication middleware, job controllers, password hashing, validation middleware, and existing smoke tests.
- Outcome: Found no confirmed cross-user job access vulnerability. Identified additional security improvements and authorization tests. No files were modified.

**4. Authorization Test Analysis**

- Task: Asked Code0 to analyze the existing backend smoke-test script and identify missing authorization test cases.
- How it helped: Identified missing tests for cross-user job access, job updates, job deletion, and invalid or expired JWT tokens.
- What I verified: Reviewed the smoke-test script, authentication middleware, job routes, and job controllers.
- Outcome: Identified additional test scenarios and their expected HTTP status codes. Code0 performed read-only analysis without modifying files.

**5. Frontend and Backend Integration Review**

- Task: Used Code0 to review the integration between the React frontend and Express backend.
- How it helped: Analyzed Axios communication, JWT token handling, protected routes, form validation, API error handling, and deployment configuration.
- What I verified: Reviewed the Axios API service, token storage utility, route guards, React forms, backend routes, and validation middleware.
- Outcome: Confirmed that the main frontend-backend integration paths were consistent. Identified improvement opportunities involving token security, session validation, form constraints, error messages, and deployment configuration. No files were modified.

## Future Improvements

- Add pagination.
- Implement password reset and email verification.
- Use secure HTTP-only cookies for authentication.
- Add application reminders and interview scheduling.
- Improve automated test coverage.

## Author

Developed as part of a Software Developer Internship Practical Assessment.

GitHub Repository: https://github.com/KatkamNiharika/mern-job-tracker