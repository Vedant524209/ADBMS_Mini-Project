# TypeMaster

A full-stack typing speed test application built with MERN stack.

## Features

- User authentication (login/signup) with JWT
- Typing speed tests with real-time feedback
- User typing history tracking
- Responsive design with Tailwind CSS
- MongoDB for data persistence

## Tech Stack

- **Frontend**: React + Vite + Tailwind CSS
- **Backend**: Node.js + Express + Mongoose
- **Database**: MongoDB
- **Authentication**: JWT

## Installation

1. Clone the repository and install all dependencies:
```bash
git clone <repository-url>
cd typemaster
npm run install-all
```

2. Create a `.env` file in the server directory:
```bash
cp server/env.example server/.env
```

Then edit `server/.env` with your configuration:
```
MONGODB_URI=mongodb://localhost:27017/typemaster
JWT_SECRET=your_jwt_secret_here
PORT=5000
```

3. Make sure MongoDB is running on your system

4. Start the development servers:
```bash
npm run dev
```

This will start both the backend server (port 5000) and frontend development server (port 5173).

## Available Scripts

- `npm run dev` - Start both client and server in development mode
- `npm run client` - Start only the React frontend
- `npm run server` - Start only the Node.js backend
- `npm run install-all` - Install dependencies for all packages
- `npm run build` - Build the React app for production
- `npm start` - Start the production server

## Project Structure

```
typemaster/
├── client/          # React frontend
├── server/          # Node.js backend
├── package.json     # Root package.json with scripts
└── README.md
```
