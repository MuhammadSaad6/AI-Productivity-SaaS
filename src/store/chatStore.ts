import { create } from 'zustand';
import { ChatMessageType } from '@/types/chat';

interface ChatState {
  messages: ChatMessageType[];
  addMessage: (message: ChatMessageType) => void;
  clearMessages: () => void;
}

export const useChatStore = create<ChatState>((set) => ({
  messages: [],
  addMessage: (message) => set((state) => ({ messages: [...state.messages, message] })),
  clearMessages: () => set({ messages: [] })
}));
