# Office Asset Management System

A full-stack MERN application for managing office assets, employee allocations, maintenance requests, and inventory in a centralized system.

##  Features

-  JWT Authentication & Authorization
-  User Management
-  Asset Management
-  Asset Allocation & Return
-  QR Code Scanner for Asset Registration and Retrieval
-  Damage & Lost Asset Requests
-  Support Ticket Management
-  Email Verification
-  Dashboard & Analytics
-  Activity Logging

## Tech Stack

**Frontend**
- React.js
- Vite
- Tailwind CSS

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB

**Authentication**
- JWT
- bcrypt

## Project Structure

```
Office_Asset_Management_System/
├── backend/
├── frontend/
└── README.md
```

## Installation

```bash
git clone https://github.com/SDK2908/Office_Asset_Management_System.git

cd backend
npm install

cd ../frontend
npm install
```

## Environment Variables

Create a `.env` file inside the `backend` folder:

```env
MONGO_URI=
JWT_SECRET=
EMAIL_USER=
EMAIL_PASS=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

## Run the Project

Backend:

```bash
cd backend
npm run dev
```

Frontend:

```bash
cd frontend
npm run dev
```

## Future Enhancements

- Mobile Application
- AI-Based Analytics
- Cloud Deployment

## Author

**Samyuktha Dheepthi K**

GitHub: https://github.com/SDK2908
