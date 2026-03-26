# ContactVault — MERN Contact Manager

A full-stack contact management application built with MongoDB, Express, React, and Node.js.

## Features
- ✅ Create, Read, Update, Delete contacts (full CRUD)
- ✅ Search contacts in real-time
- ✅ Mark/unmark favorites
- ✅ View contact details in a modal
- ✅ Input validation (frontend + backend)
- ✅ Responsive design

## Tech Stack
- **Frontend**: React 18 + Vite
- **Backend**: Node.js + Express.js
- **Database**: MongoDB Atlas + Mongoose
- **Styling**: Pure CSS with CSS variables

## Setup & Run Locally

### 1. MongoDB Atlas
- Create a free cluster at https://cloud.mongodb.com
- Get your connection string
- Replace `MONGO_URI` in `backend/.env`

### 2. Backend
\`\`\`bash
cd backend
npm install
npm run dev     # runs on http://localhost:5000
\`\`\`

### 3. Frontend
\`\`\`bash
cd frontend
npm install
npm run dev     # runs on http://localhost:5173
\`\`\`

## Deployment

### Deploy Backend → Render.com (free)
1. Push backend folder to GitHub
2. Create a new Web Service on Render
3. Set `MONGO_URI` in environment variables
4. Build command: `npm install`, Start command: `npm start`

### Deploy Frontend → Vercel (free)
1. Push frontend folder to GitHub
2. Import to Vercel
3. Set `VITE_API_URL` = your Render backend URL + `/api`
4. Deploy!