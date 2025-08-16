import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Home from './pages/Home';
import About from './pages/About';
import Pricing from './pages/Pricing';
import Contact from './pages/Contact';
import Enrollment from './pages/Enrollment';
import Courses from './pages/Courses';
import Header from './components/Header';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-green-400 via-yellow-400 to-red-400">
          <Routes>
            {/* Page de connexion comme page d'accueil */}
            <Route path="/" element={<Login />} />
            
            {/* Pages avec header et footer */}
            <Route path="/accueil" element={
              <>
                <Header />
                <Home />
                <Footer />
              </>
            } />
            
            <Route path="/apropos" element={
              <>
                <Header />
                <About />
                <Footer />
              </>
            } />
            
            <Route path="/tarifs" element={
              <>
                <Header />
                <Pricing />
                <Footer />
              </>
            } />
            
            <Route path="/contact" element={
              <>
                <Header />
                <Contact />
                <Footer />
              </>
            } />
            
            <Route path="/inscription" element={
              <>
                <Header />
                <Enrollment />
                <Footer />
              </>
            } />
            
            {/* Pages protégées pour les élèves connectés */}
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Header />
                <Dashboard />
                <Footer />
              </ProtectedRoute>
            } />
            
            <Route path="/cours" element={
              <ProtectedRoute>
                <Header />
                <Courses />
                <Footer />
              </ProtectedRoute>
            } />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;