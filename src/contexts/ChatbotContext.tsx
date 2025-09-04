import React, { createContext, useContext, useState, ReactNode } from 'react';

interface ChatMessage {
  id: string;
  type: 'user' | 'bot';
  message: string;
  timestamp: string;
}

interface ChatSession {
  id: string;
  userId?: string;
  userEmail?: string;
  messages: ChatMessage[];
  eventDate?: string;
  guests?: number;
  packagePreference?: string;
  createdAt: string;
}

interface ChatbotContextType {
  isOpen: boolean;
  currentSession: ChatSession | null;
  allSessions: ChatSession[];
  openChat: () => void;
  closeChat: () => void;
  sendMessage: (message: string) => void;
  startNewSession: (userId?: string, userEmail?: string) => void;
  updateSessionData: (data: Partial<ChatSession>) => void;
}

const ChatbotContext = createContext<ChatbotContextType | undefined>(undefined);

export const useChatbot = () => {
  const context = useContext(ChatbotContext);
  if (context === undefined) {
    throw new Error('useChatbot must be used within a ChatbotProvider');
  }
  return context;
};

export const ChatbotProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentSession, setCurrentSession] = useState<ChatSession | null>(null);
  const [allSessions, setAllSessions] = useState<ChatSession[]>([]);

  const openChat = () => {
    setIsOpen(true);
    if (!currentSession) {
      startNewSession();
    }
  };

  const closeChat = () => {
    setIsOpen(false);
  };

  const startNewSession = (userId?: string, userEmail?: string) => {
    const newSession: ChatSession = {
      id: Date.now().toString(),
      userId,
      userEmail,
      messages: [
        {
          id: '1',
          type: 'bot',
          message: 'Vanakkam 🙏! Looking to book catering? May I know your event date?',
          timestamp: new Date().toISOString()
        }
      ],
      createdAt: new Date().toISOString()
    };
    
    setCurrentSession(newSession);
    setAllSessions(prev => [...prev, newSession]);
  };

  const sendMessage = (message: string) => {
    if (!currentSession) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      message,
      timestamp: new Date().toISOString()
    };

    // Simple chatbot logic
    let botResponse = '';
    if (!currentSession.eventDate && message.includes('/')) {
      botResponse = 'Perfect! How many guests will be attending your event?';
      updateSessionData({ eventDate: message });
    } else if (!currentSession.guests && /\d+/.test(message)) {
      const guests = parseInt(message.match(/\d+/)?.[0] || '0');
      botResponse = 'Great! What type of package are you interested in? We have Wedding, Corporate, Family, and Party packages.';
      updateSessionData({ guests });
    } else if (!currentSession.packagePreference) {
      botResponse = 'Excellent choice! I can help you proceed with booking. Would you like to view our menu or go directly to the booking form?';
      updateSessionData({ packagePreference: message });
    } else {
      botResponse = 'Thank you for the information! You can now proceed to our booking page or contact us directly for more details.';
    }

    const botMessage: ChatMessage = {
      id: (Date.now() + 1).toString(),
      type: 'bot',
      message: botResponse,
      timestamp: new Date().toISOString()
    };

    const updatedSession = {
      ...currentSession,
      messages: [...currentSession.messages, userMessage, botMessage]
    };

    setCurrentSession(updatedSession);
    setAllSessions(prev => prev.map(s => s.id === currentSession.id ? updatedSession : s));
  };

  const updateSessionData = (data: Partial<ChatSession>) => {
    if (!currentSession) return;
    
    const updatedSession = { ...currentSession, ...data };
    setCurrentSession(updatedSession);
    setAllSessions(prev => prev.map(s => s.id === currentSession.id ? updatedSession : s));
  };

  const value = {
    isOpen,
    currentSession,
    allSessions,
    openChat,
    closeChat,
    sendMessage,
    startNewSession,
    updateSessionData
  };

  return (
    <ChatbotContext.Provider value={value}>
      {children}
    </ChatbotContext.Provider>
  );
};