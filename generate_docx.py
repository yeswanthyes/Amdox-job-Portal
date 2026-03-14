
from docx import Document
from docx.shared import Pt, RGBColor, Inches, Cm
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_ALIGN_VERTICAL
from docx.oxml.ns import qn
from docx.oxml import OxmlElement
import datetime

OUTPUT_PATH = r"d:\Amdox job Portal\Amdox_Job_Portal_Documentation.docx"

BLUE       = RGBColor(0x0A, 0x66, 0xC2)
DARK_BLUE  = RGBColor(0x00, 0x3B, 0x8E)
WHITE      = RGBColor(0xFF, 0xFF, 0xFF)
MID_GREY   = RGBColor(0x86, 0x87, 0x8B)
DARK_TEXT  = RGBColor(0x1A, 0x1A, 0x1A)

doc = Document()

for section in doc.sections:
    section.top_margin    = Cm(2.0)
    section.bottom_margin = Cm(2.0)
    section.left_margin   = Cm(2.5)
    section.right_margin  = Cm(2.5)

def set_cell_bg(cell, hex_color):
    tc   = cell._tc
    tcPr = tc.get_or_add_tcPr()
    shd  = OxmlElement('w:shd')
    shd.set(qn('w:val'),   'clear')
    shd.set(qn('w:color'), 'auto')
    shd.set(qn('w:fill'),  hex_color)
    tcPr.append(shd)

def add_paragraph_border_bottom(para, color="0A66C2"):
    pPr  = para._p.get_or_add_pPr()
    pBdr = OxmlElement('w:pBdr')
    bot  = OxmlElement('w:bottom')
    bot.set(qn('w:val'),   'single')
    bot.set(qn('w:sz'),    '6')
    bot.set(qn('w:space'), '4')
    bot.set(qn('w:color'), color)
    pBdr.append(bot)
    pPr.append(pBdr)

def h1(text):
    p   = doc.add_paragraph()
    run = p.add_run(text.upper())
    run.bold = True; run.font.size = Pt(16); run.font.color.rgb = BLUE; run.font.name = 'Calibri'
    add_paragraph_border_bottom(p)
    p.paragraph_format.space_before = Pt(14); p.paragraph_format.space_after = Pt(6)

def h2(text):
    p   = doc.add_paragraph()
    run = p.add_run(text)
    run.bold = True; run.font.size = Pt(13); run.font.color.rgb = DARK_BLUE; run.font.name = 'Calibri'
    p.paragraph_format.space_before = Pt(10); p.paragraph_format.space_after = Pt(4)

def body(text, bold_prefix=None):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(2); p.paragraph_format.space_after = Pt(2)
    if bold_prefix:
        r = p.add_run(f"{bold_prefix}: "); r.bold = True; r.font.color.rgb = BLUE; r.font.name = 'Calibri'; r.font.size = Pt(10.5)
    r2 = p.add_run(text); r2.font.name = 'Calibri'; r2.font.size = Pt(10.5); r2.font.color.rgb = DARK_TEXT

def bullet(text, bold_prefix=None):
    p = doc.add_paragraph(style='List Bullet')
    p.paragraph_format.left_indent = Inches(0.25); p.paragraph_format.space_before = Pt(1); p.paragraph_format.space_after = Pt(1)
    if bold_prefix:
        r = p.add_run(f"{bold_prefix}: "); r.bold = True; r.font.name = 'Calibri'; r.font.size = Pt(10.5); r.font.color.rgb = DARK_BLUE
    r2 = p.add_run(text); r2.font.name = 'Calibri'; r2.font.size = Pt(10.5); r2.font.color.rgb = DARK_TEXT

def code_para(text):
    p = doc.add_paragraph()
    p.paragraph_format.left_indent = Inches(0.3); p.paragraph_format.space_before = Pt(1); p.paragraph_format.space_after = Pt(1)
    r = p.add_run(text); r.font.name = 'Courier New'; r.font.size = Pt(9.5); r.font.color.rgb = RGBColor(0x1E, 0x3A, 0x5F)

