import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ChatMessage, ChatState } from "../types/chat";
import { v4 as uuidv4 } from "uuid";
import { safeToDate } from "../utils/dateUtils";

// Custom storage implementation with Date serialization
const customStorage = {
  getItem: async (name: string): Promise<string | null> => {
    try {
      const value = await AsyncStorage.getItem(name);
      if (!value) return null;
      
      const parsed = JSON.parse(value);
      
      // Handle migration from old format and convert timestamp strings back to Date objects
      if (parsed.state && parsed.state.messages) {
        parsed.state.messages = parsed.state.messages
          .filter((msg: any) => msg && msg.content) // Filter out invalid messages
          .map((msg: any) => ({
            ...msg,
            id: msg.id || `migrated-${Date.now()}-${Math.random()}`, // Ensure ID exists
            timestamp: safeToDate(msg.timestamp),
            role: msg.role === "user" || msg.role === "assistant" ? msg.role : "assistant", // Ensure valid role
          }));
      }
      
      return JSON.stringify(parsed);
    } catch (error) {
      console.warn("Error getting chat data from storage, clearing corrupted data:", error);
      // Clear corrupted data
      await AsyncStorage.removeItem(name);
      return null;
    }
  },
  
  setItem: async (name: string, value: string): Promise<void> => {
    try {
      const parsed = JSON.parse(value);
      
      // Convert Date objects to ISO strings for storage
      if (parsed.state && parsed.state.messages) {
        parsed.state.messages = parsed.state.messages.map((msg: any) => ({
          ...msg,
          timestamp: msg.timestamp instanceof Date 
            ? msg.timestamp.toISOString() 
            : new Date(msg.timestamp).toISOString(),
        }));
      }
      
      await AsyncStorage.setItem(name, JSON.stringify(parsed));
    } catch (error) {
      console.warn("Error saving chat data to storage:", error);
    }
  },
  
  removeItem: async (name: string): Promise<void> => {
    try {
      await AsyncStorage.removeItem(name);
    } catch (error) {
      console.warn("Error removing chat data from storage:", error);
    }
  },
};

export const useChatStore = create<ChatState>()(
  persist(
    (set) => ({
      messages: [],
      isLoading: false,
      
      addMessage: (message) => {
        const newMessage: ChatMessage = {
          ...message,
          id: uuidv4(),
          timestamp: new Date(),
        };
        
        set((state) => ({
          messages: [...state.messages, newMessage],
        }));
      },
      
      updateMessage: (id, updates) => {
        set((state) => ({
          messages: state.messages.map((msg) =>
            msg.id === id ? { ...msg, ...updates } : msg
          ),
        }));
      },
      
      clearMessages: () => {
        set({ messages: [] });
      },
      
      setLoading: (loading) => {
        set({ isLoading: loading });
      },
    }),
    {
      name: "sofia-ai-chat",
      storage: createJSONStorage(() => customStorage),
      partialize: (state) => ({ messages: state.messages }),
    }
  )
);