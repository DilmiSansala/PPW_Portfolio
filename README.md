# IT4070 PPW Portfolio Builder

This is a MERN stack web application designed to help IT4070 students build, preview, and export their PPW (Preparation for Professional World) Portfolio in a submission-ready PDF format.

## Features

- **Authentication:** Secure student login and registration using JWT.
- **Introduction:** Easily input your academic background, skills, and short biography.
- **Reflective Journal:** Provide structured reflection on PPW lessons such as business writing, email writing, and interview readiness.
- **Career Development Plan:** Store short-term, medium-term, and long-term career goals.
- **CV Builder:** A clean builder for your professional summary, technical/soft skills, projects, and experiences.
- **Certificates:** Upload files (images/PDFs) to showcase your extracurricular achievements.
- **PDF Export:** Preview the portfolio in a polished, print-friendly template and instantly export it as an A4 PDF.

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS, jsPDF, html2canvas
- **Backend:** Node.js, Express, MongoDB
- **Authentication:** JWT & bcrypt
- **File Uploads:** Multer (Local Storage)

---

## Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB installed locally or a MongoDB Atlas URI

### Environment Variables
Inside the `server` directory, create a `.env` file (you can copy from `.env.example`):
```env
MONGO_URI=mongodb://localhost:27017/ppw-portfolio
PORT=5000
JWT_SECRET=supersecretppwkey2026
CLIENT_URL=http://localhost:5173
```

### Starting the Backend
```bash
cd server
npm install
npm install -g nodemon
npm start
```
*Wait for the "MongoDB connected" and "Server running on port 5000" messages.*

### Starting the Frontend
```bash
cd client
npm install
npm run dev
```

The frontend will be accessible at: `http://localhost:5173/`

### Default Pre-seed Data Instructions
For testing, create an account using the UI. After registering, log in, and you will be able to populate the portfolio fields through the dashboard to recreate the pre-seeded "Dilmi Sansala" data profile.

Thank you for exploring the IT4070 PPW Portfolio Builder!
