# Amdox Job Portal
## Project Documentation

### 1. Introduction
The Amdox Job Portal is a dynamic, LinkedIn-style web application designed to connect job seekers with potential employers efficiently. It features a clean, professional, and intuitive interface where users can easily search for job openings across various industries.

### 2. Core Features

#### For Job Seekers
*   **User Registration & Authentication:** Secure sign-up and login capabilities.
*   **Profile Management:** A comprehensive, LinkedIn-style profile page where users can:
    *   Upload and manage a profile picture and banner image.
    *   Toggle an "Open to Work" status.
    *   Edit contact information (Email, Phone, Website, LinkedIn).
    *   Write a professional summary (About section).
    *   List work experience and skills.
    *   Upload and manage their resume (PDF/DOC/DOCX).
*   **Job Search & Discovery:** Browse jobs with advanced filters (job type, location, etc.).
*   **Application Tracking:** A dedicated dashboard to track the status of applied jobs.

#### For Employers
*   **Company Profile:** Manage company details, description, and website.
*   **Job Management:** Create, edit, and delete detailed job listings, specifying qualifications, responsibilities, salary, and location.
*   **Applicant Tracking:** View and manage applications for posted jobs, including downloading resumes and updating application statuses (e.g., Shortlisted, Rejected).

### 3. Technology Stack
*   **Frontend:** React 18, Vite, React Router, Lucide React (Icons).
*   **Backend:** Node.js, Express.js.
*   **Database:** File-based JSON storage (`server/data/db.json`) for simplicity and portability.
*   **Styling:** Pure Vanilla CSS with a responsive, modern LinkedIn-inspired design system.
*   **File Uploads:** Multer (for handling profile photos, banners, and resumes).

### 4. Architecture & Structure

#### Frontend (`/client`)
*   `src/components/`: Reusable UI components (`Navbar`, `Footer`, `JobCard`, `Logo`, `Notification`).
*   `src/pages/`: Main application views (`Home`, `Login`, `Register`, `JobListings`, `JobDetail`, `Profile`, `SeekerDashboard`, `EmployerDashboard`, `CreateJob`, `EditJob`).
*   `src/context/`: React context for global state management (`AuthContext`).

#### Backend (`/server`)
*   `server.js`: Main Express server configuration and middleware setup.
*   `routes/`: API endpoint definitions (`auth.js`, `users.js`, `jobs.js`, `applications.js`).
*   `data/`: JSON database storage directory.
*   `uploads/`: Directory for storing user-uploaded files (images and resumes).
*   `middleware/`: Custom middleware for authentication (`auth.js`) and file uploads (`upload.js`).

### 5. Installation & Setup Instructions

#### Prerequisites
*   Node.js (v18 or higher recommended)
*   npm (Node Package Manager)

#### Step 1: Clone or Navigate to the Project Directory
Ensure you are in the root directory of the `Amdox job Portal`.

#### Step 2: Setup the Backend
1.  Navigate to the server directory:
    ```bash
    cd server
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the backend server (runs on port 5000 by default):
    ```bash
    npm start
    ```

#### Step 3: Setup the Frontend
1.  Open a new terminal window and navigate to the client directory:
    ```bash
    cd client
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server (runs on port 5173 by default):
    ```bash
    npm run dev
    ```

#### Step 4: Access the Application
Open your web browser and navigate to `http://localhost:5173` to view the application. The backend API is available at `http://localhost:5000/api`.

### 6. Design Philosophy
The application heavily borrows visual cues from LinkedIn to provide a polished, familiar, and highly professional user experience. Key design tokens include:
*   **Primary Accent:** Amdox/LinkedIn Blue (`#0A66C2`)
*   **Backgrounds:** Light Grey (`#F3F2EE`) for main layout, White (`#FFFFFF`) for cards.
*   **Typography:** Inter (Google Fonts) for clean readability.
*   **Layout:** Card-based structures with subtle borders and shadows to separate content effectively.

---
*Generated automatically for the Amdox Job Portal Project.*