def spacer(n=1):
    for _ in range(n):
        p = doc.add_paragraph(); p.paragraph_format.space_before = Pt(0); p.paragraph_format.space_after = Pt(0)

def divider():
    p = doc.add_paragraph()
    pPr = p._p.get_or_add_pPr(); pBdr = OxmlElement('w:pBdr'); bot = OxmlElement('w:bottom')
    bot.set(qn('w:val'), 'single'); bot.set(qn('w:sz'), '4'); bot.set(qn('w:space'), '1'); bot.set(qn('w:color'), 'C0C0C0')
    pBdr.append(bot); pPr.append(pBdr)
    p.paragraph_format.space_before = Pt(4); p.paragraph_format.space_after = Pt(4)

def add_table(headers, rows, col_widths=None):
    table = doc.add_table(rows=1 + len(rows), cols=len(headers))
    table.alignment = WD_TABLE_ALIGNMENT.LEFT; table.style = 'Table Grid'
    hdr_cells = table.rows[0].cells
    for i, hdr in enumerate(headers):
        hdr_cells[i].text = hdr
        run = hdr_cells[i].paragraphs[0].runs[0]
        run.bold = True; run.font.color.rgb = WHITE; run.font.name = 'Calibri'; run.font.size = Pt(10)
        set_cell_bg(hdr_cells[i], "0A66C2"); hdr_cells[i].vertical_alignment = WD_ALIGN_VERTICAL.CENTER
    for ri, row_data in enumerate(rows):
        cells = table.rows[ri + 1].cells; bg = "EBF3FE" if ri % 2 == 0 else "FFFFFF"
        for ci, val in enumerate(row_data):
            cells[ci].text = val
            run = cells[ci].paragraphs[0].runs[0]; run.font.name = 'Calibri'; run.font.size = Pt(10)
            set_cell_bg(cells[ci], bg)
    if col_widths:
        for i, w in enumerate(col_widths):
            for row in table.rows:
                row.cells[i].width = Inches(w)
    return table

# ── COVER PAGE ─────────────────────────────────────────────────
spacer(3)
p = doc.add_paragraph(); p.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = p.add_run("AMDOX JOB PORTAL"); r.bold = True; r.font.name = 'Calibri'; r.font.size = Pt(30); r.font.color.rgb = BLUE
p = doc.add_paragraph(); p.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = p.add_run("Project Documentation Report"); r.font.name = 'Calibri'; r.font.size = Pt(16); r.font.color.rgb = MID_GREY
spacer(); divider(); spacer()
for label, value in [("Project Name","Amdox Job Portal"),("Document Type","Technical Documentation"),("Version","1.0.0"),("Date",datetime.date.today().strftime("%B %d, %Y")),("Technology","React 18 + Node.js / Express"),("Status","Active Development")]:
    p = doc.add_paragraph(); p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r1 = p.add_run(f"{label}:  "); r1.bold = True; r1.font.name = 'Calibri'; r1.font.size = Pt(11); r1.font.color.rgb = DARK_BLUE
    r2 = p.add_run(value); r2.font.name = 'Calibri'; r2.font.size = Pt(11); r2.font.color.rgb = DARK_TEXT
spacer(4); doc.add_page_break()

# ── TABLE OF CONTENTS ──────────────────────────────────────────
h1("Table of Contents")
for num, title in [("1.","Introduction"),("2.","Core Features"),("3.","Technology Stack"),("4.","System Architecture"),("5.","Frontend - Pages & Components"),("6.","Backend - API Reference"),("7.","Database Schema"),("8.","Authentication & Security"),("9.","File Upload System"),("10.","Installation & Setup"),("11.","Design Philosophy"),("12.","Deployment Notes")]:
    p = doc.add_paragraph()
    r1 = p.add_run(f"  {num}  "); r1.bold = True; r1.font.color.rgb = BLUE; r1.font.name = 'Calibri'; r1.font.size = Pt(11)
    r2 = p.add_run(title); r2.font.name = 'Calibri'; r2.font.size = Pt(11); r2.font.color.rgb = DARK_TEXT
doc.add_page_break()

