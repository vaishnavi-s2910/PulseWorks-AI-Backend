# PulseWorks AI

Starter folder structure for the PulseWorks AI task-management project.

## Requirements
- Node.js (LTS)
- MongoDB Atlas account or local MongoDB
- VS Code

## Run the backend
```bash
cd server
npm install
# Copy .env.example to .env and add your MongoDB URI and JWT secret
npm run dev
```

## Run the frontend
Open another terminal:
```bash
cd client
npm install
npm run dev
```

Frontend: http://localhost:5173  
Backend health check: http://localhost:5000/api/health

This is a starter scaffold. Authentication, task CRUD, role permissions, attachments, AI features and deployment still need to be implemented.
