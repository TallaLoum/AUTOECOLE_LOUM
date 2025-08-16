import React, { createContext, useContext, useState, useEffect } from 'react';
import { Student } from '../lib/supabase';

interface AuthContextType {
  student: Student | null;
  login: (student: Student) => void;
  logout: () => void;
  isAuthenticated: boolean;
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
  const [student, setStudent] = useState<Student | null>(null);

  useEffect(() => {
    // Vérifier si un étudiant est connecté au chargement
    const savedStudent = localStorage.getItem('currentStudent');
    if (savedStudent) {
      setStudent(JSON.parse(savedStudent));
    }
  }, []);

  const login = (student: Student) => {
    setStudent(student);
    localStorage.setItem('currentStudent', JSON.stringify(student));
  };

  const logout = () => {
    setStudent(null);
    localStorage.removeItem('currentStudent');
  };

  const isAuthenticated = !!student;

  return (
    <AuthContext.Provider value={{ student, login, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
};