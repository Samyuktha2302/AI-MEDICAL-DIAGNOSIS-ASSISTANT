import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: 'doctor' | 'patient', medicalProfile?: User['medicalProfile']) => Promise<boolean>;
  updateMedicalProfile: (profile: User['medicalProfile']) => void;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for stored user data
    const storedUser = localStorage.getItem('telemedicine_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string, role: 'doctor' | 'patient', medicalProfile?: User['medicalProfile']): Promise<boolean> => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        name: role === 'doctor' ? 'Dr. Smith' : 'John Doe',
        email,
        role,
        avatar: `https://images.pexels.com/photos/${role === 'doctor' ? '5215024' : '6823568'}/pexels-photo-${role === 'doctor' ? '5215024' : '6823568'}.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2`,
        medicalProfile: role === 'patient' ? medicalProfile : undefined
      };
      
      setUser(mockUser);
      localStorage.setItem('telemedicine_user', JSON.stringify(mockUser));
      return true;
    } catch (error) {
      console.error('Login failed:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const updateMedicalProfile = (profile: User['medicalProfile']) => {
    if (user) {
      const updatedUser = { ...user, medicalProfile: profile };
      setUser(updatedUser);
      localStorage.setItem('telemedicine_user', JSON.stringify(updatedUser));
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('telemedicine_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateMedicalProfile, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};