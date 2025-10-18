import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface EmotionalData {
  currentEmotion: string;
  confidence: number;
  facialExpressions: {
    happy: number;
    sad: number;
    angry: number;
    surprised: number;
    neutral: number;
  };
}

interface Alert {
  id: string;
  patientId: string;
  psychologistId?: string;
  alertType: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  content: string;
  emotionalData?: EmotionalData;
  status: 'pending' | 'reviewed' | 'resolved';
  timestamp: string;
}

interface AlertState {
  alerts: Alert[];
  unreadCount: number;
}

const initialState: AlertState = {
  alerts: [],
  unreadCount: 0
};

const alertSlice = createSlice({
  name: 'alerts',
  initialState,
  reducers: {
    addAlert: (state, action: PayloadAction<Partial<Alert>>) => {
      const alert: Alert = {
        id: Date.now().toString(),
        timestamp: new Date().toISOString(),
        status: 'pending',
        ...action.payload
      } as Alert;
      state.alerts.unshift(alert);
      state.unreadCount += 1;
    },
    markAsRead: (state, action: PayloadAction<string>) => {
      const alert = state.alerts.find(a => a.id === action.payload);
      if (alert && alert.status === 'pending') {
        alert.status = 'reviewed';
        state.unreadCount = Math.max(0, state.unreadCount - 1);
      }
    },
    clearAlerts: (state) => {
      state.alerts = [];
      state.unreadCount = 0;
    }
  }
});

export const { addAlert, markAsRead, clearAlerts } = alertSlice.actions;
export default alertSlice.reducer;