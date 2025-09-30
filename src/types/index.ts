export interface User {
  id: string;
  name: string;
  email: string;
  role: 'doctor' | 'patient';
  avatar?: string;
  // Patient-specific medical details
  medicalProfile?: {
    age: number;
    sex: 'male' | 'female' | 'other';
    weight: number; // in lbs
    height: number; // in inches
    bloodType?: string;
    allergies?: string[];
    medications?: string[];
    medicalConditions?: string[];
    emergencyContact?: {
      name: string;
      phone: string;
      relationship: string;
    };
  };
}

export interface MedicalReport {
  id: string;
  title: string;
  uploadDate: string;
  fileType: string;
  summary?: string;
  aiAnalysis?: string;
  downloadUrl?: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  date: string;
  time: string;
  type: 'consultation' | 'follow-up' | 'emergency';
  status: 'scheduled' | 'completed' | 'cancelled';
  notes?: string;
}

export interface ChatMessage {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: string;
  attachments?: string[];
}

export interface HealthSummary {
  id: string;
  patientId: string;
  date: string;
  metrics: {
    bloodPressure?: string;
    heartRate?: number;
    temperature?: number;
    weight?: number;
  };
  aiInsights: string[];
  recommendations: string[];
}