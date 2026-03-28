<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

## Doctor Appointment Scheduling Web Application

### Project Overview
This is a full-stack web application for managing doctor appointments with:
- **Frontend**: React-based user interface
- **Backend**: Node.js/Express RESTful API
- **Authentication**: JWT-based security
- **Database**: MongoDB for data persistence
- **Features**: Book, reschedule, cancel appointments; patient and doctor management

### Architecture
- **Monorepo structure** with `/client` (React) and `/server` (Express)
- **Port Configuration**: Server on 5000, Client on 3000
- **Database**: MongoDB (local or Atlas)

### Key Technologies
- React 18+ with React Router
- Express.js with CORS and JWT middleware
- MongoDB with Mongoose ORM
- bcryptjs for password hashing
- jsonwebtoken for JWT handling

### Development Guidelines
- Always maintain separation between `/client` and `/server`
- Environment variables stored in `.env` files (never commit credentials)
- API endpoints follow RESTful conventions
- React components use functional components with hooks
- JWT tokens required for authenticated endpoints

### Common Commands
- `npm install` in both `/client` and `/server` directories
- `npm start` in each directory to run development servers
- `npm run dev` for backend development mode with nodemon

