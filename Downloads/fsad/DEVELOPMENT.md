# Development Guide

## Architecture Overview

This is a full-stack MERN (MongoDB, Express, React, Node.js) application with the following architecture:

```
Client (React) — HTTP/REST → Server (Express) — Database (MongoDB)
```

## Code Organization

### Backend (`/server`)

**Models** - Database schemas
- `User.js` - User authentication model with password hashing
- `Doctor.js` - Doctor profile with specialization and availability
- `Patient.js` - Patient profile with medical information
- `Appointment.js` - Appointment bookings and management

**Controllers** - Business logic
- `authController.js` - Registration and login logic
- `appointmentController.js` - Appointment CRUD operations
- `doctorController.js` - Doctor profile management
- `patientController.js` - Patient profile management

**Routes** - API endpoints
- `authRoutes.js` - Authentication endpoints
- `appointmentRoutes.js` - Appointment endpoints
- `doctorRoutes.js` - Doctor endpoints
- `patientRoutes.js` - Patient endpoints

**Middleware** - Request processing
- `auth.js` - JWT verification and role checking

### Frontend (`/client`)

**Components** - Reusable UI components
- `Login.js` - Login form
- `Register.js` - Registration form
- `ProtectedRoute.js` - Route protection wrapper

**Pages** - Page-level components
- `Home.js` - Landing page
- `PatientDashboard.js` - Patient portal
- `DoctorDashboard.js` - Doctor portal

**Context** - State management
- `AuthContext.js` - Global authentication state

**Services** - API communication
- `api.js` - Axios instance with interceptor for JWT

## Data Flow

### Registration Flow
```
User Form → Register Component → authService.register() → POST /api/auth/register 
→ Server creates User & Profile → JWT Token → AuthContext stores token → Redirect to Dashboard
```

### Appointment Booking Flow
```
Patient Dashboard → Book Form → appointmentService.bookAppointment() → POST /api/appointments
→ Check availability → Create Appointment → Response → Update Dashboard
```

### Authentication Flow
```
API Request → Axios Interceptor adds JWT → Request with Bearer token
→ Backend auth middleware verifies token → Allow/Deny access
```

## Development Workflow

### Adding a New Feature

1. **Define Database Model** (if needed)
   - Add new schema in `server/models/`

2. **Create Controller Logic**
   - Add functions to `server/controllers/`

3. **Add API Routes**
   - Add routes to `server/routes/`

4. **Connect Frontend Component**
   - Create component in `client/src/components/` or `pages/`
   - Use `api.js` service for backend calls

5. **Update Context** (if state management needed)
   - Add to `client/src/context/`

### Code Patterns

#### Backend API Endpoint
```javascript
router.post('/endpoint', auth, isPatient, controller.method);
```

#### Frontend API Call
```javascript
try {
  const response = await appointmentService.method(data);
  // Handle success
} catch (error) {
  // Handle error
}
```

#### Adding Authorization
```javascript
const { auth, isDoctor, isPatient } = require('../middleware/auth');
router.put('/profile', auth, isDoctor, updateProfile);
```

## Testing

### Manual Testing Checklist

- [ ] User registration works
- [ ] User login works
- [ ] JWT token is stored
- [ ] Protected routes redirect to login
- [ ] Patient can book appointment
- [ ] Doctor can view appointments
- [ ] Appointment can be rescheduled
- [ ] Appointment can be cancelled
- [ ] User logout clears token

### Error Scenarios to Test

- [ ] Invalid credentials on login
- [ ] Duplicate email on registration
- [ ] Unavailable appointment slot
- [ ] Missing required fields
- [ ] Expired JWT token
- [ ] Invalid JWT token

## Production Checklist

- [ ] Change JWT_SECRET in production
- [ ] Set NODE_ENV to production
- [ ] Use MongoDB Atlas for database
- [ ] Enable HTTPS
- [ ] Add rate limiting
- [ ] Add input validation
- [ ] Add error logging
- [ ] Add request logging
- [ ] Implement email notifications
- [ ] Add CI/CD pipeline
- [ ] Add unit tests
- [ ] Add integration tests

## Common Tasks

### Adding a New Doctor Specialization
1. Update Doctor model if needed
2. Add specialization option to doctor registration
3. Create filter route `/doctors/specialization/:spec`
4. Add filter to frontend

### Adding Email Notifications
1. Install `nodemailer` in backend
2. Create email service in `server/services/`
3. Call email service after appointment creation
4. Handle email errors gracefully

### Adding Appointment Reminders
1. Install `node-cron` for scheduled tasks
2. Create reminder job in `server/jobs/`
3. Send reminders 24 hours before appointment
4. Log reminder status

## Debugging Tips

### Backend Debugging
```bash
# Enable detailed logging
NODE_DEBUG=* npm run dev

# Debug with Node inspector
node --inspect server.js
```

### Frontend Debugging
```javascript
// React DevTools
// Redux DevTools (if using Redux)
// Console logging
console.log('state:', state);
```

### Database Debugging
```bash
# Connect to MongoDB shell
mongosh

# List databases
show dbs

# Use specific database
use doctor_appointments

# Find documents
db.users.find()
```

## Performance Optimization

- Add pagination to appointment lists
- Implement caching for doctor lists
- Use MongoDB indexes for frequently queried fields
- Lazy load components in React
- Compress API responses
- Add CDN for static assets

## Security Improvements

- Add rate limiting middleware
- Implement CSRF protection
- Add helmet.js for security headers
- Validate all inputs
- Sanitize data before storing
- Use HTTPS in production
- Implement refresh tokens
- Add password strength requirements
- Add two-factor authentication

## Future Enhancements

- Video consultation integration
- Payment gateway integration
- SMS/Email notifications
- Admin dashboard
- Doctor ratings and reviews
- Prescription management
- Medical history tracking
- Insurance integration
