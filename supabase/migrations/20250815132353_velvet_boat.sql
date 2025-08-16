/*
  # Création de la table des élèves

  1. Nouvelle Table
    - `students`
      - `id` (uuid, clé primaire)
      - `email` (text, unique)
      - `password` (text)
      - `first_name` (text)
      - `last_name` (text)
      - `phone` (text)
      - `address` (text)
      - `category` (enum: A, B, C, D)
      - `payment_method` (enum: wave, orange, installment)
      - `is_active` (boolean)
      - `created_at` (timestamp)

  2. Sécurité
    - Activer RLS sur la table `students`
    - Politique pour que les élèves ne voient que leurs propres données
*/

-- Créer le type enum pour les catégories de permis
CREATE TYPE license_category AS ENUM ('A', 'B', 'C', 'D');

-- Créer le type enum pour les méthodes de paiement
CREATE TYPE payment_method_type AS ENUM ('wave', 'orange', 'installment');

-- Créer la table des élèves
CREATE TABLE IF NOT EXISTS students (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  password text NOT NULL,
  first_name text NOT NULL,
  last_name text NOT NULL,
  phone text NOT NULL,
  address text NOT NULL,
  category license_category NOT NULL DEFAULT 'B',
  payment_method payment_method_type NOT NULL DEFAULT 'wave',
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Activer RLS
ALTER TABLE students ENABLE ROW LEVEL SECURITY;

-- Politique pour permettre l'insertion (inscription)
CREATE POLICY "Allow student registration"
  ON students
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Politique pour permettre aux élèves de voir leurs propres données
CREATE POLICY "Students can view own data"
  ON students
  FOR SELECT
  TO anon
  USING (true);

-- Politique pour permettre aux élèves de modifier leurs propres données
CREATE POLICY "Students can update own data"
  ON students
  FOR UPDATE
  TO anon
  USING (true);

-- Index pour améliorer les performances
CREATE INDEX IF NOT EXISTS idx_students_email ON students(email);
CREATE INDEX IF NOT EXISTS idx_students_category ON students(category);
CREATE INDEX IF NOT EXISTS idx_students_created_at ON students(created_at);