# ── 1. INTRODUCTION ────────────────────────────────────────────
h1("1. Introduction")
body("The Amdox Job Portal is a full-stack, LinkedIn-inspired web application built to connect job seekers with potential employers in a seamless, professional environment. The platform supports dynamic job listings, rich profile management, resume uploads, and real-time application tracking - all delivered through a clean, modern UI.")
spacer()
body("The system caters to two user roles: Job Seekers (browse and apply for positions) and Employers (post and manage listings, review applications). An Admin role provides platform-level oversight.")
divider()

# ── 2. CORE FEATURES ───────────────────────────────────────────
h1("2. Core Features")
h2("2.1  For Job Seekers")
bullet("Secure account registration and JWT-based login.", bold_prefix="Authentication")
bullet("LinkedIn-style profile with photo, banner, and 'Open to Work' toggle.", bold_prefix="Profile")
bullet("Edit contact details: email, phone, website, LinkedIn URL.", bold_prefix="Contact Info")
bullet("Professional summary (About section).", bold_prefix="About")
bullet("Add, edit, and remove work experience and skills.", bold_prefix="Experience & Skills")
bullet("Upload and manage a PDF / DOC resume from the profile page.", bold_prefix="Resume")
bullet("Browse jobs with keyword search and filters (type, location, salary).", bold_prefix="Job Discovery")
bullet("Track application status (Pending / Shortlisted / Rejected) from a dashboard.", bold_prefix="Application Tracking")
h2("2.2  For Employers")
bullet("Create and manage a company profile with description and website.", bold_prefix="Company Profile")
bullet("Post job listings: title, description, qualifications, responsibilities, location, salary, type.", bold_prefix="Job Management")
bullet("Edit or close listings at any time.", bold_prefix="Edit / Close")
bullet("View applicants, download resumes, and update application status.", bold_prefix="Applicant Tracking")
h2("2.3  Platform-wide")
bullet("Fully responsive design - desktop and mobile browsers.", bold_prefix="Responsive UI")
bullet("JWT stateless authentication with 7-day token expiry.", bold_prefix="Security")
bullet("File-based JSON database for portability (MongoDB-ready).", bold_prefix="Database")
bullet("RESTful API with clear public / protected endpoint separation.", bold_prefix="API Design")
divider()

# ── 3. TECHNOLOGY STACK ────────────────────────────────────────
h1("3. Technology Stack")
add_table(
    headers=["Layer","Technology","Version / Notes"],
    rows=[
        ["Frontend Framework","React","v18 with JSX"],
        ["Build Tool","Vite","Fast HMR dev server"],
        ["Routing","React Router","Client-side SPA routing"],
        ["Icons","Lucide React","SVG icon library"],
        ["Styling","Vanilla CSS","Custom design system, no frameworks"],
        ["Fonts","Google Fonts","Inter typeface"],
        ["Backend Runtime","Node.js","v18+ recommended"],
        ["Web Framework","Express.js","v5.x"],
        ["Authentication","jsonwebtoken","v9 - HS256, 7-day expiry"],
        ["Password Hashing","bcryptjs","v3 - 10 salt rounds"],
        ["File Uploads","Multer","v2 - images & resumes"],
        ["Database (dev)","JSON flat-file","server/data/db.json"],
        ["DB (prod-ready)","MongoDB","via Mongoose v9"],
        ["HTTP","CORS","Permissive for dev; restrict in prod"],
    ],
    col_widths=[2.0, 1.8, 2.8]
)
divider()

# ── 4. SYSTEM ARCHITECTURE ─────────────────────────────────────
h1("4. System Architecture")
body("The application follows a classic Client-Server architecture with a RESTful API layer separating the React SPA frontend from the Express backend.")
h2("4.1  High-Level Overview")
for line in [
    "+-------------------------------------------------+",
    "|           Browser (React SPA)                   |",
    "|  React Router -> Pages -> AuthContext           |",
    "|  fetch() -> REST API calls                      |",
    "+--------------------+----------------------------+",
    "                     | HTTP / JSON",
    "+--------------------v----------------------------+",
    "|         Express.js API Server                   |",
    "|  Middleware: cors, json, auth, multer           |",
    "|  Routes: /api/auth  /api/users                 |",
    "|          /api/jobs  /api/applications           |",
    "|  Static:  /uploads  (served files)             |",
    "+--------------------+----------------------------+",
    "                     | readDB() / writeDB()",
    "+--------------------v----------------------------+",
    "|       JSON Database  (db.json)                  |",
    "|   Collections:  users,  jobs,  applications    |",
    "+-------------------------------------------------+",
]:
    code_para(line)
