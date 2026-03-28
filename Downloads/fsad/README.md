# Doctor Appointment Scheduling Web Application

A full-stack web application for managing doctor appointments with patient and doctor management features.

## Features

- **User Authentication**: JWT-based secure authentication for patients and doctors
- **Patient Portal**: 
  - Browse available doctors by specialization
  - Book appointments with preferred time slots
  - View appointment history
  - Reschedule or cancel appointments
  - Manage health information

- **Doctor Portal**:
  - Manage professional information and availability
  - View scheduled appointments
  - Update consultation fees and specialization
  - Track appointment history

- **Admin Features**:
  - User management
  - Appointment oversight

## Technology Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ORM
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: bcryptjs for password hashing

### Frontend
- **Library**: React 18+
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Styling**: CSS3

## Project Structure

```
doctor-appointment-system/
├── server/                          # Backend application
│   ├── models/                      # Database schemas
│   │   ├── User.js                 # User model
│   │   ├── Doctor.js               # Doctor model
│   │   ├── Patient.js              # Patient model
│   │   └── Appointment.js          # Appointment model
│   ├── routes/                     # API routes
│   │   ├── authRoutes.js
│   │   ├── appointmentRoutes.js
│   │   ├── doctorRoutes.js
│   │   └── patientRoutes.js
│   ├── controllers/                # Business logic
│   │   ├── authController.js
│   │   ├── appointmentController.js
│   │   ├── doctorController.js
│   │   └── patientController.js
│   ├── middleware/                 # Express middleware
│   │   └── auth.js                # JWT authentication
│   ├── server.js                   # Entry point
│   ├── package.json
│   └── .env                        # Environment variables
│
├── client/                         # Frontend application
│   ├── src/
│   │   ├── components/             # React components
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── ProtectedRoute.js
│   │   │   └── Auth.css
│   │   ├── pages/                  # Page components
│   │   │   ├── Home.js
│   │   │   ├── PatientDashboard.js
│   │   │   ├── DoctorDashboard.js
│   │   │   └── *.css               # Page styles
│   │   ├── context/                # React Context
│   │   │   └── AuthContext.js
│   │   ├── services/               # API services
│   │   │   └── api.js
│   │   ├── App.js                  # Main component
│   │   ├── index.js                # Entry point
│   │   └── *.css                   # Global styles
│   ├── public/
│   │   └── index.html
│   ├── package.json
│   └── .env
│
└── README.md
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
Create a `.env` file in the server directory:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/doctor_appointments
JWT_SECRET=your_strong_jwt_secret_key
JWT_EXPIRE=7d
NODE_ENV=development
```

4. Start the backend server:
```bash
npm start        # For production
npm run dev      # For development with nodemon
```

The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
Create a `.env` file in the client directory:
```
REACT_APP_API_URL=http://localhost:5000/api
```

4. Start the React development server:
```bash
npm start
```

The client will run on `http://localhost:3000`

## API Endpoints

### Authentication Endpoints
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (Protected)

### Appointment Endpoints
- `GET /api/appointments` - Get user appointments (Protected)
- `POST /api/appointments` - Book appointment (Protected, Patient)
- `GET /api/appointments/:appointmentId` - Get appointment details (Protected)
- `PUT /api/appointments/:appointmentId` - Reschedule appointment (Protected)
- `DELETE /api/appointments/:appointmentId` - Cancel appointment (Protected)

### Doctor Endpoints
- `GET /api/doctors` - Get all doctors
- `GET /api/doctors/:doctorId` - Get doctor details
- `GET /api/doctors/specialization/:specialization` - Get doctors by specialization
- `PUT /api/doctors/profile` - Update doctor profile (Protected, Doctor)

### Patient Endpoints
- `GET /api/patients/profile` - Get patient profile (Protected, Patient)
- `PUT /api/patients/profile` - Update patient profile (Protected, Patient)

## Usage

### For Patients
1. Visit the home page and click "Register"
2. Fill in your details and select "Patient" as role
3. After registration, you can:
   - Browse available doctors
   - Book appointments
   - View your appointment history
   - Manage your health information

### For Doctors
1. Register with "Doctor" role
2. Complete your profile with specialization, license, and availability
3. View scheduled appointments
4. Manage your consultation availability and fees

## Security Features

- **Password Encryption**: Passwords are hashed using bcryptjs
- **JWT Authentication**: Secure token-based authentication
- **Protected Routes**: Both frontend and backend route protection
- **Role-Based Access**: Different access levels for patients, doctors, and admins
- **Environment Variables**: Sensitive data stored in .env files

## Development Workflow

1. Create a new branch for features
2. Make changes to both frontend and backend as needed
3. Test thoroughly on both sides
4. Push changes and create pull request

## Troubleshooting

### CORS Issues
If you encounter CORS errors, ensure:
- Backend server is running on port 5000
- CORS is enabled in Express server
- Frontend is set to use `http://localhost:5000/api`

### MongoDB Connection
Ensure MongoDB is running locally or update `MONGODB_URI` with your Atlas connection string

### JWT Token Issues
- Clear browser localStorage to remove old tokens
- Check that `JWT_SECRET` matches between login and token verification

## Future Enhancements

- Email notifications for appointment reminders
- SMS notifications
- Video consultation integration
- Prescription management
- Appointment ratings and reviews
- Multi-language support
- Payment integration
- Analytics dashboard

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, please create an issue in the repository or contact the development team.
