# Quick Reference & Cheat Sheet

## 🚀 Common Commands

### Starting the Application

```bash
# Start Backend (Terminal 1)
cd server
npm run dev

# Start Frontend (Terminal 2)
cd client
npm start

# Or both together (requires concurrently package)
npm run dev
```

### Installation & Setup

```bash
# Install all dependencies
npm run install-all

# Install only backend deps
cd server && npm install

# Install only frontend deps
cd client && npm install
```

### Testing

```bash
# Backend syntax check
node -c server/server.js

# Frontend syntax check
node -c client/src/App.js
```

---

## 📝 Common API Requests

### Register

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

### Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Get Doctors

```bash
curl http://localhost:5000/api/doctors
```

### Book Appointment

```bash
curl -X POST http://localhost:5000/api/appointments \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "doctorId": "doctor_id_here",
    "appointmentDate": "2024-04-01",
    "timeSlot": "10:00",
    "reason": "Regular checkup",
    "consultationType": "in-person"
  }'
```

---

## 🔑 Environment Variables

### Server (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/doctor_appointments
JWT_SECRET=your_jwt_secret_key_change_this_in_production
JWT_EXPIRE=7d
NODE_ENV=development
```

### Client (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

---

## 📁 Key Files

| File | Purpose |
|------|---------|
| server/server.js | Backend entry point |
| server/middleware/auth.js | JWT authentication |
| client/src/App.js | Frontend entry point |
| client/src/context/AuthContext.js | Auth state |
| client/src/services/api.js | API calls |

---

## 🔗 URL References

| URL | Purpose |
|-----|---------|
| http://localhost:3000 | Frontend app |
| http://localhost:3000/login | Login page |
| http://localhost:3000/register | Register page |
| http://localhost:3000/patient-dashboard | Patient portal |
| http://localhost:3000/doctor-dashboard | Doctor portal |
| http://localhost:5000/api/health | Server health check |
| http://localhost:5000/api/doctors | Get all doctors |
| http://localhost:5000/api/appointments | Get appointments |

---

## 🐛 Troubleshooting Quick Fixes

| Issue | Fix |
|-------|-----|
| Port 5000 in use | `netstat -ano \| findstr :5000` then `taskkill /PID <pid> /F` |
| Port 3000 in use | Kill Node process or use different port |
| MongoDB fails | Start mongod or update connection string |
| CORS error | Check both servers running on correct ports |
| Token invalid | Clear localStorage and login again |
| Dependencies fail | Delete node_modules and run npm install |

---

## 🔐 Security Tips

- Always change JWT_SECRET in production
- Use HTTPS in production
- Never commit .env files
- Implement rate limiting
- Validate all inputs
- Use environment-specific configs

---

## 📊 API Endpoints Quick List

### Auth Endpoints
```
POST   /api/auth/register       - Register new user
POST   /api/auth/login          - Login user
GET    /api/auth/profile        - Get user profile (Protected)
```

### Appointment Endpoints
```
GET    /api/appointments        - Get user appointments (Protected)
POST   /api/appointments        - Book appointment (Protected)
GET    /api/appointments/:id    - Get appointment details (Protected)
PUT    /api/appointments/:id    - Reschedule appointment (Protected)
DELETE /api/appointments/:id    - Cancel appointment (Protected)
```

### Doctor Endpoints
```
GET    /api/doctors             - Get all doctors
GET    /api/doctors/:id         - Get doctor details
GET    /api/doctors/specialization/:spec - Get doctors by spec
PUT    /api/doctors/profile     - Update doctor profile (Protected)
```

### Patient Endpoints
```
GET    /api/patients/profile    - Get patient profile (Protected)
PUT    /api/patients/profile    - Update patient profile (Protected)
```

---

## 🧪 Test Credentials

After registration, use your own credentials:

**Example Patient:**
- Email: patient@example.com
- Password: password123
- Role: patient

**Example Doctor:**
- Email: doctor@example.com
- Password: password123
- Role: doctor

---

## 📦 Key Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| express | 4.18.2 | Web framework |
| mongoose | 7.0.0 | MongoDB ODM |
| jsonwebtoken | 9.0.0 | JWT handling |
| bcryptjs | 2.4.3 | Password hashing |
| reac | 18.2.0 | UI library |
| react-router-dom | 6.14.0 | Routing |
| axios | 1.4.0 | HTTP client |

---

## 🎨 Component Hierarchy

```
App
├── Home
├── Login
├── Register
├── PatientDashboard
│   ├── Appointments List
│   └── Book Form
└── DoctorDashboard
    ├── Schedule View
    ├── Appointments List
    └── Profile Form
```

---

## 🔄 Data Flow Diagram

```
User Input
    ↓
React Component
    ↓
API Service (axios)
    ↓
HTTP Request (with JWT)
    ↓
Express Route
    ↓
Auth Middleware
    ↓
Controller Logic
    ↓
Database Query (Mongoose)
    ↓
Response
    ↓
Update React State
    ↓
Re-render Component
```

---

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

---

## 🎯 Common Workflows

### Register as Patient
1. Visit http://localhost:3000/register
2. Fill form, select "Patient"
3. Click Register
4. Redirected to Patient Dashboard

### Book Appointment
1. Login as patient
2. Click "Book Appointment"
3. Select doctor
4. Choose date and time
5. Enter reason
6. Click Book

### Update Doctor Profile
1. Login as doctor
2. Click "Update Profile"
3. Fill specialization, license, etc.
4. Click Save

### Cancel Appointment
1. Login as patient
2. Find appointment in list
3. Click "Cancel"
4. Confirm cancellation

---

## 📚 Documentation Quick Links

- **Main Guide**: README.md
- **Quick Start**: STARTUP.md
- **Development**: DEVELOPMENT.md
- **Project Info**: PROJECT_SUMMARY.md
- **Verification**: VERIFICATION_REPORT.md
- **Navigation**: INDEX.md
- **This File**: CHEATSHEET.md

---

## 🔧 Development Tools

```bash
# Linting (if added)
npm run lint

# Formatting (if added)
npm run format

# Tests (if added)
npm run test

# Build frontend
npm run build

# View logs
npm start > logs.txt
```

---

## ⚡ Performance Tips

- Use React.memo for expensive components
- Lazy load routes
- Optimize images
- Use CSS modules
- Implement pagination
- Cache API responses

---

## 🚀 Deployment Checklist

- [ ] Change JWT_SECRET
- [ ] Use MongoDB Atlas
- [ ] Enable HTTPS
- [ ] Set NODE_ENV=production
- [ ] Minimize bundle size
- [ ] Setup error logging
- [ ] Configure CORS properly
- [ ] Test thoroughly
- [ ] Setup CI/CD
- [ ] Monitor performance

---

## 💡 Quick Tips

1. **Clear Cache**: Clear localStorage for token issues
2. **Hot Reload**: Frontend auto-reloads on save
3. **Auto Restart**: Backend auto-restarts with nodemon
4. **Error Messages**: Check browser console and terminal
5. **Inspector**: Use browser DevTools for debugging

---

**Last Updated**: March 27, 2026
**For detailed info**: See respective documentation files