h2("4.2  Directory Structure")
for line in [
    "Amdox job Portal/",
    "|-- client/                     # React frontend",
    "|   +-- src/",
    "|       |-- components/         # Navbar, Footer, JobCard, Logo, Notification, ProtectedRoute",
    "|       |-- context/            # AuthContext.jsx",
    "|       |-- pages/              # 10 route-level page components",
    "|       |-- services/           # API call helpers",
    "|       |-- App.jsx",
    "|       +-- index.css           # Global design system & CSS variables",
    "+-- server/                     # Node.js backend",
    "    |-- config/db.js            # readDB / writeDB helpers",
    "    |-- data/db.json            # Flat-file database",
    "    |-- middleware/             # auth.js  upload.js",
    "    |-- models/                 # Data shape definitions",
    "    |-- routes/                 # auth.js  users.js  jobs.js  applications.js",
    "    |-- uploads/                # Uploaded files store",
    "    +-- server.js               # Entry point (port 5000)",
]:
    code_para(line)
divider()

# ── 5. FRONTEND ────────────────────────────────────────────────
h1("5. Frontend - Pages & Components")
h2("5.1  Pages")
add_table(
    headers=["File","Route","Access","Description"],
    rows=[
        ["Home.jsx",              "/",                   "Public",   "Landing page with hero section, featured jobs, and call-to-action buttons."],
        ["Login.jsx",             "/login",              "Public",   "Email & password login; stores JWT token to localStorage."],
        ["Register.jsx",          "/register",           "Public",   "Registration form with role selection (Seeker or Employer)."],
        ["JobListings.jsx",       "/jobs",               "Public",   "Full job list with search bar and sidebar filters."],
        ["JobDetail.jsx",         "/jobs/:id",           "Public",   "Job detail view with one-click apply button."],
        ["Profile.jsx",           "/profile",            "Auth",     "LinkedIn-style profile editor covering all profile sections."],
        ["SeekerDashboard.jsx",   "/seeker-dashboard",   "Seeker",   "Applied jobs list with live status badges."],
        ["EmployerDashboard.jsx", "/employer-dashboard", "Employer", "Job posting manager and applicant tracker."],
        ["CreateJob.jsx",         "/create-job",         "Employer", "Form to create a new job listing."],
        ["EditJob.jsx",           "/edit-job/:id",       "Employer", "Pre-filled form to update an existing listing."],
    ],
    col_widths=[1.8, 2.0, 1.0, 2.8]
)
h2("5.2  Reusable Components")
add_table(
    headers=["Component","Purpose"],
    rows=[
        ["Navbar.jsx",         "Top navigation bar; links change dynamically based on authenticated role."],
        ["Footer.jsx",         "Site-wide footer with branding and links."],
        ["JobCard.jsx",        "Card UI for displaying a job summary in listings and dashboards."],
        ["Logo.jsx",           "Amdox SVG logo component used across the application."],
        ["Notification.jsx",   "Toast / snackbar notification for user feedback messages."],
        ["ProtectedRoute.jsx", "HOC wrapper that redirects unauthenticated users to /login."],
    ],
    col_widths=[2.0, 4.6]
)
h2("5.3  AuthContext  (src/context/AuthContext.jsx)")
bullet("user - current logged-in user object (name, email, role, _id).")
bullet("token - JWT stored in localStorage.")
bullet("login(data) - saves token and user state; redirects based on role.")
bullet("logout() - clears state and localStorage; redirects to /login.")
divider()

