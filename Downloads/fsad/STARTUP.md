# Quick Start Guide

## 🚀 Getting Started

This guide will help you set up and run the Doctor Appointment Scheduling Web Application.

### Prerequisites
- Node.js (v14+) installed
- MongoDB running (local or Atlas connection string)
- npm package manager

### Setup Instructions

#### Step 1: Install Dependencies ✅

Both backend and frontend dependencies have been installed automatically.

To manually reinstall if needed:

**Backend:**
```bash
cd server
npm install
```

**Frontend:**
```bash
cd client
npm install
```

#### Step 2: Configure Environment Variables

**Backend (.env in `/server` folder):**
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/doctor_appointments
JWT_SECRET=your_jwt_secret_key_change_this_in_production
JWT_EXPIRE=7d
NODE_ENV=development
```

**Frontend (.env in `/client` folder):**
```
REACT_APP_API_URL=http://localhost:5000/api
```

These files have been created with default values.

#### Step 3: Start MongoDB

```bash
# If running MongoDB locally (Windows)
mongod

# Or use MongoDB Atlas by updating MONGODB_URI in .env
```

#### Step 4: Start the Backend Server

**Terminal 1:**
```bash
cd server
npm run dev
```

You should see:
```
Server running on port 5000
MongoDB connected
```

#### Step 5: Start the Frontend Application

**Terminal 2:**
```bash
cd client
npm start
```

The application will automatically open at `http://localhost:3000`

## 🎯 Testing the Application

### Test Registration & Login

1. **As a Patient:**
   - Go to `http://localhost:3000/register`
   - Fill in details and select "Patient" as role
   - Click Register
   - You'll be redirected to Patient Dashboard

2. **As a Doctor:**
   - Go to `http://localhost:3000/register`
   - Fill in details and select "Doctor" as role
   - Click Register
   - You'll be redirected to Doctor Dashboard
   - Update your profile with specialization and other details

3. **Test Appointment Booking:**
   - Login as a patient
   - Go to Patient Dashboard
   - Click "Book Appointment"
   - Select a doctor
   - Choose date and time
   - Submit booking

### Test Appointment Management

- **Reschedule:** Click on an appointment and reschedule
- **Cancel:** Cancel an existing appointment
- **View History:** See all your past appointments

## 📊 API Testing

You can test the API endpoints using tools like **Postman** or **cURL**:

### Register User Example:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "patient",
    "phone": "1234567890"
  }'
```

### Login Example:
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

## 🔧 Development Mode

The backend includes `nodemon` for auto-restart on file changes:
```bash
npm run dev    # Auto-restarts on file changes
```

The frontend includes React's hot reload by default:
```bash
npm start      # Hot reload enabled
```

## 📁 Project Structure

```
doctor-appointment-system/
├── server/          # Backend (Express + MongoDB)
├── client/          # Frontend (React)
├── README.md        # Main documentation
└── .github/         # GitHub configuration
```

## 🐛 Troubleshooting

### Issue: CORS Error
**Solution:** Ensure backend is running on port 5000 and frontend is on port 3000

### Issue: MongoDB Connection Failed
**Solution:** 
- Check if MongoDB is running
- Update MONGODB_URI in .env with correct connection string

### Issue: Port Already in Use
**Solution:** 
```bash
# Kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Or change port in .env
```

### Issue: Clear Cache/Tokens
**Solution:** 
- Clear browser localStorage
- Restart both servers

## 📚 Available Scripts

### Backend
- `npm start` - Start server
- `npm run dev` - Start with nodemon (auto-restart)

### Frontend
- `npm start` - Start development server
- `npm run build` - Build for production
- `npm run dev` - Same as start

## 🔐 Security Notes

- ⚠️ Change `JWT_SECRET` in production
- ⚠️ Use environment-specific .env files
- ⚠️ Never commit .env files to version control
- ⚠️ Implement rate limiting in production

## 📝 Next Steps

1. Explore the Patient Dashboard
2. Create a doctor profile
3. Book appointments
4. Test appointment management features
5. Review API documentation in main README.md

## ℹ️ Need Help?

Refer to:
- [Main README.md](./README.md) - Full documentation
- [Server README.md](./server/README.md) - Backend documentation
- [Client README.md](./client/README.md) - Frontend documentation

Happy scheduling! 🏥
