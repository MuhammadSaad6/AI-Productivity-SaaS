import { useEffect } from 'react';
import { useChatStore } from '@/store/chatStore';
import { useHistoryStore } from '@/store/historyStore';
import useLocalStorage from './useLocalStorage';
import { ChatMessageType } from '@/types/chat';
import { HistoryItem } from '@/types/history';

export default function useChat() {
  const { messages, addMessage, clearMessages } = useChatStore();
  const { addEntry } = useHistoryStore();
  const [history, setHistory] = useLocalStorage<HistoryItem[]>('ai-productivity-history', []);

  useEffect(() => {
    history.forEach((item) => addEntry(item));
  }, []);

  return {
    messages,
    addMessage,
    clearMessages,
    history,
    setHistory
  };
}