# ── 6. API REFERENCE ───────────────────────────────────────────
h1("6. Backend - API Reference")
h2("6.1  Auth Endpoints  (/api/auth)")
add_table(
    headers=["Method","Endpoint","Auth","Description"],
    rows=[
        ["POST","/api/auth/register","None","Register a new user. Returns JWT + user object."],
        ["POST","/api/auth/login",   "None","Authenticate user credentials. Returns JWT + user object."],
        ["GET", "/api/auth/me",      "JWT", "Return the currently authenticated user profile."],
    ],
    col_widths=[0.7, 2.3, 0.7, 3.0]
)
h2("6.2  User Endpoints  (/api/users)")
add_table(
    headers=["Method","Endpoint","Auth","Description"],
    rows=[
        ["GET",    "/api/users/profile",       "JWT","Get full profile of the logged-in user."],
        ["PUT",    "/api/users/profile",       "JWT","Update profile fields (name, phone, skills, about, etc.)."],
        ["POST",   "/api/users/upload-photo",  "JWT","Upload profile photo via multipart/form-data."],
        ["POST",   "/api/users/upload-banner", "JWT","Upload banner image via multipart/form-data."],
        ["POST",   "/api/users/upload-resume", "JWT","Upload resume PDF / DOC file."],
        ["DELETE", "/api/users/delete-resume", "JWT","Remove uploaded resume from storage and profile."],
    ],
    col_widths=[0.9, 2.5, 0.7, 2.6]
)
h2("6.3  Job Endpoints  (/api/jobs)")
add_table(
    headers=["Method","Endpoint","Auth","Description"],
    rows=[
        ["GET",   "/api/jobs",             "None",    "List all open jobs. Supports query params: search, jobType, location, salaryMin, salaryMax."],
        ["GET",   "/api/jobs/employer/me", "Employer","List all jobs posted by the authenticated employer."],
        ["GET",   "/api/jobs/:id",         "None",    "Fetch full details for a single job, with employer info populated."],
        ["POST",  "/api/jobs",             "Employer","Create a new job listing."],
        ["PUT",   "/api/jobs/:id",         "Employer","Update an existing job listing (own jobs only)."],
        ["DELETE","/api/jobs/:id",         "Employer","Delete a job listing (own jobs only)."],
    ],
    col_widths=[0.8, 2.2, 0.9, 2.8]
)
h2("6.4  Application Endpoints  (/api/applications)")
add_table(
    headers=["Method","Endpoint","Auth","Description"],
    rows=[
        ["GET", "/api/applications/seeker",     "Seeker",  "Get all applications submitted by the logged-in seeker."],
        ["GET", "/api/applications/job/:jobId", "Employer","Get all applications for a specific job posting."],
        ["POST","/api/applications",            "Seeker",  "Submit a new job application."],
        ["PUT", "/api/applications/:id/status", "Employer","Update application status: pending / shortlisted / rejected."],
    ],
    col_widths=[0.8, 2.5, 0.9, 2.5]
)
divider()

