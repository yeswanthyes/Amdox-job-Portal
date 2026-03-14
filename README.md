# Amdox Job Portal

A dynamic, full-stack, LinkedIn-style web application built to connect job seekers with potential employers efficiently. It features a clean, professional interface where users can easily search for job openings across various industries, manage their profiles, upload resumes, and track their job applications.

## 🌟 Key Features

### For Job Seekers
*   **Authentication:** Secure registration & login with JWT.
*   **Professional Profiles:** LinkedIn-style profiles with customizable photos, banners, and an "Open to Work" toggle.
*   **Resume Management:** Upload, store, and manage resumes (PDF/DOC) seamlessly.
*   **Experience & Skills:** Detail your work history, skills, and professional summary.
*   **Job Discovery:** Browse and search jobs with advanced filters (job type, location, salary).
*   **Application Tracking Dashboard:** Track application statuses (Pending, Shortlisted, Rejected) in real-time.

### For Employers
*   **Company Profiles:** Establish a brand presence with company details, descriptions, and website links.
*   **Job Management:** Create, edit, and delete detailed job listings specifying qualifications, responsibilities, and salary ranges.
*   **Applicant Tracking System (ATS):** View job applicants, download submitted resumes, and update application statuses directly from the dashboard.

---

## 🛠️ Technology Stack

| Layer | Technology | Description |
| :--- | :--- | :--- |
| **Frontend** | React 18, Vite | Fast, component-based UI |
| **Routing** | React Router | Client-side SPA navigation |
| **Styling** | Vanilla CSS | Custom LinkedIn-inspired design system |
| **Backend** | Node.js, Express.js | Robust RESTful API server |
| **Database** | JSON File / Mongoose | Currently uses flat files (`db.json`) for easy dev, ready for MongoDB migration |
| **Authentication**| JWT & bcryptjs | Secure stateless authentication |
| **File Storage** | Multer | Local disk storage for resumes and profile images |

---

## 📂 Project Navigation & Architecture

The repository is structured into two main directories: the client (frontend) and the server (backend).

```text
Amdox Job Portal/
├── client/                     # React Single Page Application
│   ├── src/
│   │   ├── components/         # Reusable UI (Navbar, Footer, JobCard, etc.)
│   │   ├── context/            # Global state (AuthContext for JWT)
│   │   ├── pages/              # Main Route Views (Home, Login, Profile, Dashboards)
│   │   ├── services/           # Helper functions for API calls
│   │   ├── index.css           # Global design tokens and styles
│   │   └── App.jsx             # Main router configuration
│   └── package.json            # Frontend dependencies
│
└── server/                     # Node.js / Express API Server
    ├── config/                 # Database configuration helpers
    ├── data/                   # JSON storage (db.json)
    ├── middleware/             # Role guards (auth.js) and file upload config (upload.js)
    ├── routes/                 # API endpoints (auth, users, jobs, applications)
    ├── uploads/                # User-uploaded files (images, resumes)
    ├── server.js               # Express app entry point
    └── package.json            # Backend dependencies
```

---

## 🚀 Installation & Setup

### Prerequisites
*   [Node.js](https://nodejs.org/) (v18 or higher recommended)
*   npm (comes with Node.js)

### 1. Setup the Backend API

1. Navigate to the server folder:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server (runs on `http://localhost:5000`):
   ```bash
   npm start
   ```

### 2. Setup the Frontend Client

1. Open a new terminal and navigate to the client folder:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server (runs on `http://localhost:5173`):
   ```bash
   npm run dev
   ```

### 3. Usage
Once both servers are running, open your browser and visit **`http://localhost:5173`**. You can register a new account as either a "Seeker" or an "Employer" to explore the respective dashboards.

---

## 📡 Core API Reference

The backend API runs at `http://localhost:5000/api`. Below is a quick overview of the main routes.

### Authentication (`/api/auth`)
*   `POST /register` - Register a new user (Seeker/Employer).
*   `POST /login` - Authenticate and receive a JWT.
*   `GET /me` - Get current authenticated user details.

### Users (`/api/users`)
*   `GET /profile` - Retrieve full user profile data.
*   `PUT /profile` - Update profile text fields.
*   `POST /upload-photo` / `upload-banner` / `upload-resume` - File upload endpoints.

### Jobs (`/api/jobs`)
*   `GET /` - Public endpoint to search and filter active job listings.
*   `POST /` - Create a new job listing *(Employer only)*.
*   `PUT /:id` / `DELETE /:id` - Edit or remove a listing *(Employer only)*.

### Applications (`/api/applications`)
*   `POST /` - Submit an application with a resume *(Seeker only)*.
*   `GET /seeker` - View jobs you've applied to *(Seeker only)*.
*   `GET /job/:jobId` - View applicants for your listing *(Employer only)*.
*   `PUT /:id/status` - Update an application to shortlisted/rejected *(Employer only)*.

---

## 🎨 Design Philosophy
The UI relies heavily on a clean, professional aesthetic (utilizing specific white, grey, and standard Amdox/LinkedIn blue `#0A66C2`). The application is styled via vanilla CSS using robust CSS variables, demonstrating advanced modern layout techniques (Flexbox/Grid) without the overhead of heavy CSS frameworks. 

## 📝 License
This project is meant for educational and demonstrative purposes. Feel free to use it as a reference or a starting point for your own Job Board applications!
