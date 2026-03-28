# Server Quickstart

## Installation

1. Navigate to server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Configure `.env` file:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/doctor_appointments
JWT_SECRET=your_jwt_secret_key_change_this_in_production
JWT_EXPIRE=7d
NODE_ENV=development
```

4. Start server:
```bash
npm run dev
```

## Features

- RESTful API for appointment booking
- JWT authentication
- MongoDB database integration
- Patient and Doctor management
- Appointment scheduling, rescheduling, and cancellation
