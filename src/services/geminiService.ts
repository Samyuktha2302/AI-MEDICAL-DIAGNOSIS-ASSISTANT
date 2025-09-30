import { GoogleGenerativeAI } from '@google/generative-ai';

// Backend API URL
const BACKEND_URL = 'http://localhost:8000';

class GeminiService {
  async generateResponse(prompt: string, userProfile?: any, chatHistory?: any[]): Promise<{ response: string; doctors?: any[]; appointmentNeeded?: boolean }> {
    try {
      console.log('Sending request to Python backend...');
      
      const response = await fetch(`${BACKEND_URL}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: prompt,
          user_profile: userProfile,
          chat_history: chatHistory
        }),
      });

      if (!response.ok) {
        throw new Error(`Backend error: ${response.status}`);
      }

      const data = await response.json();
      console.log('Backend response received successfully');
      
      return {
        response: data.response,
        doctors: data.doctors,
        appointmentNeeded: data.appointment_needed
      };
    } catch (error) {
      console.error('Gemini API error:', error);
      
      const errorMessage = error instanceof Error ? error.message : String(error);
      
      return {
        response: `I'm having trouble connecting to the backend. Error: ${errorMessage}. Please ensure the Python backend is running.`,
        doctors: null,
        appointmentNeeded: false
      };
    }
  }

  async analyzeDocument(file: File): Promise<string> {
    try {
      console.log('Analyzing document with Python backend...', file.name, file.type);
      
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch(`${BACKEND_URL}/analyze-document`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Backend error: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
      console.log('Document analysis completed successfully', data);
      
      if (data.success) {
        return data.analysis;
      } else {
        throw new Error(data.message || 'Analysis failed');
      }
    } catch (error) {
      console.error('Document analysis error:', error);
      const errorMessage = error instanceof Error ? error.message : String(error);
      return `Unable to analyze the document. Error: ${errorMessage}`;
    }
  }

  async bookAppointment(appointmentData: any): Promise<any> {
    try {
      console.log('Booking appointment through Python backend...');
      
      const response = await fetch(`${BACKEND_URL}/book-appointment`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(appointmentData),
      });

      if (!response.ok) {
        throw new Error(`Backend error: ${response.status}`);
      }

      const data = await response.json();
      console.log('Appointment booked successfully');
      return data;
    } catch (error) {
      console.error('Appointment booking error:', error);
      throw error;
    }
  }

  async getDoctors(specialization?: string): Promise<any[]> {
    try {
      const url = specialization 
        ? `${BACKEND_URL}/doctors?specialization=${encodeURIComponent(specialization)}`
        : `${BACKEND_URL}/doctors`;
      
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`Backend error: ${response.status}`);
      }

      const doctors = await response.json();
      return doctors;
    } catch (error) {
      console.error('Error fetching doctors:', error);
      return [];
    }
  }
}

export const geminiService = new GeminiService();