# ── 7. DATABASE SCHEMA ─────────────────────────────────────────
h1("7. Database Schema")
body("The application uses a file-based JSON store (server/data/db.json) with three top-level collections. The Mongoose package is already installed for a seamless MongoDB migration.")
h2("7.1  users[ ]")
add_table(
    headers=["Field","Type","Description"],
    rows=[
        ["_id","string","Unique user ID."],
        ["name","string","Full name."],
        ["email","string","Unique email (lowercased)."],
        ["password","string","bcryptjs hashed password."],
        ["role","string","Enum: seeker | employer | admin."],
        ["phone","string","Optional contact phone number."],
        ["location","string","City / country."],
        ["about","string","Professional summary paragraph."],
        ["skills","string[]","Array of skill strings."],
        ["experience","string","Work experience text / structured data."],
        ["profilePhoto","string","URL path to uploaded profile image."],
        ["bannerImage","string","URL path to uploaded banner image."],
        ["resume","string","URL path to uploaded resume file."],
        ["openToWork","boolean","True if seeker is open to new opportunities."],
        ["linkedinUrl","string","LinkedIn profile URL."],
        ["website","string","Personal or company website URL."],
        ["companyName","string","Employer: company name."],
        ["companyDescription","string","Employer: company description."],
        ["companyWebsite","string","Employer: company website URL."],
        ["createdAt","ISO date","Account creation timestamp."],
    ],
    col_widths=[1.8, 1.0, 3.8]
)
h2("7.2  jobs[ ]")
add_table(
    headers=["Field","Type","Description"],
    rows=[
        ["_id","string","Unique job ID."],
        ["employer","string","Reference to users._id (employer who posted)."],
        ["title","string","Job title."],
        ["description","string","Full job description."],
        ["qualifications","string","Required qualifications."],
        ["responsibilities","string","Key responsibilities."],
        ["location","string","Job location (city, remote, etc.)."],
        ["jobType","string","Full-Time | Part-Time | Contract | Internship | Remote."],
        ["salaryMin","number","Minimum salary offered."],
        ["salaryMax","number","Maximum salary offered."],
        ["status","string","open | closed."],
        ["createdAt","ISO date","Listing creation timestamp."],
    ],
    col_widths=[1.8, 1.0, 3.8]
)
h2("7.3  applications[ ]")
add_table(
    headers=["Field","Type","Description"],
    rows=[
        ["_id","string","Unique application ID."],
        ["job","string","Reference to jobs._id."],
        ["applicant","string","Reference to users._id (seeker)."],
        ["resumeUrl","string","URL to the resume submitted with the application."],
        ["status","string","pending | shortlisted | rejected."],
        ["createdAt","ISO date","Application submission timestamp."],
    ],
    col_widths=[1.8, 1.0, 3.8]
)
divider()

# ── 8. AUTH & SECURITY ─────────────────────────────────────────
h1("8. Authentication & Security")
h2("8.1  JWT Authentication Flow")
for step in ["1. User submits credentials via POST /api/auth/login.","2. Server verifies password hash with bcryptjs.compare().","3. On success, server signs: jwt.sign({ id }, JWT_SECRET, { expiresIn: '7d' }).","4. Client stores token in localStorage; attaches as 'Authorization: Bearer <token>'.","5. Protected routes pass through the auth middleware which decodes and verifies the token.","6. Decoded user ID fetches the full user document, attached to req.user."]:
    bullet(step)
h2("8.2  Middleware: auth.js")
bullet("Extracts Bearer token from the Authorization header.")
bullet("Verifies token signature and expiry with jwt.verify().")
bullet("Attaches the full user document to req.user.")
bullet("Returns 401 Unauthorized on invalid or expired tokens.")
h2("8.3  Role Guards")
bullet("employerOnly - rejects non-employer users with 403 Forbidden.")
bullet("All job write operations (POST, PUT, DELETE) require auth + employerOnly.")
bullet("Application writes require auth + seeker role verification.")
h2("8.4  Password Security")
bullet("All passwords hashed with bcryptjs (10 salt rounds) before database storage.")
bullet("Plain-text passwords are never stored or returned in any API response.")
divider()

# ── 9. FILE UPLOADS ────────────────────────────────────────────
h1("9. File Upload System")
body("File uploads are handled by Multer, configured at server/middleware/upload.js. Files are stored on disk in server/uploads/ and served as static assets.")
h2("9.1  Configuration")
add_table(
    headers=["Parameter","Value"],
    rows=[
        ["Storage engine","diskStorage (local filesystem)"],
        ["Destination folder","server/uploads/"],
        ["Filename format","{timestamp}-{randomHex}.{ext}"],
        ["Image file types","JPEG, PNG, GIF, WebP"],
        ["Document file types","PDF, DOC, DOCX"],
        ["Max file size","10 MB (configurable in config)"],
    ],
    col_widths=[2.5, 4.0]
)
h2("9.2  Lifecycle")
bullet("Profile photo / banner - previous file is deleted from disk on replacement.")
bullet("Resume - stored on profile; downloadable by employers from the applicant list.")
divider()

