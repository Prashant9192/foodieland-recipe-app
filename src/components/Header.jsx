import React, { useState, useRef, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, User, LogOut, Heart, LayoutDashboard, ChevronDown } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Recipes", path: "/recipes" },
  { name: "Blog", path: "/blog" },
  { name: "Contact", path: "/contact" },
  { name: "About us", path: "/about" }
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const profileMenuRef = useRef(null);
  const { user, logout } = useAuth();

  const activeLinkStyle = {
    color: '#357355',
    fontWeight: '700',
  };

  // Close profile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
        setIsProfileMenuOpen(false);
      }
    };

    if (isProfileMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isProfileMenuOpen]);

  return (
    <header className="bg-white py-6 lg:py-10 sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="font-lobster text-2xl lg:text-3xl text-black">Foodieland.</Link>

          <nav className="hidden lg:flex items-center space-x-10">
            {navLinks.map(link => (
              <NavLink
                key={link.name}
                to={link.path}
                className="font-inter font-medium text-base text-black hover:text-green-dark transition-colors"
                style={({ isActive }) => isActive ? activeLinkStyle : undefined}
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:flex items-center space-x-5">
            {user ? (
              <div className="relative" ref={profileMenuRef}>
                <button
                  onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-full bg-green-dark flex items-center justify-center text-white font-semibold">
                    {user.name ? user.name.charAt(0).toUpperCase() : <User size={20} />}
                  </div>
                  <div className="flex flex-col items-start">
                    <span className="text-sm font-medium text-gray-700">Hello, {user.name}</span>
                  </div>
                  <ChevronDown
                    size={18}
                    className={`text-gray-500 transition-transform ${isProfileMenuOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                {/* Profile Dropdown Menu */}
                {isProfileMenuOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                    <>
                      <Link
                        to="/profile"
                        onClick={() => setIsProfileMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                      >
                        <User size={18} className="text-green-500" />
                        <span>My Profile</span>
                      </Link>
                      <Link
                        to="/favorites"
                        onClick={() => setIsProfileMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                      >
                        <Heart size={18} className="text-red-500" />
                        <span>Favorites</span>
                      </Link>
                      <Link
                        to="/dashboard"
                        onClick={() => setIsProfileMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                      >
                        <LayoutDashboard size={18} className="text-blue-500" />
                        <span>My Dashboard</span>
                      </Link>
                      <div className="border-t border-gray-200 my-1"></div>
                    </>
                    )}
                    <button
                      onClick={() => {
                        setIsProfileMenuOpen(false);
                        logout();
                      }}
                      className="flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors w-full text-left"
                    >
                      <LogOut size={18} />
                      <span>Logout</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link to="/login" className="text-sm text-gray-700 hover:text-green-dark transition-colors">Login</Link>
                <Link to="/register" className="bg-green-dark text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm">Register</Link>
              </>
            )}
          </div>

          <div className="lg:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden mt-6 bg-white py-4 absolute top-full left-0 right-0 z-40 shadow-lg">
            <nav className="flex flex-col items-center space-y-4">
              {navLinks.map(link => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className="font-inter font-medium text-lg text-black hover:text-green-dark transition-colors"
                  style={({ isActive }) => isActive ? activeLinkStyle : undefined}
                >
                  {link.name}
                </NavLink>
              ))}
            </nav>
            <div className="flex flex-col items-center space-y-4 mt-6">
              {user ? (
                <>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 rounded-full bg-green-dark flex items-center justify-center text-white font-semibold text-lg">
                      {user.name ? user.name.charAt(0).toUpperCase() : <User size={24} />}
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-gray-700">Hello, {user.name}</span>
                    </div>
                  </div>
                  {user.is_admin != 1 && (
                    <>
                      <Link
                        to="/profile"
                        onClick={() => setIsMenuOpen(false)}
                        className="flex items-center gap-2 text-sm text-gray-700 hover:text-green-dark transition-colors w-full justify-center"
                      >
                        <User size={18} className="text-green-500" />
                        My Profile
                      </Link>
                      <Link
                        to="/favorites"
                        onClick={() => setIsMenuOpen(false)}
                        className="flex items-center gap-2 text-sm text-gray-700 hover:text-green-dark transition-colors w-full justify-center"
                      >
                        <Heart size={18} className="text-red-500" />
                        Favorites
                      </Link>
                      <Link
                        to="/dashboard"
                        onClick={() => setIsMenuOpen(false)}
                        className="flex items-center gap-2 text-sm text-gray-700 hover:text-green-dark transition-colors w-full justify-center"
                      >
                        <LayoutDashboard size={18} className="text-blue-500" />
                        My Dashboard
                      </Link>
                    </>
                  )}
                  <div className="border-t border-gray-200 w-full my-2"></div>
                  <button
                    onClick={() => { logout(); setIsMenuOpen(false); }}
                    className="flex items-center gap-2 text-sm text-red-600 hover:text-red-700 transition-colors"
                  >
                    <LogOut size={18} />
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setIsMenuOpen(false)} className="text-sm text-gray-700">Login</Link>
                  <Link to="/register" onClick={() => setIsMenuOpen(false)} className="bg-green-dark text-white px-4 py-2 rounded-lg text-sm">Register</Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
