import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface Message {
  id: string;
  sender: string;
  senderId?: string;
  content: string;
  timestamp: string;
  emotionalData?: {
    currentEmotion: string;
    confidence: number;
    facialExpressions: {
      happy: number;
      sad: number;
      angry: number;
      surprised: number;
      neutral: number;
    };
  };
}

interface Session {
  id: string;
  startTime: string;
  endTime?: string;
  participantIds: string[];
  therapyType: string;
}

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

interface ChatState {
  messages: Message[];
  currentSession: Session | null;
  emotionalData: EmotionalData;
  isRecording: boolean;
}

const initialState: ChatState = {
  messages: [],
  currentSession: null,
  emotionalData: {
    currentEmotion: 'neutral',
    confidence: 0,
    facialExpressions: {
      happy: 0,
      sad: 0,
      angry: 0,
      surprised: 0,
      neutral: 100
    }
  },
  isRecording: false
};

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    addMessage: (state, action: PayloadAction<Partial<Message>>) => {
      const message: Message = {
        id: Date.now().toString(),
        timestamp: new Date().toISOString(),
        ...action.payload
      } as Message;
      state.messages.push(message);
    },
    startSession: (state, action: PayloadAction<Partial<Session>>) => {
      state.currentSession = {
        id: Date.now().toString(),
        startTime: new Date().toISOString(),
        ...action.payload
      } as Session;
      state.messages = [];
    },
    endSession: (state) => {
      if (state.currentSession) {
        state.currentSession.endTime = new Date().toISOString();
      }
    },
    updateEmotionalData: (state, action: PayloadAction<Partial<EmotionalData>>) => {
      state.emotionalData = { ...state.emotionalData, ...action.payload };
    },
    toggleRecording: (state) => {
      state.isRecording = !state.isRecording;
    }
  }
});

export const { addMessage, startSession, endSession, updateEmotionalData, toggleRecording } = chatSlice.actions;
export default chatSlice.reducer;