import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Car, User, LogOut } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { isAuthenticated, student, logout } = useAuth();

  const navItems = [
    { name: "Accueil", href: "/" },
    { name: "À Propos", href: "/apropos" },
    { name: "Tarifs", href: "/tarifs" },
    { name: "Contact", href: "/contact" },
  ];

  const authenticatedNavItems = [
    { name: "Tableau de Bord", href: "/dashboard" },
    { name: "Cours", href: "/cours" },
  ];

  return (
    <header className="bg-white/95 backdrop-blur-sm shadow-lg sticky top-0 z-50 border-b-2 border-green-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="bg-green-600 p-2 rounded-xl group-hover:bg-green-700 transition-colors">
              <Car className="h-8 w-8 text-white" />
            </div>
            <div>
              <span className="text-2xl font-bold text-gray-800">
                AutoÉcole LOUM BEUGUE BAMBA
              </span>
              <p className="text-sm text-green-600 font-medium">Sénégal</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`transition-all duration-200 font-medium px-3 py-2 rounded-lg ${
                  location.pathname === item.href
                    ? "text-green-600 bg-green-50 border-b-2 border-green-600"
                    : "text-gray-700 hover:text-green-600 hover:bg-green-50"
                }`}
              >
                {item.name}
              </Link>
            ))}

            {isAuthenticated ? (
              <>
                {authenticatedNavItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`transition-all duration-200 font-medium px-3 py-2 rounded-lg ${
                      location.pathname === item.href
                        ? "text-green-600 bg-green-50 border-b-2 border-green-600"
                        : "text-gray-700 hover:text-green-600 hover:bg-green-50"
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
                <div className="flex items-center space-x-4 ml-4 pl-4 border-l border-gray-200">
                  <div className="flex items-center space-x-2 text-gray-700 bg-gray-50 px-3 py-2 rounded-lg">
                    <User className="h-4 w-4 text-green-600" />
                    <span className="text-sm font-medium">
                      {student?.first_name}
                    </span>
                  </div>
                  <button
                    onClick={logout}
                    className="flex items-center space-x-1 text-red-600 hover:text-red-700 hover:bg-red-50 px-3 py-2 rounded-lg font-medium transition-all"
                  >
                    <LogOut className="h-4 w-4" />
                    <span className="text-sm">Déconnexion</span>
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <Link
                  to="/inscription"
                  className={`transition-all duration-200 font-medium px-4 py-2 rounded-lg ${
                    location.pathname === "/inscription"
                      ? "text-green-600 bg-green-50"
                      : "text-gray-700 hover:text-green-600 hover:bg-green-50"
                  }`}
                >
                  Inscription
                </Link>
                <Link
                  to="/connexion"
                  className="bg-green-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-700 transition-all duration-200 shadow-md hover:shadow-lg"
                >
                  Connexion
                </Link>
              </div>
            )}
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md text-gray-700 hover:text-green-600 hover:bg-gray-100"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 border-t border-gray-200 mt-4">
            <nav className="flex flex-col space-y-2 pt-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`transition-colors duration-200 py-3 px-4 rounded-md hover:bg-gray-50 ${
                    location.pathname === item.href
                      ? "text-green-600 bg-green-50 font-semibold"
                      : "text-gray-700 hover:text-green-600"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}

              {isAuthenticated ? (
                <>
                  {authenticatedNavItems.map((item) => (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={`transition-colors duration-200 py-3 px-4 rounded-md hover:bg-gray-50 ${
                        location.pathname === item.href
                          ? "text-green-600 bg-green-50 font-semibold"
                          : "text-gray-700 hover:text-green-600"
                      }`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ))}
                  <div className="border-t border-gray-200 pt-4 mt-4">
                    <div className="flex items-center space-x-2 py-3 px-4 text-gray-700 bg-gray-50 rounded-md mb-2">
                      <User className="h-4 w-4 text-green-600" />
                      <span className="font-medium">
                        {student?.first_name} {student?.last_name}
                      </span>
                    </div>
                    <button
                      onClick={() => {
                        logout();
                        setIsMenuOpen(false);
                      }}
                      className="flex items-center space-x-2 py-3 px-4 text-red-600 hover:text-red-700 hover:bg-red-50 w-full text-left rounded-md"
                    >
                      <LogOut className="h-4 w-4" />
                      <span>Déconnexion</span>
                    </button>
                  </div>
                </>
              ) : (
                <div className="border-t border-gray-200 pt-4 mt-4 space-y-2">
                  <Link
                    to="/inscription"
                    className={`block transition-colors duration-200 py-3 px-4 rounded-md hover:bg-gray-50 ${
                      location.pathname === "/inscription"
                        ? "text-green-600 bg-green-50 font-semibold"
                        : "text-gray-700 hover:text-green-600"
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Inscription
                  </Link>
                  <Link
                    to="/connexion"
                    className="block bg-green-600 text-white py-3 px-4 rounded-md font-medium hover:bg-green-700 transition-colors duration-200 text-center"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Connexion
                  </Link>
                </div>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
