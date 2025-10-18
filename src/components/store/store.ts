import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import chatReducer from './chatSlice';
import alertReducer from './alertSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    chat: chatReducer,
    alerts: alertReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Mock data for development
export const mockUsers = {
  patients: [
    {
      id: '1',
      email: 'paciente@test.com',
      password: '123456',
      role: 'patient',
      profile: {
        firstName: 'Ana',
        lastName: 'García',
        age: 28,
        gender: 'female',
        birthDate: '1995-05-15'
      },
      preferences: {
        preferredName: 'Ana',
        chatbotGender: 'female',
        communicationStyle: 'direct',
        therapyType: 'individual',
        timeSlots: ['morning']
      },
      status: 'active'
    }
  ],
  psychologists: [
    {
      id: '2',
      email: 'psicologo@test.com',
      password: '123456',
      role: 'psychologist',
      profile: {
        firstName: 'Dr. Carlos',
        lastName: 'Mendoza',
        license: 'PSI-2024-001',
        specialization: 'Terapia Cognitivo-Conductual'
      },
      status: 'active'
    }
  ],
  admins: [
    {
      id: '3',
      email: 'admin@test.com',
      password: '123456',
      role: 'admin',
      profile: {
        firstName: 'Admin',
        lastName: 'Sistema'
      },
      status: 'active'
    }
  ]
};