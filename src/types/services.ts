export interface ServiceCategory {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  icon: string;
  color: string;
  serviceCount: number;
}

export interface CityService {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  descriptionEn: string;
  category: string;
  categoryId: string;
  type: "municipal" | "private" | "government";
  provider: string;
  contactInfo?: {
    phone?: string;
    email?: string;
    address?: string;
    website?: string;
    workingHours?: string;
  };
  requirements?: string[];
  documents?: string[];
  fees?: string;
  processingTime?: string;
  onlineAvailable?: boolean;
  priority?: "high" | "medium" | "low";
  tags?: string[];
}

export interface UserApplication {
  id: string;
  serviceId: string;
  serviceName: string;
  status: "pending" | "in_progress" | "completed" | "rejected";
  submittedDate: Date;
  expectedCompletionDate?: Date;
  completedDate?: Date;
  notes?: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "warning" | "success" | "error";
  date: Date;
  read: boolean;
  actionUrl?: string;
}

export interface WeatherInfo {
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  icon: string;
}

export interface TransportUpdate {
  id: string;
  line: string;
  type: "bus" | "metro" | "tram";
  message: string;
  severity: "info" | "warning" | "critical";
  startTime: Date;
  endTime?: Date;
}