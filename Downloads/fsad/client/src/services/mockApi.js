// Mock API using localStorage - No backend needed!

const USERS_KEY = 'mock_users';
const APPOINTMENTS_KEY = 'mock_appointments';
const DOCTORS_KEY = 'mock_doctors';

// Initialize mock data
const initMockData = () => {
  if (!localStorage.getItem(DOCTORS_KEY)) {
    const mockDoctors = [
      {
        _id: '1',
        specialization: 'Cardiology',
        userId: { name: 'Dr. Smith', email: 'smith@example.com', phone: '1234567890' }
      },
      {
        _id: '2',
        specialization: 'Neurology',
        userId: { name: 'Dr. Johnson', email: 'johnson@example.com', phone: '1234567891' }
      },
      {
        _id: '3',
        specialization: 'Pediatrics',
        userId: { name: 'Dr. Williams', email: 'williams@example.com', phone: '1234567892' }
      }
    ];
    localStorage.setItem(DOCTORS_KEY, JSON.stringify(mockDoctors));
  }
};

export const mockAuthService = {
  register: (name, email, password, role, phone) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
        
        if (users.find(u => u.email === email)) {
          reject({ response: { data: { message: 'User already exists' } } });
          return;
        }

        const user = {
          id: Date.now().toString(),
          name,
          email,
          password,
          role: role || 'patient',
          phone
        };

        users.push(user);
        localStorage.setItem(USERS_KEY, JSON.stringify(users));

        resolve({
          data: {
            user: { id: user.id, name: user.name, email: user.email, role: user.role },
            token: 'mock_token_' + user.id
          }
        });
      }, 500);
    });
  },

  login: (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
        const user = users.find(u => u.email === email && u.password === password);

        if (!user) {
          reject({ response: { data: { message: 'Invalid credentials' } } });
          return;
        }

        resolve({
          data: {
            user: { id: user.id, name: user.name, email: user.email, role: user.role },
            token: 'mock_token_' + user.id
          }
        });
      }, 500);
    });
  },

  getProfile: () => {
    return new Promise((resolve) => {
      resolve({ data: { success: true } });
    });
  }
};

export const mockAppointmentService = {
  getAppointments: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const appointments = JSON.parse(localStorage.getItem(APPOINTMENTS_KEY) || '[]');
        resolve({ data: appointments });
      }, 300);
    });
  },

  bookAppointment: (data) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const appointments = JSON.parse(localStorage.getItem(APPOINTMENTS_KEY) || '[]');
        const appointment = {
          _id: Date.now().toString(),
          ...data,
          status: 'scheduled',
          createdAt: new Date()
        };
        appointments.push(appointment);
        localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(appointments));
        resolve({ data: { message: 'Appointment booked successfully', appointment } });
      }, 500);
    });
  },

  rescheduleAppointment: (id, data) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const appointments = JSON.parse(localStorage.getItem(APPOINTMENTS_KEY) || '[]');
        const apt = appointments.find(a => a._id === id);
        if (apt) {
          apt.appointmentDate = data.appointmentDate;
          apt.timeSlot = data.timeSlot;
          apt.status = 'rescheduled';
        }
        localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(appointments));
        resolve({ data: { message: 'Appointment rescheduled', appointment: apt } });
      }, 500);
    });
  },

  cancelAppointment: (id) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const appointments = JSON.parse(localStorage.getItem(APPOINTMENTS_KEY) || '[]');
        const apt = appointments.find(a => a._id === id);
        if (apt) apt.status = 'cancelled';
        localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(appointments));
        resolve({ data: { message: 'Appointment cancelled', appointment: apt } });
      }, 500);
    });
  }
};

export const mockDoctorService = {
  getAllDoctors: () => {
    return new Promise((resolve) => {
      initMockData();
      setTimeout(() => {
        const doctors = JSON.parse(localStorage.getItem(DOCTORS_KEY) || '[]');
        resolve({ data: doctors });
      }, 300);
    });
  },

  getDoctorById: (id) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const doctors = JSON.parse(localStorage.getItem(DOCTORS_KEY) || '[]');
        const doctor = doctors.find(d => d._id === id);
        resolve({ data: doctor });
      }, 300);
    });
  }
};

export const mockPatientService = {
  getProfile: () => {
    return new Promise((resolve) => {
      resolve({ data: { success: true } });
    });
  }
};
