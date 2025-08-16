import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://demo.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'demo-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Types pour la base de données
export interface Student {
  id: string;
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  phone: string;
  address: string;
  category: 'A' | 'B' | 'C' | 'D';
  payment_method: 'wave' | 'orange' | 'installment';
  created_at: string;
  is_active: boolean;
}

// Simulation des fonctions d'authentification (pour la démo)
export const signUp = async (studentData: Omit<Student, 'id' | 'created_at'>) => {
  // Simulation d'inscription
  const newStudent: Student = {
    ...studentData,
    id: Math.random().toString(36).substr(2, 9),
    created_at: new Date().toISOString()
  };
  
  // Sauvegarder dans localStorage pour la démo
  const students = JSON.parse(localStorage.getItem('students') || '[]');
  
  // Vérifier si l'email existe déjà
  if (students.find((s: Student) => s.email === studentData.email)) {
    return { data: null, error: { code: '23505', message: 'Email already exists' } };
  }
  
  students.push(newStudent);
  localStorage.setItem('students', JSON.stringify(students));
  
  return { data: newStudent, error: null };
};

export const signIn = async (email: string, password: string) => {
  // Simulation de connexion
  const students = JSON.parse(localStorage.getItem('students') || '[]');
  const student = students.find((s: Student) => 
    s.email === email && s.password === password && s.is_active
  );
  
  if (student) {
    return { data: student, error: null };
  } else {
    return { data: null, error: { message: 'Invalid credentials' } };
  }
};

export const getCurrentStudent = async (email: string) => {
  const students = JSON.parse(localStorage.getItem('students') || '[]');
  const student = students.find((s: Student) => s.email === email);
  
  return { data: student || null, error: student ? null : { message: 'Student not found' } };
};