# ── 10. INSTALLATION ───────────────────────────────────────────
h1("10. Installation & Setup")
h2("10.1  Prerequisites")
add_table(headers=["Requirement","Version","Notes"],rows=[["Node.js","v18+","LTS release recommended."],["npm","v9+","Bundled with Node.js."],["Git","Any","For cloning the repository."]],col_widths=[1.5,1.2,3.9])
h2("10.2  Backend Setup")
body("Open a terminal in the project root:")
for cmd in ["cd \"Amdox job Portal\\server\"","npm install","npm start          # Server starts on http://localhost:5000"]:
    code_para(f"  $ {cmd}")
h2("10.3  Frontend Setup")
body("Open a second terminal window:")
for cmd in ["cd \"Amdox job Portal\\client\"","npm install","npm run dev        # Vite dev server starts on http://localhost:5173"]:
    code_para(f"  $ {cmd}")
h2("10.4  Application URLs")
add_table(headers=["Service","URL"],rows=[["Frontend (React)","http://localhost:5173"],["Backend API","http://localhost:5000/api"],["Health Check","http://localhost:5000/api/health"],["Uploaded Files","http://localhost:5000/uploads/<filename>"]],col_widths=[2.0,4.6])
divider()

# ── 11. DESIGN PHILOSOPHY ──────────────────────────────────────
h1("11. Design Philosophy")
body("The UI is inspired by LinkedIn's professional aesthetic. The design system uses pure Vanilla CSS with CSS custom properties (variables) for a consistent, maintainable look.")
h2("11.1  Design Tokens")
add_table(headers=["Token","Value","Usage"],rows=[["Primary Blue","#0A66C2","Buttons, links, active states, headings."],["Dark Blue","#003B8E","Hover states, sub-headings."],["Background","#F3F2EE","Main page background."],["Card Surface","#FFFFFF","Card and modal backgrounds."],["Typography","Inter (Google Fonts)","All UI text."],["Border Radius","8px","Cards, inputs, buttons."],["Shadow","0 2px 8px rgba(0,0,0,.08)","Depth on card components."]],col_widths=[1.6,2.2,2.8])
h2("11.2  Responsive Strategy")
bullet("CSS Flexbox and Grid layout - no external grid library used.")
bullet("Media queries at 768px (tablet) and 480px (mobile) breakpoints.")
bullet("Navigation collapses to a compact menu on small screen widths.")
divider()

# ── 12. DEPLOYMENT NOTES ───────────────────────────────────────
h1("12. Deployment Notes")
h2("12.1  Environment Variables  (server/.env)")
code_para("  PORT=5000")
code_para("  JWT_SECRET=<your-long-random-secret-key>")
code_para("  NODE_ENV=production")
h2("12.2  Production Recommendations")
add_table(headers=["Area","Recommendation"],rows=[
    ["Database",    "Replace JSON flat-file with MongoDB Atlas. Mongoose v9 is already installed."],
    ["File Storage","Use AWS S3 or Cloudinary instead of local disk for uploads at scale."],
    ["Auth",        "Rotate JWT_SECRET regularly; consider implementing a refresh token pattern."],
    ["CORS",        "Restrict CORS origin to the production frontend domain only."],
    ["HTTPS",       "Serve behind NGINX or Caddy with TLS/SSL certificate termination."],
    ["Process Mgmt","Use PM2 or Docker to manage Node.js server restarts and monitoring."],
    ["Frontend",    "Run 'npm run build' in /client then serve the dist/ folder via CDN (Vercel/Netlify)."],
],col_widths=[1.8,4.8])

spacer(2); divider()
p = doc.add_paragraph(); p.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = p.add_run("-- End of Documentation --"); r.italic = True; r.font.color.rgb = MID_GREY; r.font.name = 'Calibri'; r.font.size = Pt(10)
p = doc.add_paragraph(); p.alignment = WD_ALIGN_PARAGRAPH.CENTER
ts = datetime.datetime.now().strftime("%B %d, %Y at %I:%M %p")
r = p.add_run(f"Generated: {ts}  |  Amdox Job Portal v1.0.0")
r.font.color.rgb = MID_GREY; r.font.name = 'Calibri'; r.font.size = Pt(9)

doc.save(OUTPUT_PATH)
print(f"SUCCESS Document saved to {OUTPUT_PATH}")
