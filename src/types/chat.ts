export interface ChatMessage {
  id: string;
  content: string;
  role: "user" | "assistant";
  timestamp: Date;
  isTyping?: boolean;
  error?: boolean;
}

export interface ChatState {
  messages: ChatMessage[];
  isLoading: boolean;
  addMessage: (message: Omit<ChatMessage, "id" | "timestamp">) => void;
  updateMessage: (id: string, updates: Partial<ChatMessage>) => void;
  clearMessages: () => void;
  setLoading: (loading: boolean) => void;
}

export interface MunicipalService {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  descriptionEn: string;
  category: string;
  contactInfo?: {
    phone?: string;
    email?: string;
    address?: string;
    workingHours?: string;
  };
  requirements?: string[];
  documents?: string[];
  fees?: string;
  onlineAvailable?: boolean;
}

export interface MunicipalData {
  services: MunicipalService[];
  contacts: {
    emergency: string;
    generalInfo: string;
    mayorOffice: string;
  };
  districts: {
    id: string;
    name: string;
    nameEn: string;
    mayorName: string;
    address: string;
    phone: string;
  }[];
  publicTransport: {
    busLines: string[];
    metroLines: string[];
    tramLines: string[];
  };
  wasteCollection: {
    schedule: {
      district: string;
      days: string[];
      time: string;
    }[];
  };
}